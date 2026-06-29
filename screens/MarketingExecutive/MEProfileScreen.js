
import React, { useCallback, useMemo, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { useApp } from '../../context/AppContext';

import {
  ExecutiveScreen,
  Card,
  Avatar,
  Pill,
  ActionTile,
  ProgressBar,
  COLORS,
  styles,
} from './MECommon';

const USER_KEYS = [
  'ME_CURRENT_USER',
  'CURRENT_USER',
  'LOGGED_IN_EMPLOYEE',
  'AUTH_EMPLOYEE',
  'MM_LOGGED_EMPLOYEE',
  'STAFF_USER',
  'EMPLOYEE_PROFILE',
];

const LOGOUT_KEYS = [
  ...USER_KEYS,
  'AUTH_USER',
  'CURRENT_ROLE',
  'LOGIN_ROLE',
  'STAFF_AUTH',
  'EMPLOYEE_AUTH',
  'ME_AUTH_TOKEN',
];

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
  bg: COLORS.bg || '#F7FAFC',
  softBlue: COLORS.softBlue || '#EAF4FF',
  softGreen: COLORS.softGreen || '#EAF8F0',
  softRed: COLORS.softRed || '#FDECEC',
  softOrange: COLORS.softOrange || '#FFF4E5',
  softPurple: COLORS.softPurple || '#F3E8FF',
};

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
    parsed.items,
    parsed.data,
    parsed.records,
    parsed.rows,
    parsed.tasks,
    parsed.assignments,
    parsed.submissions,
    parsed.uploads,
    parsed.dailyUploads,
    parsed.leaves,
    parsed.leaveRequests,
    parsed.issues,
    parsed.issueRequests,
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
        // Ignore invalid local user data.
      }
    }

    return null;
  } catch (error) {
    return null;
  }
}

function safeDate(value) {
  const date = value ? new Date(value) : null;
  return date && !Number.isNaN(date.getTime()) ? date : null;
}

function getEmployeeId(employee = {}) {
  return cleanText(
    employee.employeeId ||
      employee.executiveId ||
      employee.staffId ||
      employee.id ||
      employee.userId ||
      employee.loginId,
    'MRK-0001'
  );
}

function getEmployeeName(employee = {}) {
  return cleanText(
    employee.name ||
      employee.employeeName ||
      employee.executiveName ||
      employee.fullName,
    'Marketing Executive'
  );
}

function getEmployeeEmail(employee = {}) {
  return cleanText(
    employee.email ||
      employee.employeeEmail,
    'executive@aurov.com'
  );
}

function getEmployeePhone(employee = {}) {
  return cleanText(
    employee.phone ||
      employee.mobile ||
      employee.contact,
    'Not available'
  );
}

function getEmployeeRole(employee = {}) {
  return cleanText(
    employee.role ||
      employee.designation ||
      employee.employeeRole ||
      employee.executiveRole,
    'Marketing Executive'
  );
}

function getEmployeeDepartment(employee = {}) {
  return cleanText(
    employee.department,
    'Marketing'
  );
}

function getStatus(employee = {}) {
  if (employee.active === false) return 'Inactive';
  return cleanText(employee.status, 'Active');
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

function normalizeTask(item = {}, index = 0) {
  const id = cleanText(
    item.id ||
      item.taskId ||
      item.assignmentId ||
      item.workId,
    `TASK-${index + 1}`
  );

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
    ''
  );

  return {
    ...item,
    id,
    taskId: cleanText(item.taskId || id, id),
    assignmentId: cleanText(item.assignmentId || id, id),
    workId: cleanText(item.workId || id, id),
    employeeId,
    executiveId: employeeId,
    employeeName,
    executiveName: employeeName,
    title: cleanText(
      item.title ||
        item.taskTitle ||
        item.workTitle,
      'Assigned PDF Work'
    ),
    status: normalizeStatus(item.status || item.reviewStatus),
    assignedAt:
      item.assignedAt ||
      item.createdAt ||
      item.date ||
      item.assignedDate ||
      new Date().toISOString(),
    dueDate: item.dueDate || '',
    completedAt:
      item.completedAt ||
      item.submittedAt ||
      item.uploadedAt ||
      '',
    score: Number(item.score || item.avgScore || item.rating || 0),
    sourceKey: item.sourceKey || 'TASK_SOURCE',
  };
}

