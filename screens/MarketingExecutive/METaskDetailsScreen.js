

import React, { useCallback, useMemo, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Linking,
  Platform,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';

import { useApp } from '../../context/AppContext';

import {
  ExecutiveScreen,
  Card,
  Pill,
  FileRow,
  InfoLine,
  COLORS,
  styles,
  priorityType,
  statusType,
} from './MECommon';

const STORAGE_KEYS = {
  ASSIGNMENTS: 'MM_PDF_WORK_ASSIGNMENTS',
  LOCAL_STATUS: 'ME_ASSIGNED_TASK_LOCAL_STATUS',
  SUBMISSIONS: 'ME_SUBMITTED_COMPLETED_WORKS',
  MANAGER_UPLOADS: 'MM_DAILY_EMPLOYEE_PDF_UPLOADS',
};

const ASSIGNMENT_KEYS = [
  'MM_PDF_WORK_ASSIGNMENTS',
  'ME_ASSIGNED_TASKS',
  'ME_PDF_WORK_ASSIGNMENTS',
  'EXECUTIVE_ASSIGNED_TASKS',
  'MARKETING_EXECUTIVE_ASSIGNED_TASKS',
  'DAILY_ASSIGNED_PDF_TASKS',
  'ASSIGNED_PDF_WORK',
];

const SUBMISSION_KEYS = [
  'ME_SUBMITTED_COMPLETED_WORKS',
  'MM_DAILY_EMPLOYEE_PDF_UPLOADS',
  'ME_DAILY_EMPLOYEE_PDF_UPLOADS',
  'ME_DAILY_WORK_PDF_UPLOADS',
  'EMPLOYEE_DAILY_WORK_PDFS',
  'EMPLOYEE_DAILY_PDF_UPLOADS',
  'DAILY_EMPLOYEE_PDF_UPLOADS',
  'MARKETING_EXECUTIVE_DAILY_UPLOADS',
];

const USER_KEYS = [
  'ME_CURRENT_USER',
  'CURRENT_USER',
  'LOGGED_IN_EMPLOYEE',
  'AUTH_EMPLOYEE',
  'MM_LOGGED_EMPLOYEE',
  'STAFF_USER',
  'EMPLOYEE_PROFILE',
];

const SUBMIT_ROUTES = [
  'MESubmitCompletedWork',
  'MESubmitCompletedWorkScreen',
  'MESubmitWork',
  'MESubmitTaskWork',
];

const UI = {
  navy: COLORS.navy || '#082B5F',
  green: COLORS.green || '#00A86B',
  white: COLORS.white || '#FFFFFF',
  muted: COLORS.muted || '#6B7890',
  text: COLORS.text || '#24314D',
  line: COLORS.line || '#E5EAF2',
  blue: COLORS.blue || '#0C65A8',
  red: COLORS.red || '#D92D20',
  orange: COLORS.orange || '#F57C00',
  purple: COLORS.purple || '#7C3AED',
  softBlue: COLORS.softBlue || '#EAF4FF',
  softGreen: COLORS.softGreen || '#EAF8F0',
  softRed: COLORS.softRed || '#FDECEC',
  softOrange: COLORS.softOrange || '#FFF4E5',
  softPurple: COLORS.softPurple || '#F3E8FF',
};

function toText(value, fallback = '') {
  if (value === null || value === undefined) return fallback;
  if (typeof value === 'string') return value;
  if (typeof value === 'number') return String(value);
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';

  if (typeof value === 'object') {
    return (
      value.name ||
      value.employeeName ||
      value.executiveName ||
      value.fileName ||
      value.title ||
      value.label ||
      value.uri?.split?.('/')?.pop?.() ||
      value.id ||
      fallback
    );
  }

  return String(value);
}

function cleanText(value, fallback = '') {
  const text = toText(value, fallback).trim();
  return text || fallback;
}

function safeDate(value) {
  const date = value ? new Date(value) : null;
  return date && !Number.isNaN(date.getTime()) ? date : null;
}

function formatDateTime(value) {
  const date = safeDate(value);

  if (!date) return cleanText(value, '-');

  const dateText = date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const timeText = date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return `${dateText} • ${timeText}`;
}

function formatDate(value) {
  const date = safeDate(value);

  if (!date) return cleanText(value, '-');

  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function formatFileSize(size) {
  const value =
    typeof size === 'object' && size !== null
      ? Number(size.size || size.fileSize || 0)
      : Number(size || 0);

  if (!value) return 'PDF';
  if (value < 1024) return `${value} B`;
  if (value < 1024 * 1024) return `${Math.round(value / 1024)} KB`;

  return `${(value / (1024 * 1024)).toFixed(1)} MB`;
}

function extractArrayPayload(parsed) {
  if (Array.isArray(parsed)) return parsed;
  if (!parsed || typeof parsed !== 'object') return [];

  const possibleArrays = [
    parsed.assignments,
    parsed.tasks,
    parsed.items,
    parsed.data,
    parsed.records,
    parsed.rows,
    parsed.pdfTasks,
    parsed.work,
    parsed.submissions,
    parsed.uploads,
    parsed.dailyUploads,
  ].filter(Array.isArray);

  if (possibleArrays.length === 0) return [];

  return possibleArrays.sort((a, b) => b.length - a.length)[0];
}

async function readJsonArray(key) {
  try {
    const raw = await AsyncStorage.getItem(key);

    if (!raw) return [];

    const parsed = JSON.parse(raw);
    const rows = extractArrayPayload(parsed);

    return Array.isArray(rows) ? rows : [];
  } catch (error) {
    return [];
  }
}

async function readManyRows(keys) {
  try {
    const rows = [];

    for (const key of keys) {
      const data = await readJsonArray(key);

      rows.push(
        ...data.map((item, index) => ({
          ...item,
          sourceKey: item.sourceKey || key,
          sourceIndex: item.sourceIndex ?? index,
        }))
      );
    }

    return rows;
  } catch (error) {
    return [];
  }
}

async function readJsonObject(key) {
  try {
    const raw = await AsyncStorage.getItem(key);

    if (!raw) return {};

    const parsed = JSON.parse(raw);

    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? parsed
      : {};
  } catch (error) {
    return {};
  }
}

async function readCurrentUserFromStorage() {
  try {
    const entries = await AsyncStorage.multiGet(USER_KEYS);

    for (const [, raw] of entries) {
      if (!raw) continue;

      try {
        const parsed = JSON.parse(raw);

        if (parsed && typeof parsed === 'object') {
          return parsed.user || parsed.employee || parsed.profile || parsed;
        }
      } catch (error) {
        // Ignore invalid user JSON.
      }
    }

    return null;
  } catch (error) {
    return null;
  }
}

function getTaskPdfUri(item = {}) {
  const pdf = item.pdf && typeof item.pdf === 'object' ? item.pdf : {};

  return cleanText(
    pdf.uri ||
      pdf.fileUri ||
      pdf.url ||
      pdf.path ||
      pdf.downloadUrl ||
      item.pdfUri ||
      item.fileUri ||
      item.uri ||
      item.assignedPdfUri ||
      item.managerPdfUri ||
      item.documentUri ||
      item.storedUri ||
      item.downloadUrl ||
      item.fileUrl ||
      item.url ||
      item.path,
    ''
  );
}

function getTaskPdfName(item = {}) {
  const pdf = item.pdf && typeof item.pdf === 'object' ? item.pdf : {};
  const uri = getTaskPdfUri(item);
  const uriName = uri ? String(uri).split('/').pop() : '';

  return cleanText(
    pdf.name ||
      pdf.fileName ||
      pdf.documentName ||
      item.pdfName ||
      item.fileName ||
      item.documentName ||
      item.name ||
      item.assignedFileName ||
      item.pdf ||
      uriName,
    'assigned-work.pdf'
  );
}

function normalizePriority(priority) {
  const value = String(priority || '').toLowerCase();

  if (value.includes('high') || value.includes('urgent')) return 'High';
  if (value.includes('low')) return 'Low';

  return 'Medium';
}

function normalizeStatus(status) {
  const value = String(status || '').toLowerCase();

  if (
    value.includes('completed') ||
    value.includes('submitted') ||
    value.includes('uploaded') ||
    value.includes('approved') ||
    value.includes('done')
  ) {
    return 'Completed';
  }

  if (
    value.includes('pending') ||
    value.includes('review')
  ) {
    return 'Pending Review';
  }

  return 'Open';
}

function normalizeDateKey(value) {
  const date = safeDate(value);

  if (!date) {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(
      today.getDate()
    ).padStart(2, '0')}`;
  }

  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
    date.getDate()
  ).padStart(2, '0')}`;
}

function normalizeTask(item = {}, index = 0) {
  const assignedAt =
    item.assignedAt ||
    item.createdAt ||
    item.date ||
    item.assignedDate ||
    item.workDate ||
    item.dueDate ||
    new Date().toISOString();

  const dateKey = normalizeDateKey(
    item.dateKey ||
      item.workDate ||
      item.assignedDate ||
      item.dueDate ||
      item.date ||
      assignedAt
  );

  const employeeId = cleanText(
    item.employeeId ||
      item.executiveId ||
      item.staffId ||
      item.assignedToId ||
      item.assignedEmployeeId ||
      item.userId,
    ''
  );

  const employeeName = cleanText(
    item.employeeName ||
      item.executiveName ||
      item.assignedToName ||
      item.assignedEmployeeName ||
      item.assignedTo ||
      item.name,
    'Executive'
  );

  const id = cleanText(
    item.id ||
      item.taskId ||
      item.assignmentId ||
      item.workId,
    `TASK-${index + 1}`
  );

  return {
    ...item,
    id,
    taskId: cleanText(item.taskId || item.id || id, id),
    assignmentId: cleanText(item.assignmentId || item.taskId || item.id || id, id),
    workId: cleanText(item.workId || item.assignmentId || item.taskId || id, id),
    taskKey: cleanText(item.taskKey || `${id}|${employeeId}|${dateKey}`, `${id}|${employeeId}|${dateKey}`),

    employeeId,
    executiveId: employeeId,
    staffId: cleanText(item.staffId || employeeId, employeeId),

    employeeName,
    executiveName: employeeName,
    assignedEmployeeName: employeeName,

    title: cleanText(
      item.title ||
        item.taskTitle ||
        item.workTitle ||
        item.subject,
      'Assigned PDF Work'
    ),

    description: cleanText(
      item.description ||
        item.details ||
        item.instructions ||
        item.message ||
        item.remarks ||
        item.notes,
      'Open the assigned PDF and complete the given work.'
    ),

    priority: normalizePriority(item.priority),
    status: normalizeStatus(item.status || item.reviewStatus),

    pdf: getTaskPdfName(item),
    pdfName: getTaskPdfName(item),
    pdfUri: getTaskPdfUri(item),
    fileUri: getTaskPdfUri(item),

    size:
      item.size ||
      item.fileSize ||
      item.pdfSize ||
      item.pdf?.size ||
      item.pdf?.fileSize ||
      0,

    mimeType: cleanText(
      item.mimeType ||
        item.type ||
        item.pdf?.mimeType,
      'application/pdf'
    ),

    assignedBy: cleanText(
      item.assignedBy ||
        item.managerName ||
        item.createdBy,
      'Marketing Manager'
    ),

    managerRole: cleanText(
      item.managerRole ||
        item.assignedByRole ||
        item.createdByRole,
      'Marketing Manager'
    ),

    dateKey,
    assignedAt,
    dueDate: item.dueDate || item.due || '',
    completedAt: item.completedAt || item.submittedAt || item.uploadedAt || '',

    hasExplicitEmployee: Boolean(
      item.employeeId ||
        item.executiveId ||
        item.staffId ||
        item.assignedToId ||
        item.assignedEmployeeId ||
        item.employeeName ||
        item.executiveName ||
        item.assignedToName ||
        item.assignedEmployeeName ||
        item.email ||
        item.employeeEmail
    ),

    sourceKey: item.sourceKey || STORAGE_KEYS.ASSIGNMENTS,
  };
}

function normalizeSubmission(item = {}, index = 0) {
  return {
    ...item,
    id: cleanText(item.id || item.uploadId || item.submissionId, `SUB-${index + 1}`),
    taskId: cleanText(item.taskId || item.assignmentId || item.workId, ''),
    assignmentId: cleanText(item.assignmentId || item.taskId || item.workId, ''),
    taskKey: cleanText(item.taskKey, ''),
    employeeId: cleanText(item.employeeId || item.executiveId || item.staffId, ''),
    executiveId: cleanText(item.executiveId || item.employeeId || item.staffId, ''),
    employeeName: cleanText(item.employeeName || item.executiveName || item.uploadedByName || item.uploadedBy, ''),
    status: normalizeStatus(item.status || item.reviewStatus),
    submittedAt:
      item.submittedAt ||
      item.uploadedAt ||
      item.completedAt ||
      item.createdAt ||
      '',
    fileUri: cleanText(item.fileUri || item.pdfUri || item.uri, ''),
    pdfUri: cleanText(item.pdfUri || item.fileUri || item.uri, ''),
  };
}

function getUserMatchKeys(user = {}) {
  return {
    userId: cleanText(
      user.employeeId ||
        user.executiveId ||
        user.staffId ||
        user.id ||
        user.userId ||
        user.loginId,
      ''
    ),
    userEmail: cleanText(user.email || user.employeeEmail, '').toLowerCase(),
    userName: cleanText(
      user.name ||
        user.employeeName ||
        user.executiveName ||
        user.fullName,
      ''
    ).toLowerCase(),
  };
}

function matchCurrentUser(item, user) {
  if (!user) return true;
  if (item.hasExplicitEmployee === false) return true;

  const { userId, userEmail, userName } = getUserMatchKeys(user);

  if (!userId && !userEmail && !userName) return true;

  const itemId = cleanText(item.employeeId || item.executiveId || item.staffId, '');
  const itemEmail = cleanText(item.email || item.employeeEmail || item.assignedEmail, '').toLowerCase();
  const itemName = cleanText(
    item.employeeName ||
      item.executiveName ||
      item.assignedToName ||
      item.assignedEmployeeName ||
      item.assignedTo,
    ''
  ).toLowerCase();

  if (userId && itemId && userId === itemId) return true;
  if (userEmail && itemEmail && userEmail === itemEmail) return true;
  if (userName && itemName && userName === itemName) return true;

  return false;
}

function isSameTaskSubmission(task, submission) {
  const taskIds = [
    task.id,
    task.taskId,
    task.assignmentId,
    task.workId,
    task.taskKey,
  ].filter(Boolean);

  const submissionIds = [
    submission.id,
    submission.taskId,
    submission.assignmentId,
    submission.workId,
    submission.taskKey,
  ].filter(Boolean);

  if (taskIds.some(id => submissionIds.includes(id))) return true;

  const sameEmployee =
    task.employeeId &&
    submission.employeeId &&
    task.employeeId === submission.employeeId;

  const sameTitle =
    task.title &&
    submission.title &&
    String(task.title).toLowerCase() === String(submission.title).toLowerCase();

  return Boolean(sameEmployee && sameTitle);
}

function mergeUniqueTasks(rows) {
  const map = new Map();

  rows.filter(Boolean).forEach((item, index) => {
    const task = normalizeTask(item, item.sourceIndex ?? index);
    const key = `${task.sourceKey}|${task.id}|${task.employeeId}|${task.dateKey}`;

    if (!map.has(key)) {
      map.set(key, task);
      return;
    }

    map.set(key, {
      ...map.get(key),
      ...task,
    });
  });

  return Array.from(map.values()).sort((a, b) => {
    const first = safeDate(a.assignedAt)?.getTime() || 0;
    const second = safeDate(b.assignedAt)?.getTime() || 0;
    return second - first;
  });
}

function getRouteNames(navigation) {
  const names = new Set();

  try {
    let nav = navigation;

    while (nav) {
      const state = nav.getState?.();

      if (Array.isArray(state?.routeNames)) {
        state.routeNames.forEach(name => names.add(name));
      }

      if (Array.isArray(state?.routes)) {
        state.routes.forEach(route => {
          if (route?.name) names.add(route.name);

          if (Array.isArray(route?.state?.routeNames)) {
            route.state.routeNames.forEach(childName => names.add(childName));
          }

          if (Array.isArray(route?.state?.routes)) {
            route.state.routes.forEach(childRoute => {
              if (childRoute?.name) names.add(childRoute.name);
            });
          }
        });
      }

      nav = nav.getParent?.();
    }
  } catch (error) {
    // Ignore navigation state error.
  }

  return Array.from(names);
}

function safeNavigate(navigation, routeCandidates, params = {}) {
  if (!navigation?.navigate || !routeCandidates) return false;

  const candidates = Array.isArray(routeCandidates)
    ? routeCandidates
    : [routeCandidates];

  const routeNames = getRouteNames(navigation);

  const targetRoute =
    routeNames.length === 0
      ? candidates[0]
      : candidates.find(route => routeNames.includes(route));

  if (!targetRoute) return false;

  try {
    navigation.navigate(targetRoute, params);
    return true;
  } catch (error) {
    return false;
  }
}

async function openUrl(uri, setMessage) {
  try {
    const supported = await Linking.canOpenURL(uri);

    if (!supported) {
      setMessage('Unable to open this PDF.');
      return false;
    }

    await Linking.openURL(uri);
    return true;
  } catch (error) {
    setMessage('Unable to open this PDF.');
    return false;
  }
}

export default function METaskDetailsScreen({ navigation, route }) {
  const app = useApp();

  const [task, setTask] = useState(null);
  const [allTasks, setAllTasks] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [localStatusMap, setLocalStatusMap] = useState({});
  const [submissions, setSubmissions] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const appUser = useMemo(() => {
    return (
      app?.currentUser ||
      app?.user ||
      app?.employee ||
      app?.profile ||
      app?.profiles?.employee ||
      app?.authUser ||
      null
    );
  }, [app]);

  const loadData = useCallback(async () => {
    setLoading(true);
    setMessage('');

    try {
      const [
        storedUser,
        taskRows,
        submissionRows,
        statusMap,
      ] = await Promise.all([
        readCurrentUserFromStorage(),
        readManyRows(ASSIGNMENT_KEYS),
        readManyRows(SUBMISSION_KEYS),
        readJsonObject(STORAGE_KEYS.LOCAL_STATUS),
      ]);

      const userForMatch = appUser || storedUser;

      const contextTasks = [
        ...(Array.isArray(app?.workAssignments) ? app.workAssignments : []),
        ...(Array.isArray(app?.assignedTasks) ? app.assignedTasks : []),
        ...(Array.isArray(app?.pdfAssignments) ? app.pdfAssignments : []),
      ].map((item, index) => ({
        ...item,
        sourceKey: item.sourceKey || 'APP_CONTEXT_ASSIGNMENTS',
        sourceIndex: item.sourceIndex ?? index,
      }));

      const normalizedTasks = mergeUniqueTasks([
        ...contextTasks,
        ...taskRows,
      ]).filter(item => matchCurrentUser(item, userForMatch));

      const contextSubmissions = [
        ...(Array.isArray(app?.submittedWorks) ? app.submittedWorks : []),
        ...(Array.isArray(app?.dailyUploads) ? app.dailyUploads : []),
      ];

      const normalizedSubmissions = [
        ...contextSubmissions,
        ...submissionRows,
      ]
        .filter(Boolean)
        .map(normalizeSubmission)
        .filter(item => matchCurrentUser(item, userForMatch));

      const routeTask = route?.params?.task
        ? normalizeTask(route.params.task)
        : null;

      const routeTaskId = cleanText(
        route?.params?.taskId ||
          route?.params?.assignmentId ||
          route?.params?.workId ||
          route?.params?.taskKey,
        ''
      );

      let selectedTask =
        routeTask ||
        normalizedTasks.find(item =>
          routeTaskId &&
          [
            item.id,
            item.taskId,
            item.assignmentId,
            item.workId,
            item.taskKey,
          ].includes(routeTaskId)
        ) ||
        normalizedTasks[0] ||
        null;

      if (selectedTask) {
        const local =
          statusMap[selectedTask.taskKey] ||
          statusMap[selectedTask.taskId] ||
          statusMap[selectedTask.assignmentId] ||
          statusMap[selectedTask.id];

        const submitted = normalizedSubmissions.find(item =>
          isSameTaskSubmission(selectedTask, item)
        );

        selectedTask = {
          ...selectedTask,
          status: submitted
            ? 'Completed'
            : local?.status
              ? normalizeStatus(local.status)
              : selectedTask.status,
          completedAt:
            submitted?.submittedAt ||
            local?.completedAt ||
            selectedTask.completedAt,
          submittedFileUri:
            submitted?.fileUri ||
            submitted?.pdfUri ||
            local?.submittedPdfUri ||
            '',
        };
      }

      setCurrentUser(storedUser);
      setAllTasks(normalizedTasks);
      setSubmissions(normalizedSubmissions);
      setLocalStatusMap(statusMap);
      setTask(selectedTask);
    } finally {
      setLoading(false);
    }
  }, [
    app?.assignedTasks,
    app?.dailyUploads,
    app?.pdfAssignments,
    app?.submittedWorks,
    app?.workAssignments,
    appUser,
    route?.params?.assignmentId,
    route?.params?.task,
    route?.params?.taskId,
    route?.params?.taskKey,
    route?.params?.workId,
  ]);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [loadData])
  );

  const relatedSubmissions = useMemo(() => {
    if (!task) return [];

    return submissions.filter(item => isSameTaskSubmission(task, item));
  }, [submissions, task]);

  async function openPdf() {
    if (!task?.pdfUri) {
      setMessage('Assigned PDF path is not available.');
      return;
    }

    try {
      setMessage('');

      const uri = task.pdfUri;

      if (Platform.OS === 'web') {
        await openUrl(uri, setMessage);
        return;
      }

      const isRemote = /^https?:\/\//i.test(uri);

      if (isRemote) {
        await openUrl(uri, setMessage);
        return;
      }

      if (String(uri).startsWith('file://')) {
        const fileInfo = await FileSystem.getInfoAsync(uri);

        if (!fileInfo.exists) {
          setMessage('This assigned PDF is not available on this device.');
          return;
        }
      }

      const canShare = await Sharing.isAvailableAsync();

      if (canShare) {
        await Sharing.shareAsync(uri, {
          mimeType: 'application/pdf',
          dialogTitle: 'Open Assigned PDF',
          UTI: 'com.adobe.pdf',
        });
        return;
      }

      await openUrl(uri, setMessage);
    } catch (error) {
      setMessage('Unable to open assigned PDF. Please try again.');
    }
  }

  function goSubmitWork() {
    if (!task) {
      setMessage('No task selected for submission.');
      return;
    }

    const opened = safeNavigate(navigation, SUBMIT_ROUTES, {
      task,
      taskId: task.taskId,
      taskKey: task.taskKey,
      assignmentId: task.assignmentId,
      workId: task.workId,
      employeeId: task.employeeId,
      employeeName: task.employeeName,
      title: task.title,
      description: task.description,
      pdf: task.pdf,
      pdfUri: task.pdfUri,
      fileName: task.pdf,
      fileUri: task.pdfUri,
      size: task.size,
      assignedAt: task.assignedAt,
      dateKey: task.dateKey,
      returnTo: 'METaskDetails',
    });

    if (!opened) {
      setMessage('Submit Work screen route missing. Add MESubmitCompletedWork route in App.js.');
    }
  }

  function goAssignedTasks() {
    const opened = safeNavigate(navigation, [
      'MEAssignedTasks',
      'MEAssignedTasksScreen',
    ]);

    if (!opened) {
      setMessage('MEAssignedTasks route missing in App.js.');
    }
  }

  if (!task) {
    return (
      <ExecutiveScreen
        navigation={navigation}
        title="Task Details"
        subtitle="Open assigned PDF, complete the work and submit before end of day."
        active="Tasks"
      >
        {message ? (
          <View style={localStyles.messageBox}>
            <Ionicons name="information-circle-outline" size={18} color={UI.green} />
            <Text style={localStyles.messageText}>{message}</Text>
          </View>
        ) : null}

        <Card>
          <EmptyState
            icon="document-text-outline"
            title="No assigned task found"
            text="Manager assigned PDF work will appear here. Please check My Assigned Tasks screen."
          />

          <TouchableOpacity
            activeOpacity={0.85}
            style={localStyles.primaryAction}
            onPress={goAssignedTasks}
          >
            <Ionicons name="list-outline" size={20} color={UI.white} />
            <Text style={localStyles.primaryActionText}>Go to Assigned Tasks</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.85}
            style={localStyles.refreshAction}
            onPress={loadData}
            disabled={loading}
          >
            <Ionicons
              name={loading ? 'hourglass-outline' : 'refresh-outline'}
              size={19}
              color={UI.green}
            />
            <Text style={localStyles.refreshActionText}>
              {loading ? 'Loading...' : 'Refresh'}
            </Text>
          </TouchableOpacity>
        </Card>
      </ExecutiveScreen>
    );
  }

  return (
    <ExecutiveScreen
      navigation={navigation}
      title="Task Details"
      subtitle="Open assigned PDF, complete the work and submit before end of day."
      active="Tasks"
    >
      {message ? (
        <View style={localStyles.messageBox}>
          <Ionicons name="information-circle-outline" size={18} color={UI.green} />
          <Text style={localStyles.messageText}>{message}</Text>
        </View>
      ) : null}

      <Card>
        <View style={localStyles.taskHeader}>
          <View style={[styles.iconCircle, { backgroundColor: UI.softPurple }]}>
            <Ionicons name="document-text" size={24} color={UI.purple} />
          </View>

          <View style={localStyles.taskHeaderInfo}>
            <Text style={localStyles.taskTitle} numberOfLines={2}>
              {task.title}
            </Text>

            <Text style={localStyles.priorityText}>
              {task.priority} Priority
            </Text>
          </View>

          <Pill label={task.priority} type={priorityType(task.priority)} />
        </View>

        <View style={localStyles.divider} />

        <InfoLine
          icon="person-outline"
          label="Assigned By"
          value={`${task.assignedBy} (${task.managerRole})`}
        />

        <InfoLine
          icon="calendar-outline"
          label="Assigned Date"
          value={formatDateTime(task.assignedAt)}
          color={UI.blue}
        />

        <InfoLine
          icon="alarm-outline"
          label="Due Date"
          value={task.dueDate ? formatDateTime(task.dueDate) : 'Not mentioned'}
          color={UI.orange}
        />

        <InfoLine
          icon="calendar-clear-outline"
          label="Work Date"
          value={formatDate(task.dateKey)}
          color={UI.green}
        />

        <InfoLine
          icon="checkmark-circle-outline"
          label="Status"
          value={task.status}
          color={task.status === 'Completed' ? UI.green : UI.orange}
        />

        {task.completedAt ? (
          <InfoLine
            icon="checkmark-done-outline"
            label="Completed"
            value={formatDateTime(task.completedAt)}
            color={UI.green}
          />
        ) : null}

        <View style={localStyles.descriptionBox}>
          <Text style={localStyles.descriptionLabel}>Description</Text>

          <Text style={localStyles.descriptionText}>
            {task.description}
          </Text>
        </View>
      </Card>

      <Card>
        <View style={localStyles.cardTitleRow}>
          <Text style={styles.sectionTitle}>Attached PDF</Text>

          <TouchableOpacity
            activeOpacity={0.85}
            style={localStyles.refreshMini}
            onPress={loadData}
            disabled={loading}
          >
            <Ionicons
              name={loading ? 'hourglass-outline' : 'refresh-outline'}
              size={18}
              color={UI.green}
            />
          </TouchableOpacity>
        </View>

        <FileRow
          file={task.pdf}
          size={formatFileSize(task.size)}
          buttonLabel="Open PDF"
          color={UI.blue}
          onPress={openPdf}
        />

        {!task.pdfUri ? (
          <Text style={localStyles.warningText}>
            PDF path is missing for this task. Please ask manager to re-upload the assigned PDF.
          </Text>
        ) : null}
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Submission Status</Text>

        {relatedSubmissions.length === 0 ? (
          <View style={localStyles.submissionEmpty}>
            <Ionicons name="cloud-upload-outline" size={28} color={UI.muted} />

            <Text style={localStyles.submissionEmptyTitle}>
              Work not submitted yet
            </Text>

            <Text style={localStyles.submissionEmptyText}>
              Open the assigned PDF, complete the work, then upload your completed PDF.
            </Text>
          </View>
        ) : (
          relatedSubmissions.map(item => (
            <View key={`${item.id}-${item.submittedAt}`} style={localStyles.submissionRow}>
              <View style={localStyles.submissionIcon}>
                <Ionicons name="document-text" size={20} color={UI.green} />
              </View>

              <View style={localStyles.submissionInfo}>
                <Text style={localStyles.submissionTitle} numberOfLines={1}>
                  Submitted Work
                </Text>

                <Text style={localStyles.submissionMeta} numberOfLines={1}>
                  {formatDateTime(item.submittedAt)}
                </Text>
              </View>

              <Pill label={item.status} type={statusType(item.status)} />
            </View>
          ))
        )}
      </Card>

      <TouchableOpacity
        activeOpacity={0.85}
        style={[
          styles.primaryButton,
          {
            backgroundColor: task.status === 'Completed' ? UI.blue : UI.green,
          },
        ]}
        onPress={goSubmitWork}
      >
        <Ionicons name="cloud-upload-outline" size={20} color={UI.white} />

        <Text style={styles.primaryButtonText}>
          {task.status === 'Completed'
            ? 'Submit Updated Work'
            : 'Complete & Submit Work'}
        </Text>
      </TouchableOpacity>
    </ExecutiveScreen>
  );
}

