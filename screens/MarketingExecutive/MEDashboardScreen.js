

import React, { useCallback, useMemo, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { useApp } from '../../context/AppContext';

import {
  ExecutiveScreen,
  Card,
  StatCard,
  ActionTile,
  Avatar,
  ProgressBar,
  SectionTitle,
  Pill,
  COLORS,
  styles,
  priorityType,
  statusType,
} from './MECommon';

const STORAGE_KEYS = {
  ASSIGNMENTS: 'MM_PDF_WORK_ASSIGNMENTS',
  SUBMISSIONS: 'ME_SUBMITTED_COMPLETED_WORKS',
  MANAGER_UPLOADS: 'MM_DAILY_EMPLOYEE_PDF_UPLOADS',
  LOCAL_STATUS: 'ME_ASSIGNED_TASK_LOCAL_STATUS',
  LEAVES: 'ME_EXECUTIVE_LEAVE_REQUESTS',
  ISSUES: 'ME_EXECUTIVE_ISSUES',
  NOTIFICATIONS: 'MM_EXECUTIVE_NOTIFICATIONS',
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

const LEAVE_KEYS = [
  'ME_EXECUTIVE_LEAVE_REQUESTS',
  'MM_EXECUTIVE_LEAVE_REQUESTS',
  'ADMIN_EXECUTIVE_LEAVE_REQUESTS',
];

const ISSUE_KEYS = [
  'ME_EXECUTIVE_ISSUES',
  'MM_EXECUTIVE_ISSUES',
  'ADMIN_EXECUTIVE_ISSUES',
  'MARKETING_EXECUTIVE_ISSUES',
];

const USER_KEYS = [
  'ME_CURRENT_USER',
  'CURRENT_USER',
  'LOGGED_IN_EMPLOYEE',
  'AUTH_EMPLOYEE',
  'MM_LOGGED_EMPLOYEE',
  'STAFF_USER',
  'EMPLOYEE_PROFILE',
  'AUTH_USER',
  'STAFF_AUTH',
  'EMPLOYEE_AUTH',
];

function cleanText(value, fallback = '') {
  if (value === null || value === undefined) return fallback;

  if (typeof value === 'string') {
    const text = value.trim();
    return text || fallback;
  }

  if (typeof value === 'number') return String(value);
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';

  if (typeof value === 'object') {
    return cleanText(
      value.name ||
        value.employeeName ||
        value.executiveName ||
        value.fullName ||
        value.title ||
        value.label ||
        value.fileName ||
        value.employeeId ||
        value.id,
      fallback
    );
  }

  return String(value);
}

function extractArrayPayload(parsed) {
  if (Array.isArray(parsed)) return parsed;

  if (!parsed || typeof parsed !== 'object') return [];

  const possibleArrays = [
    parsed.assignments,
    parsed.tasks,
    parsed.submissions,
    parsed.uploads,
    parsed.dailyUploads,
    parsed.leaves,
    parsed.leaveRequests,
    parsed.issues,
    parsed.issueRequests,
    parsed.notifications,
    parsed.items,
    parsed.data,
    parsed.records,
    parsed.rows,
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

function unwrapUserPayload(value) {
  if (!value || typeof value !== 'object') return null;

  return (
    value.user ||
    value.employee ||
    value.profile ||
    value.currentUser ||
    value.authUser ||
    value.staff ||
    value
  );
}

function hasUsefulUser(user = {}) {
  if (!user || typeof user !== 'object') return false;

  const id = cleanText(
    user.employeeId ||
      user.executiveId ||
      user.staffId ||
      user.id ||
      user.userId ||
      user.loginId,
    ''
  );

  const email = cleanText(user.email || user.employeeEmail, '');
  const phone = cleanText(user.phone || user.mobile, '');

  const name = cleanText(
    user.name ||
      user.employeeName ||
      user.fullName ||
      user.executiveName,
    ''
  );

  return Boolean(id || email || phone || name);
}

function normalizeLoggedEmployee(user = {}) {
  const raw = unwrapUserPayload(user) || {};

  const id = cleanText(
    raw.employeeId ||
      raw.executiveId ||
      raw.staffId ||
      raw.loginId ||
      raw.id ||
      raw.userId,
    ''
  );

  const name = cleanText(
    raw.name ||
      raw.employeeName ||
      raw.fullName ||
      raw.executiveName,
    'Marketing Executive'
  );

  const phone = cleanText(raw.phone || raw.mobile, '');
  const email = cleanText(raw.email || raw.employeeEmail, '').toLowerCase();

  return {
    ...raw,
    id: cleanText(raw.id || id, id),
    employeeId: cleanText(raw.employeeId || id, id),
    executiveId: cleanText(raw.executiveId || id, id),
    staffId: cleanText(raw.staffId || id, id),
    loginId: cleanText(raw.loginId || id, id),
    name,
    employeeName: cleanText(raw.employeeName || name, name),
    executiveName: cleanText(raw.executiveName || name, name),
    fullName: cleanText(raw.fullName || name, name),
    phone,
    mobile: cleanText(raw.mobile || phone, phone),
    email,
    role: cleanText(raw.role || raw.department || raw.designation, 'Marketing Executive'),
    department: cleanText(raw.department || raw.role || raw.designation, 'Marketing Executive'),
    designation: cleanText(raw.designation || raw.role || raw.department, 'Marketing Executive'),
    status: cleanText(raw.status, 'Active'),
    active: raw.active !== false,
  };
}

async function readCurrentUserFromStorage() {
  try {
    const entries = await AsyncStorage.multiGet(USER_KEYS);

    for (const [, raw] of entries) {
      if (!raw) continue;

      try {
        const parsed = JSON.parse(raw);
        const user = unwrapUserPayload(parsed);

        if (hasUsefulUser(user)) {
          return normalizeLoggedEmployee(user);
        }
      } catch (error) {
        // Ignore invalid user data.
      }
    }

    return null;
  } catch (error) {
    return null;
  }
}

async function readLocalStatusMap() {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEYS.LOCAL_STATUS);

    if (!raw) return {};

    const parsed = JSON.parse(raw);

    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? parsed
      : {};
  } catch (error) {
    return {};
  }
}

function safeDate(value) {
  const date = value ? new Date(value) : null;
  return date && !Number.isNaN(date.getTime()) ? date : null;
}

function isToday(value) {
  const date = safeDate(value);

  if (!date) return false;

  const now = new Date();

  return (
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate()
  );
}

function formatDateTime(value) {
  const date = safeDate(value);

  if (!date) return '-';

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

function getEmployeeId(user = {}) {
  return cleanText(
    user.employeeId ||
      user.executiveId ||
      user.staffId ||
      user.id ||
      user.userId ||
      user.loginId,
    ''
  );
}

function getEmployeeName(user = {}) {
  return cleanText(
    user.name ||
      user.employeeName ||
      user.fullName ||
      user.executiveName,
    'Marketing Executive'
  );
}

function getEmployeeEmail(user = {}) {
  return cleanText(user.email || user.employeeEmail, '').toLowerCase();
}

function getEmployeePhone(user = {}) {
  return cleanText(user.phone || user.mobile, '').replace(/\D/g, '');
}

function getTaskPdfName(item = {}) {
  const pdf = item.pdf && typeof item.pdf === 'object' ? item.pdf : {};

  return cleanText(
    pdf.name ||
      pdf.fileName ||
      item.pdfName ||
      item.fileName ||
      item.documentName ||
      item.name ||
      item.title,
    'assigned-work.pdf'
  );
}

function getTaskPdfUri(item = {}) {
  const pdf = item.pdf && typeof item.pdf === 'object' ? item.pdf : {};

  return cleanText(
    pdf.uri ||
      pdf.fileUri ||
      pdf.url ||
      item.pdfUri ||
      item.fileUri ||
      item.uri ||
      item.documentUri ||
      item.downloadUrl ||
      item.fileUrl ||
      item.url,
    ''
  );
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

  return 'Open';
}

function normalizePriority(priority) {
  const value = String(priority || '').toLowerCase();

  if (value.includes('high') || value.includes('urgent')) return 'High';
  if (value.includes('low')) return 'Low';

  return 'Medium';
}

function normalizeTask(item = {}, index = 0) {
  const assignedAt =
    item.assignedAt ||
    item.createdAt ||
    item.date ||
    item.assignedDate ||
    item.dueDate ||
    new Date().toISOString();

  const employeeId = cleanText(
    item.employeeId ||
      item.executiveId ||
      item.staffId ||
      item.assignedEmployeeId ||
      item.assignedToId,
    ''
  );

  const employeeName = cleanText(
    item.employeeName ||
      item.executiveName ||
      item.assignedEmployeeName ||
      item.assignedToName ||
      item.assignedTo ||
      item.name,
    'Executive'
  );

  const employeeEmail = cleanText(
    item.email ||
      item.employeeEmail ||
      item.executiveEmail ||
      item.assignedEmail ||
      item.assignedEmployeeEmail,
    ''
  ).toLowerCase();

  const employeePhone = cleanText(
    item.phone ||
      item.mobile ||
      item.employeePhone ||
      item.executivePhone ||
      item.assignedPhone,
    ''
  );

  const id = cleanText(
    item.id || item.taskId || item.assignmentId || item.workId,
    `TASK-${index + 1}`
  );

  return {
    ...item,
    id,
    taskId: cleanText(item.taskId || id, id),
    assignmentId: cleanText(item.assignmentId || id, id),
    workId: cleanText(item.workId || id, id),

    employeeId,
    executiveId: employeeId,
    staffId: cleanText(item.staffId || employeeId, employeeId),
    assignedEmployeeId: employeeId,
    assignedToId: cleanText(item.assignedToId || employeeId, employeeId),

    employeeName,
    executiveName: employeeName,
    assignedEmployeeName: employeeName,
    assignedToName: employeeName,

    employeeEmail,
    assignedEmail: employeeEmail,
    email: employeeEmail,

    employeePhone,
    phone: employeePhone,
    mobile: cleanText(item.mobile || employeePhone, employeePhone),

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

    pdfName: getTaskPdfName(item),
    pdfUri: getTaskPdfUri(item),

    assignedBy: cleanText(
      item.assignedBy ||
        item.managerName ||
        item.createdBy,
      'Marketing Manager'
    ),

    assignedAt,
    dueDate: item.dueDate || '',
    completedAt: item.completedAt || item.submittedAt || item.uploadedAt || '',
    sourceKey: item.sourceKey || STORAGE_KEYS.ASSIGNMENTS,
  };
}

function normalizeSubmission(item = {}, index = 0) {
  const employeeId = cleanText(
    item.employeeId ||
      item.executiveId ||
      item.staffId ||
      item.assignedEmployeeId ||
      item.uploadedById,
    ''
  );

  const employeeName = cleanText(
    item.employeeName ||
      item.executiveName ||
      item.assignedEmployeeName ||
      item.uploadedByName ||
      item.uploadedBy,
    ''
  );

  const employeeEmail = cleanText(
    item.email ||
      item.employeeEmail ||
      item.executiveEmail ||
      item.assignedEmail,
    ''
  ).toLowerCase();

  const employeePhone = cleanText(
    item.phone ||
      item.mobile ||
      item.employeePhone ||
      item.executivePhone,
    ''
  );

  const taskId = cleanText(
    item.taskId || item.assignmentId || item.workId || item.id,
    ''
  );

  return {
    ...item,
    id: cleanText(item.id || item.submissionId || item.uploadId, `SUB-${index + 1}`),
    taskId,
    assignmentId: item.assignmentId || taskId,
    workId: item.workId || taskId,
    employeeId,
    executiveId: employeeId,
    staffId: cleanText(item.staffId || employeeId, employeeId),
    employeeName,
    executiveName: employeeName,
    employeeEmail,
    email: employeeEmail,
    employeePhone,
    phone: employeePhone,
    status: normalizeStatus(item.status || item.reviewStatus),
    submittedAt:
      item.submittedAt ||
      item.uploadedAt ||
      item.completedAt ||
      item.createdAt ||
      '',
  };
}

function matchesCurrentUser(record, user) {
  if (!user || !hasUsefulUser(user)) return true;

  const normalizedUser = normalizeLoggedEmployee(user);

  const userId = getEmployeeId(normalizedUser);
  const userName = cleanText(
    normalizedUser.name ||
      normalizedUser.employeeName ||
      normalizedUser.executiveName,
    ''
  ).toLowerCase();
  const userEmail = getEmployeeEmail(normalizedUser);
  const userPhone = getEmployeePhone(normalizedUser);

  if (!userId && !userName && !userEmail && !userPhone) return true;

  const recordId = cleanText(
    record.employeeId ||
      record.executiveId ||
      record.staffId ||
      record.assignedEmployeeId ||
      record.assignedToId ||
      record.uploadedById,
    ''
  );

  const recordName = cleanText(
    record.employeeName ||
      record.executiveName ||
      record.assignedEmployeeName ||
      record.assignedToName ||
      record.assignedTo ||
      record.uploadedByName ||
      record.uploadedBy,
    ''
  ).toLowerCase();

  const recordEmail = cleanText(
    record.email ||
      record.employeeEmail ||
      record.assignedEmail ||
      record.executiveEmail,
    ''
  ).toLowerCase();

  const recordPhone = cleanText(
    record.phone ||
      record.mobile ||
      record.employeePhone ||
      record.executivePhone,
    ''
  ).replace(/\D/g, '');

  if (userId && recordId && userId === recordId) return true;
  if (userEmail && recordEmail && userEmail === recordEmail) return true;
  if (userPhone && recordPhone && userPhone === recordPhone) return true;
  if (userName && recordName && userName === recordName) return true;

  return false;
}

function isSameTaskSubmission(task, submission) {
  const taskIds = [
    task.id,
    task.taskId,
    task.assignmentId,
    task.workId,
  ].filter(Boolean);

  const submissionIds = [
    submission.taskId,
    submission.assignmentId,
    submission.workId,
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
    const task = normalizeTask(item, index);
    const key = `${task.sourceKey}-${task.id}-${task.employeeId || task.employeeName || index}`;

    if (!map.has(key)) {
      map.set(key, task);
    } else {
      map.set(key, {
        ...map.get(key),
        ...task,
      });
    }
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
    // Ignore navigation state errors.
  }

  return Array.from(names);
}

function safeNavigate(navigation, routeCandidates, params = {}) {
  if (!navigation?.navigate) return;

  const candidates = Array.isArray(routeCandidates)
    ? routeCandidates
    : [routeCandidates];

  const routeNames = getRouteNames(navigation);

  const routeName =
    routeNames.length === 0
      ? candidates[0]
      : candidates.find(name => routeNames.includes(name));

  if (!routeName) return;

  try {
    navigation.navigate(routeName, params);
  } catch (error) {
    // Avoid navigation crash.
  }
}

function getStatusSummary(tasks) {
  return tasks.reduce(
    (acc, task) => {
      acc.total += 1;

      if (isToday(task.assignedAt)) {
        acc.today += 1;
      }

      if (task.status === 'Completed') {
        acc.completed += 1;
      } else {
        acc.open += 1;
      }

      return acc;
    },
    {
      total: 0,
      today: 0,
      open: 0,
      completed: 0,
    }
  );
}

function pickBestUser(routeEmployee, app, storageUser) {
  const routeUser = unwrapUserPayload(routeEmployee);

  if (hasUsefulUser(routeUser)) {
    return normalizeLoggedEmployee(routeUser);
  }

  const appUsers = [
    app?.currentUser,
    app?.auth?.user,
    app?.user,
    app?.employee,
    app?.authUser,
    app?.profile,
  ];

  for (const item of appUsers) {
    const user = unwrapUserPayload(item);

    if (hasUsefulUser(user)) {
      return normalizeLoggedEmployee(user);
    }
  }

  if (hasUsefulUser(storageUser)) {
    return normalizeLoggedEmployee(storageUser);
  }

  const profileEmployee = app?.profiles?.employee;

  if (hasUsefulUser(profileEmployee)) {
    return normalizeLoggedEmployee(profileEmployee);
  }

  return normalizeLoggedEmployee({
    name: 'Marketing Executive',
    role: 'Marketing Executive',
    department: 'Marketing Executive',
    designation: 'Marketing Executive',
  });
}

export default function MEDashboardScreen({ navigation, route }) {
  const app = useApp();

  const [storageTasks, setStorageTasks] = useState([]);
  const [storageSubmissions, setStorageSubmissions] = useState([]);
  const [localStatusMap, setLocalStatusMap] = useState({});
  const [storageUser, setStorageUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const employee = useMemo(() => {
    return pickBestUser(route?.params?.employee, app, storageUser);
  }, [app, route?.params?.employee, storageUser]);

  const employeeName = getEmployeeName(employee);

  const loadData = useCallback(async () => {
    setLoading(true);

    try {
      const [
        assignmentRows,
        submissionRows,
        localStatuses,
        currentUser,
      ] = await Promise.all([
        readManyRows(ASSIGNMENT_KEYS),
        readManyRows(SUBMISSION_KEYS),
        readLocalStatusMap(),
        readCurrentUserFromStorage(),
      ]);

      setStorageTasks(assignmentRows);
      setStorageSubmissions(submissionRows);
      setLocalStatusMap(localStatuses);
      setStorageUser(currentUser);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [loadData])
  );

  const dashboardData = useMemo(() => {
    const contextTasks = [
      ...(Array.isArray(app?.workAssignments) ? app.workAssignments : []),
      ...(Array.isArray(app?.assignedTasks) ? app.assignedTasks : []),
      ...(Array.isArray(app?.pdfAssignments) ? app.pdfAssignments : []),
    ];

    const contextSubmissions = [
      ...(Array.isArray(app?.submittedWorks) ? app.submittedWorks : []),
      ...(Array.isArray(app?.dailyUploads) ? app.dailyUploads : []),
    ];

    const userForMatch = hasUsefulUser(employee) ? employee : null;

    const tasks = mergeUniqueTasks([...contextTasks, ...storageTasks])
      .filter(task => matchesCurrentUser(task, userForMatch));

    const submissions = [...contextSubmissions, ...storageSubmissions]
      .filter(Boolean)
      .map(normalizeSubmission)
      .filter(item => matchesCurrentUser(item, userForMatch));

    const finalTasks = tasks.map(task => {
      const localKey = `${task.sourceKey}|${task.id}|${task.employeeId}`;
      const local =
        localStatusMap[localKey] ||
        localStatusMap[task.taskId] ||
        localStatusMap[task.assignmentId] ||
        localStatusMap[task.id];

      const submitted = submissions.find(item =>
        isSameTaskSubmission(task, item)
      );

      if (submitted) {
        return {
          ...task,
          status: 'Completed',
          completedAt: submitted.submittedAt || task.completedAt,
        };
      }

      if (local) {
        return {
          ...task,
          status: normalizeStatus(local.status || task.status),
          completedAt: local.completedAt || task.completedAt,
        };
      }

      return task;
    });

    const summary = getStatusSummary(finalTasks);

    const recentTasks = finalTasks.slice(0, 3);

    const todayTasks = finalTasks.filter(task => isToday(task.assignedAt));
    const todayCompleted = todayTasks.filter(task => task.status === 'Completed').length;

    const todayPercent =
      todayTasks.length === 0
        ? 0
        : Math.round((todayCompleted / todayTasks.length) * 100);

    const overallPercent =
      summary.total === 0
        ? 0
        : Math.round((summary.completed / summary.total) * 100);

    return {
      tasks: finalTasks,
      submissions,
      summary,
      recentTasks,
      todayTasks,
      todayCompleted,
      todayPercent,
      overallPercent,
    };
  }, [
    app?.workAssignments,
    app?.assignedTasks,
    app?.pdfAssignments,
    app?.submittedWorks,
    app?.dailyUploads,
    employee,
    storageTasks,
    storageSubmissions,
    localStatusMap,
  ]);

  function goTo(routeCandidates, params = {}) {
    safeNavigate(navigation, routeCandidates, {
      employee,
      user: employee,
      employeeId: getEmployeeId(employee),
      ...params,
    });
  }

  const statsList = [
    {
      id: 'today',
      icon: 'clipboard-outline',
      label: 'Assigned Today',
      value: dashboardData.summary.today,
      bg: COLORS.softBlue,
      color: COLORS.blue,
      route: ['MEAssignedTasks', 'MEAssignedTasksScreen'],
    },
    {
      id: 'open',
      icon: 'document-text-outline',
      label: 'Open PDFs',
      value: dashboardData.summary.open,
      bg: COLORS.softPurple,
      color: COLORS.purple,
      route: ['MEAssignedTasks', 'MEAssignedTasksScreen'],
    },
    {
      id: 'submitted',
      icon: 'checkmark-circle-outline',
      label: 'Submitted',
      value: dashboardData.summary.completed,
      bg: COLORS.softGreen,
      color: COLORS.green,
      route: ['MESubmissionHistory', 'MESubmissionHistoryScreen'],
    },
    {
      id: 'pending',
      icon: 'time-outline',
      label: 'Pending',
      value: dashboardData.summary.open,
      bg: COLORS.softOrange,
      color: COLORS.orange,
      route: ['MEAssignedTasks', 'MEAssignedTasksScreen'],
    },
  ];

  return (
    <ExecutiveScreen
      navigation={navigation}
      title="Marketing Executive Dashboard"
      subtitle="Open assigned PDF work and track daily submission status."
      active="Dashboard"
      showBack={false}
    >
      <Card>
        <View style={localStyles.profileRow}>
          <Avatar label={employeeName} size={58} />

          <View style={localStyles.profileTextWrap}>
            <Text style={localStyles.greetingText} numberOfLines={1}>
              Hello, {employeeName}
            </Text>

            <Text style={localStyles.roleText} numberOfLines={1}>
              {cleanText(employee.role || employee.designation, 'Marketing Executive')}
            </Text>

            <Text style={localStyles.employeeIdText} numberOfLines={1}>
              {getEmployeeId(employee) || 'Employee ID not available'}
            </Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.85}
            style={localStyles.refreshButton}
            onPress={loadData}
            disabled={loading}
          >
            <Ionicons
              name={loading ? 'hourglass-outline' : 'refresh-outline'}
              size={20}
              color={COLORS.green}
            />
          </TouchableOpacity>
        </View>
      </Card>

      <View style={localStyles.statsRow}>
        {statsList.map(item => (
          <StatCard
            key={item.id}
            icon={item.icon}
            label={item.label}
            value={item.value}
            bg={item.bg}
            color={item.color}
            onPress={() => goTo(item.route)}
          />
        ))}
      </View>

      <Card>
        <SectionTitle title="Current Tasks" />

        {dashboardData.recentTasks.length === 0 ? (
          <EmptyState
            icon="document-text-outline"
            title="No assigned PDF work"
            text="When Marketing Manager assigns PDF work, it will appear here."
          />
        ) : (
          dashboardData.recentTasks.map(task => (
            <TaskRow
              key={`${task.sourceKey}-${task.id}`}
              title={task.title}
              sub={task.pdfName}
              priority={task.priority}
              status={task.status}
              color={
                task.priority === 'High'
                  ? COLORS.red
                  : task.priority === 'Medium'
                    ? COLORS.orange
                    : COLORS.green
              }
              onPress={() =>
                goTo(['MEAssignedTasks', 'MEAssignedTasksScreen'], {
                  task,
                  taskId: task.taskId,
                })
              }
            />
          ))
        )}

        {dashboardData.tasks.length > 3 ? (
          <TouchableOpacity
            activeOpacity={0.85}
            style={localStyles.viewAllButton}
            onPress={() => goTo(['MEAssignedTasks', 'MEAssignedTasksScreen'])}
          >
            <Text style={localStyles.viewAllText}>View all assigned work</Text>
            <Ionicons name="arrow-forward-outline" size={18} color={COLORS.green} />
          </TouchableOpacity>
        ) : null}
      </Card>

      <Card>
        <SectionTitle title="Today’s Status" />

        <StatusRow
          icon="refresh-outline"
          label="Today Progress"
          value={`${dashboardData.todayCompleted}/${dashboardData.todayTasks.length}`}
          percent={dashboardData.todayPercent}
          color={COLORS.blue}
        />

        <StatusRow
          icon="checkmark-circle-outline"
          label="Overall Done"
          value={`${dashboardData.summary.completed}/${dashboardData.summary.total}`}
          percent={dashboardData.overallPercent}
          color={COLORS.green}
        />
      </Card>

      <Card>
        <SectionTitle title="Quick Actions" />

        <View style={localStyles.actionRow}>
          <ActionTile
            icon="document-text-outline"
            label="Open Assigned PDF"
            bg={COLORS.softBlue}
            color={COLORS.blue}
            onPress={() => goTo(['MEAssignedTasks', 'MEAssignedTasksScreen'])}
          />

          <ActionTile
            icon="cloud-upload-outline"
            label="Submit Work"
            bg={COLORS.softGreen}
            color={COLORS.green}
            onPress={() => goTo(['MESubmitCompletedWork', 'MESubmitCompletedWorkScreen'])}
          />
        </View>

        <View style={localStyles.actionRow}>
          <ActionTile
            icon="calendar-outline"
            label="Apply Leave"
            bg={COLORS.softPurple}
            color={COLORS.purple}
            onPress={() => goTo(['MELeaveIssue', 'MELeaveIssueScreen'])}
          />

          <ActionTile
            icon="alert-circle-outline"
            label="Raise Issue"
            bg={COLORS.softOrange}
            color={COLORS.orange}
            onPress={() => goTo(['MELeaveIssue', 'MELeaveIssueScreen'])}
          />
        </View>
      </Card>
    </ExecutiveScreen>
  );
}

function TaskRow({
  title,
  sub,
  priority,
  status,
  color,
  onPress,
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      style={localStyles.taskRow}
      onPress={onPress}
    >
      <View style={[styles.smallIcon, { backgroundColor: `${color}18` }]}>
        <Ionicons name="document-text" size={18} color={color} />
      </View>

      <View style={localStyles.taskInfo}>
        <Text style={localStyles.taskTitle} numberOfLines={1}>
          {title}
        </Text>

        <Text style={localStyles.taskSub} numberOfLines={1}>
          <Ionicons name="document-outline" size={13} /> {sub}
        </Text>

        <View style={localStyles.taskPillRow}>
          <Pill label={priority} type={priorityType(priority)} />
          <Pill label={status} type={statusType(status)} />
        </View>
      </View>

      <Ionicons name="chevron-forward" size={20} color={COLORS.muted} />
    </TouchableOpacity>
  );
}

function StatusRow({
  icon,
  label,
  value,
  percent,
  color,
}) {
  return (
    <View style={localStyles.statusRow}>
      <View style={[styles.smallIcon, { backgroundColor: `${color}18` }]}>
        <Ionicons name={icon} size={18} color={color} />
      </View>

      <Text style={localStyles.statusLabel}>{label}</Text>

      <ProgressBar value={percent} color={color} />

      <Text style={localStyles.statusValue}>{value}</Text>
    </View>
  );
}

function EmptyState({ icon, title, text }) {
  return (
    <View style={localStyles.emptyBox}>
      <Ionicons name={icon} size={30} color={COLORS.muted} />
      <Text style={localStyles.emptyTitle}>{title}</Text>
      <Text style={localStyles.emptyText}>{text}</Text>
    </View>
  );
}

const localStyles = StyleSheet.create({
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  profileTextWrap: {
    flex: 1,
  },

  greetingText: {
    color: COLORS.navy,
    fontSize: 18,
    fontWeight: '900',
  },

  roleText: {
    color: COLORS.muted,
    fontWeight: '700',
    marginTop: 3,
  },

  employeeIdText: {
    color: COLORS.green,
    fontWeight: '900',
    marginTop: 3,
    fontSize: 12,
  },

  refreshButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.softGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },

  statsRow: {
    flexDirection: 'row',
    marginBottom: 14,
  },

  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    backgroundColor: COLORS.white,
  },

  taskInfo: {
    flex: 1,
  },

  taskTitle: {
    color: COLORS.navy,
    fontWeight: '900',
    fontSize: 15,
  },

  taskSub: {
    color: COLORS.blue,
    fontWeight: '900',
    marginTop: 4,
    fontSize: 12,
  },

  taskPillRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: 7,
  },

  viewAllButton: {
    minHeight: 42,
    borderRadius: 14,
    backgroundColor: COLORS.softGreen,
    borderWidth: 1,
    borderColor: '#BCEBD1',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  viewAllText: {
    color: COLORS.green,
    fontWeight: '900',
    marginRight: 6,
  },

  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },

  statusLabel: {
    width: 100,
    color: COLORS.navy,
    fontWeight: '900',
  },

  statusValue: {
    color: COLORS.navy,
    fontWeight: '900',
    fontSize: 16,
    marginLeft: 12,
    minWidth: 46,
    textAlign: 'right',
  },

  actionRow: {
    flexDirection: 'row',
  },

  emptyBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 22,
  },

  emptyTitle: {
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: '900',
    marginTop: 8,
  },

  emptyText: {
    color: COLORS.muted,
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 4,
    lineHeight: 18,
  },
});