function normalizeSubmission(item = {}, index = 0) {
  const id = cleanText(
    item.id ||
      item.submissionId ||
      item.uploadId ||
      item.taskId ||
      item.workId,
    `SUB-${index + 1}`
  );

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

  const taskId = cleanText(
    item.taskId ||
      item.assignmentId ||
      item.workId ||
      item.id,
    ''
  );

  return {
    ...item,
    id,
    taskId,
    assignmentId: item.assignmentId || taskId,
    workId: item.workId || taskId,
    employeeId,
    executiveId: employeeId,
    employeeName,
    executiveName: employeeName,
    status: normalizeStatus(item.status || item.reviewStatus),
    submittedAt:
      item.submittedAt ||
      item.uploadedAt ||
      item.completedAt ||
      item.createdAt ||
      '',
    score: Number(item.score || item.avgScore || item.rating || 0),
  };
}

function normalizeRequest(item = {}, index = 0, type = 'request') {
  const id = cleanText(
    item.id ||
      item.leaveId ||
      item.issueId ||
      item.requestId,
    `${type.toUpperCase()}-${index + 1}`
  );

  return {
    ...item,
    id,
    employeeId: cleanText(
      item.employeeId ||
        item.executiveId ||
        item.staffId ||
        item.reportedById,
      ''
    ),
    executiveId: cleanText(
      item.executiveId ||
        item.employeeId ||
        item.staffId ||
        item.reportedById,
      ''
    ),
    employeeName: cleanText(
      item.employeeName ||
        item.executiveName ||
        item.reportedBy ||
        item.name,
      ''
    ),
    executiveName: cleanText(
      item.executiveName ||
        item.employeeName ||
        item.reportedBy ||
        item.name,
      ''
    ),
    status: cleanText(item.status, 'Pending'),
  };
}