function EmptyState({
  icon,
  title,
  text,
}) {
  return (
    <View style={localStyles.emptyBox}>
      <Ionicons name={icon} size={34} color={UI.muted} />

      <Text style={localStyles.emptyTitle}>
        {title}
      </Text>

      <Text style={localStyles.emptyText}>
        {text}
      </Text>
    </View>
  );
}

const localStyles = StyleSheet.create({
  messageBox: {
    borderWidth: 1,
    borderColor: '#BCEBD1',
    borderRadius: 16,
    backgroundColor: UI.softGreen,
    padding: 11,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  messageText: {
    flex: 1,
    color: UI.navy,
    fontSize: 12,
    fontWeight: '800',
    marginLeft: 8,
    lineHeight: 17,
  },

  taskHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  taskHeaderInfo: {
    flex: 1,
  },

  taskTitle: {
    color: UI.navy,
    fontWeight: '900',
    fontSize: 17,
    lineHeight: 22,
  },

  priorityText: {
    color: UI.red,
    fontWeight: '900',
    marginTop: 4,
  },

  divider: {
    height: 1,
    backgroundColor: UI.line,
    marginVertical: 14,
  },

  descriptionBox: {
    marginTop: 12,
    borderWidth: 1,
    borderColor: UI.line,
    borderRadius: 16,
    padding: 12,
    backgroundColor: '#F8FAFC',
  },

  descriptionLabel: {
    color: UI.muted,
    fontWeight: '800',
    marginBottom: 5,
  },

  descriptionText: {
    color: UI.text,
    fontWeight: '700',
    lineHeight: 20,
  },

  cardTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  refreshMini: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: UI.softGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },

  warningText: {
    color: UI.orange,
    fontWeight: '800',
    fontSize: 12,
    lineHeight: 18,
    marginTop: 10,
  },

  submissionEmpty: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
  },

  submissionEmptyTitle: {
    color: UI.navy,
    fontSize: 14,
    fontWeight: '900',
    marginTop: 8,
  },

  submissionEmptyText: {
    color: UI.muted,
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 4,
    lineHeight: 18,
  },

  submissionRow: {
    borderWidth: 1,
    borderColor: UI.line,
    borderRadius: 16,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    backgroundColor: UI.white,
  },

  submissionIcon: {
    width: 42,
    height: 42,
    borderRadius: 15,
    backgroundColor: UI.softGreen,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  submissionInfo: {
    flex: 1,
  },

  submissionTitle: {
    color: UI.navy,
    fontSize: 13,
    fontWeight: '900',
  },

  submissionMeta: {
    color: UI.muted,
    fontSize: 11,
    fontWeight: '700',
    marginTop: 3,
  },

  primaryAction: {
    minHeight: 44,
    borderRadius: 16,
    backgroundColor: UI.green,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginTop: 14,
  },

  primaryActionText: {
    color: UI.white,
    fontSize: 13,
    fontWeight: '900',
    marginLeft: 6,
  },

  refreshAction: {
    minHeight: 42,
    borderRadius: 16,
    backgroundColor: UI.softGreen,
    borderWidth: 1,
    borderColor: '#BCEBD1',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginTop: 10,
  },

  refreshActionText: {
    color: UI.green,
    fontSize: 12,
    fontWeight: '900',
    marginLeft: 6,
  },

  emptyBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 22,
  },

  emptyTitle: {
    color: UI.navy,
    fontSize: 15,
    fontWeight: '900',
    marginTop: 9,
  },

  emptyText: {
    color: UI.muted,
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 18,
    marginTop: 4,
  },
});