function matchesCurrentUser(record, employee) {
  if (!employee) return true;

  const userId = getEmployeeId(employee);
  const userEmail = getEmployeeEmail(employee).toLowerCase();
  const userName = getEmployeeName(employee).toLowerCase();

  const recordId = cleanText(
    record.employeeId ||
      record.executiveId ||
      record.staffId ||
      record.assignedEmployeeId ||
      record.assignedToId,
    ''
  );

  const recordEmail = cleanText(
    record.email ||
      record.employeeEmail ||
      record.assignedEmail,
    ''
  ).toLowerCase();

  const recordName = cleanText(
    record.employeeName ||
      record.executiveName ||
      record.assignedEmployeeName ||
      record.assignedToName ||
      record.assignedTo ||
      record.reportedBy,
    ''
  ).toLowerCase();

  if (userId && recordId && userId === recordId) return true;
  if (userEmail && recordEmail && userEmail === recordEmail) return true;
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
    submission.id,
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
    // Ignore navigation state issue.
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

export default function MEProfileScreen({ navigation, route }) {
  const app = useApp();

  const [storageUser, setStorageUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [issues, setIssues] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const appUser = useMemo(() => {
    return (
      route?.params?.employee ||
      app?.currentUser ||
      app?.user ||
      app?.employee ||
      app?.profile ||
      app?.profiles?.employee ||
      app?.authUser ||
      null
    );
  }, [app, route?.params?.employee]);

  const employee = appUser || storageUser || {};

  const loadProfileData = useCallback(async () => {
    setLoading(true);
    setMessage('');

    try {
      const [
        storedUser,
        taskRows,
        submissionRows,
        leaveRows,
        issueRows,
      ] = await Promise.all([
        readCurrentUserFromStorage(),
        readManyRows(ASSIGNMENT_KEYS),
        readManyRows(SUBMISSION_KEYS),
        readManyRows(LEAVE_KEYS),
        readManyRows(ISSUE_KEYS),
      ]);

      const userForMatch = appUser || storedUser || {};

      setStorageUser(storedUser);

      setTasks(
        taskRows
          .map(normalizeTask)
          .filter(item => matchesCurrentUser(item, userForMatch))
      );

      setSubmissions(
        submissionRows
          .map(normalizeSubmission)
          .filter(item => matchesCurrentUser(item, userForMatch))
      );

      setLeaves(
        leaveRows
          .map((item, index) => normalizeRequest(item, index, 'leave'))
          .filter(item => matchesCurrentUser(item, userForMatch))
      );

      setIssues(
        issueRows
          .map((item, index) => normalizeRequest(item, index, 'issue'))
          .filter(item => matchesCurrentUser(item, userForMatch))
      );
    } finally {
      setLoading(false);
    }
  }, [appUser]);

  useFocusEffect(
    useCallback(() => {
      loadProfileData();
    }, [loadProfileData])
  );

  const profileStats = useMemo(() => {
    const contextTasks = [
      ...(Array.isArray(app?.workAssignments) ? app.workAssignments : []),
      ...(Array.isArray(app?.assignedTasks) ? app.assignedTasks : []),
      ...(Array.isArray(app?.pdfAssignments) ? app.pdfAssignments : []),
    ];

    const contextSubmissions = [
      ...(Array.isArray(app?.submittedWorks) ? app.submittedWorks : []),
      ...(Array.isArray(app?.dailyUploads) ? app.dailyUploads : []),
    ];

    const contextLeaves = [
      ...(Array.isArray(app?.leaveRequests) ? app.leaveRequests : []),
      ...(Array.isArray(app?.leaves) ? app.leaves : []),
      ...(Array.isArray(app?.executiveLeaves) ? app.executiveLeaves : []),
    ];

    const contextIssues = [
      ...(Array.isArray(app?.issueRequests) ? app.issueRequests : []),
      ...(Array.isArray(app?.issues) ? app.issues : []),
      ...(Array.isArray(app?.executiveIssues) ? app.executiveIssues : []),
    ];

    const allTasks = [
      ...contextTasks.map(normalizeTask),
      ...tasks,
    ].filter(item => matchesCurrentUser(item, employee));

    const allSubmissions = [
      ...contextSubmissions.map(normalizeSubmission),
      ...submissions,
    ].filter(item => matchesCurrentUser(item, employee));

    const allLeaves = [
      ...contextLeaves.map((item, index) => normalizeRequest(item, index, 'leave')),
      ...leaves,
    ].filter(item => matchesCurrentUser(item, employee));

    const allIssues = [
      ...contextIssues.map((item, index) => normalizeRequest(item, index, 'issue')),
      ...issues,
    ].filter(item => matchesCurrentUser(item, employee));

    const completedFromSubmissions = allTasks.filter(task =>
      allSubmissions.some(submission => isSameTaskSubmission(task, submission))
    );

    const completedTasks = allTasks.filter(task => task.status === 'Completed');

    const completedCount = Math.max(
      completedTasks.length,
      completedFromSubmissions.length,
      allSubmissions.length
    );

    const scoreRows = [...allTasks, ...allSubmissions].filter(item => Number(item.score) > 0);

    const avgScore =
      scoreRows.length === 0
        ? completedCount > 0
          ? 4.5
          : 0
        : (
            scoreRows.reduce((sum, item) => sum + Number(item.score || 0), 0) /
            scoreRows.length
          ).toFixed(1);

    const onTimeTasks = allTasks.filter(task => {
      const dueDate = safeDate(task.dueDate);
      const completedAt = safeDate(task.completedAt);

      if (!dueDate || !completedAt) return false;

      return completedAt.getTime() <= dueDate.getTime();
    });

    const onTimeRate =
      completedCount === 0
        ? 0
        : allTasks.some(task => task.dueDate)
          ? Math.round((onTimeTasks.length / Math.max(completedCount, 1)) * 100)
          : Math.min(100, Math.round((completedCount / Math.max(allTasks.length, 1)) * 100));

    return {
      totalTasks: allTasks.length,
      completedTasks: completedCount,
      openTasks: Math.max(allTasks.length - completedCount, 0),
      avgScore,
      onTimeRate,
      leavesCount: allLeaves.length,
      issuesCount: allIssues.length,
      progress:
        allTasks.length === 0
          ? 0
          : Math.round((completedCount / allTasks.length) * 100),
    };
  }, [
    app?.assignedTasks,
    app?.dailyUploads,
    app?.executiveIssues,
    app?.executiveLeaves,
    app?.issueRequests,
    app?.issues,
    app?.leaveRequests,
    app?.leaves,
    app?.pdfAssignments,
    app?.submittedWorks,
    app?.workAssignments,
    employee,
    issues,
    leaves,
    submissions,
    tasks,
  ]);

  function goTo(routeCandidates, params = {}) {
    const opened = safeNavigate(navigation, routeCandidates, {
      employee,
      ...params,
    });

    if (!opened) {
      setMessage('Route is missing in App.js. Please add this screen to Stack Navigator.');
    }
  }

  async function handleLogout() {
    try {
      await AsyncStorage.multiRemove(LOGOUT_KEYS);

      if (app?.logout) {
        await app.logout();
      }

      if (navigation?.reset) {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
        return;
      }

      navigation?.navigate?.('Login');
    } catch (error) {
      setMessage('Logout failed. Please try again.');
    }
  }

  const employeeName = getEmployeeName(employee);
  const employeeId = getEmployeeId(employee);
  const employeeRole = getEmployeeRole(employee);
  const employeeStatus = getStatus(employee);

  return (
    <ExecutiveScreen
      navigation={navigation}
      title="Executive Profile"
      subtitle="View profile, work stats and quick links."
      active="Profile"
    >
      {message ? (
        <View style={localStyles.messageBox}>
          <Ionicons name="information-circle-outline" size={18} color={UI.green} />
          <Text style={localStyles.messageText}>{message}</Text>
        </View>
      ) : null}

      <Card>
        <View style={localStyles.profileRow}>
          <Avatar label={employeeName} size={68} />

          <View style={localStyles.profileInfo}>
            <Text style={localStyles.employeeName} numberOfLines={1}>
              {employeeName}
            </Text>

            <Text style={localStyles.employeeRole} numberOfLines={1}>
              {employeeRole}
            </Text>

            <Text style={localStyles.employeeId} numberOfLines={1}>
              {employeeId}
            </Text>
          </View>

          <Pill
            label={employeeStatus}
            type={employeeStatus.toLowerCase() === 'active' ? 'green' : 'orange'}
          />
        </View>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Basic Information</Text>

        <ProfileRow icon="id-card-outline" label="Employee ID" value={employeeId} />
        <ProfileRow icon="mail-outline" label="Email" value={getEmployeeEmail(employee)} />
        <ProfileRow icon="call-outline" label="Phone" value={getEmployeePhone(employee)} />
        <ProfileRow icon="briefcase-outline" label="Role" value={employeeRole} />
        <ProfileRow icon="business-outline" label="Department" value={getEmployeeDepartment(employee)} />
      </Card>

      <Card>
        <View style={localStyles.cardTitleRow}>
          <Text style={styles.sectionTitle}>Work Stats</Text>

          <TouchableOpacity
            activeOpacity={0.85}
            style={localStyles.refreshBtn}
            onPress={loadProfileData}
            disabled={loading}
          >
            <Ionicons
              name={loading ? 'hourglass-outline' : 'refresh-outline'}
              size={18}
              color={UI.green}
            />
          </TouchableOpacity>
        </View>

        <View style={localStyles.statRow}>
          <StatMini label="Tasks Completed" value={profileStats.completedTasks} />
          <StatMini label="Avg Score" value={profileStats.avgScore} />
          <StatMini label="On-Time Rate" value={`${profileStats.onTimeRate}%`} />
        </View>

        <View style={localStyles.progressBox}>
          <View style={localStyles.progressHeader}>
            <Text style={localStyles.progressTitle}>Overall Progress</Text>
            <Text style={localStyles.progressValue}>{profileStats.progress}%</Text>
          </View>

          <ProgressBar value={profileStats.progress} color={UI.green} />

          <Text style={localStyles.progressSub}>
            {profileStats.completedTasks}/{profileStats.totalTasks} assigned tasks completed
          </Text>
        </View>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Request Summary</Text>

        <View style={localStyles.requestRow}>
          <RequestBox
            icon="calendar-outline"
            label="Leave Requests"
            value={profileStats.leavesCount}
            color={UI.purple}
            bg={UI.softPurple}
            onPress={() => goTo(['MELeaveStatus', 'MELeaveStatusScreen'])}
          />

          <RequestBox
            icon="alert-circle-outline"
            label="My Issues"
            value={profileStats.issuesCount}
            color={UI.orange}
            bg={UI.softOrange}
            onPress={() => goTo(['MEIssueStatus', 'MEIssueStatusScreen'])}
          />
        </View>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Quick Links</Text>

        <View style={localStyles.actionRow}>
          <ActionTile
            icon="document-text-outline"
            label="My Tasks"
            bg={UI.softBlue}
            color={UI.blue}
            onPress={() => goTo(['MEAssignedTasks', 'MEAssignedTasksScreen'])}
          />

          <ActionTile
            icon="cloud-upload-outline"
            label="My Submissions"
            bg={UI.softGreen}
            color={UI.green}
            onPress={() => goTo(['MESubmissionHistory', 'MESubmissionHistoryScreen'])}
          />
        </View>

        <View style={localStyles.actionRow}>
          <ActionTile
            icon="calendar-outline"
            label="Leave History"
            bg={UI.softPurple}
            color={UI.purple}
            onPress={() => goTo(['MELeaveStatus', 'MELeaveStatusScreen'])}
          />

          <ActionTile
            icon="alert-circle-outline"
            label="My Issues"
            bg={UI.softOrange}
            color={UI.orange}
            onPress={() => goTo(['MEIssueStatus', 'MEIssueStatusScreen'])}
          />
        </View>
      </Card>

      <TouchableOpacity
        activeOpacity={0.85}
        style={[styles.primaryButton, localStyles.logoutButton]}
        onPress={handleLogout}
      >
        <Ionicons name="log-out-outline" size={20} color={UI.white} />
        <Text style={styles.primaryButtonText}>Logout</Text>
      </TouchableOpacity>
    </ExecutiveScreen>
  );
}

function ProfileRow({
  icon,
  label,
  value,
}) {
  return (
    <View style={localStyles.profileInfoRow}>
      <View style={[styles.smallIcon, { backgroundColor: UI.softBlue }]}>
        <Ionicons name={icon} size={18} color={UI.blue} />
      </View>

      <Text style={localStyles.profileLabel}>{label}</Text>

      <Text style={localStyles.profileValue} numberOfLines={2}>
        {value}
      </Text>
    </View>
  );
}

function StatMini({
  label,
  value,
}) {
  return (
    <View style={localStyles.statMini}>
      <Text style={localStyles.statLabel} numberOfLines={2}>
        {label}
      </Text>

      <Text style={localStyles.statValue}>
        {value}
      </Text>
    </View>
  );
}

function RequestBox({
  icon,
  label,
  value,
  color,
  bg,
  onPress,
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      style={localStyles.requestBox}
      onPress={onPress}
    >
      <View style={[localStyles.requestIcon, { backgroundColor: bg }]}>
        <Ionicons name={icon} size={22} color={color} />
      </View>

      <Text style={localStyles.requestValue}>{value}</Text>
      <Text style={localStyles.requestLabel}>{label}</Text>
    </TouchableOpacity>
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

  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  profileInfo: {
    flex: 1,
  },

  employeeName: {
    color: UI.navy,
    fontSize: 19,
    fontWeight: '900',
  },

  employeeRole: {
    color: UI.muted,
    fontWeight: '700',
    marginTop: 4,
  },

  employeeId: {
    color: UI.green,
    fontWeight: '900',
    marginTop: 4,
  },

  profileInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: UI.line,
  },

  profileLabel: {
    flex: 1,
    color: UI.muted,
    fontWeight: '800',
    fontSize: 12,
  },

  profileValue: {
    color: UI.navy,
    fontWeight: '900',
    flex: 1.4,
    textAlign: 'right',
    fontSize: 12,
    lineHeight: 17,
  },

  cardTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  refreshBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: UI.softGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },

  statRow: {
    flexDirection: 'row',
  },

  statMini: {
    flex: 1,
    borderWidth: 1,
    borderColor: UI.line,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    marginHorizontal: 4,
    backgroundColor: UI.white,
  },

  statLabel: {
    color: UI.muted,
    fontWeight: '800',
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 15,
  },

  statValue: {
    color: UI.navy,
    fontWeight: '900',
    fontSize: 22,
    marginTop: 5,
  },

  progressBox: {
    borderWidth: 1,
    borderColor: UI.line,
    borderRadius: 16,
    padding: 12,
    marginTop: 14,
    backgroundColor: '#F8FAFC',
  },

  progressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 9,
  },

  progressTitle: {
    flex: 1,
    color: UI.navy,
    fontWeight: '900',
    fontSize: 13,
  },

  progressValue: {
    color: UI.green,
    fontWeight: '900',
    fontSize: 13,
  },

  progressSub: {
    color: UI.muted,
    fontWeight: '700',
    fontSize: 11,
    marginTop: 8,
  },

  requestRow: {
    flexDirection: 'row',
  },

  requestBox: {
    flex: 1,
    minHeight: 108,
    borderWidth: 1,
    borderColor: UI.line,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 4,
    backgroundColor: UI.white,
  },

  requestIcon: {
    width: 44,
    height: 44,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 7,
  },

  requestValue: {
    color: UI.navy,
    fontSize: 20,
    fontWeight: '900',
  },

  requestLabel: {
    color: UI.muted,
    fontSize: 11,
    fontWeight: '800',
    marginTop: 3,
    textAlign: 'center',
  },

  actionRow: {
    flexDirection: 'row',
  },

  logoutButton: {
    backgroundColor: UI.red,
    marginBottom: 18,
  },
});