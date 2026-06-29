

import React, { useCallback, useMemo, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Linking,
  Platform,
  ScrollView,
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
  COLORS,
} from './MECommon';

const STORAGE_KEYS = {
  ASSIGNMENTS: 'MM_PDF_WORK_ASSIGNMENTS',
  LOCAL_STATUS: 'ME_ASSIGNED_TASK_LOCAL_STATUS',
  SUBMITTED_WORKS: 'ME_SUBMITTED_COMPLETED_WORKS',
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
  'AUTH_USER',
  'STAFF_AUTH',
  'EMPLOYEE_AUTH',
];

const SUBMIT_WORK_ROUTES = [
  'MESubmitCompletedWork',
  'MESubmitCompletedWorkScreen',
  'MESubmitWork',
  'MESubmitTaskWork',
  'MECompletedWorkSubmit',
];

const FILTERS = ['All', 'Open', 'Completed'];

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
  bg: COLORS.bg || '#F7FAFC',
  softBlue: COLORS.softBlue || '#EAF4FF',
  softGreen: COLORS.softGreen || '#EAF8F0',
  softRed: COLORS.softRed || '#FDECEC',
  softOrange: COLORS.softOrange || '#FFF4E5',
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
      value.fullName ||
      value.fileName ||
      value.title ||
      value.label ||
      value.employeeId ||
      value.id ||
      value.uri?.split?.('/')?.pop?.() ||
      fallback
    );
  }

  return String(value);
}

function cleanText(value, fallback = '') {
  const text = toText(value, fallback).trim();
  return text || fallback;
}

function normalizeText(value) {
  return cleanText(value).toLowerCase().replace(/\s+/g, ' ');
}

function normalizePhone(value) {
  return cleanText(value).replace(/\D/g, '');
}

function pad(value) {
  return String(value).padStart(2, '0');
}

function makeDateKey(dateValue = new Date()) {
  const date = dateValue instanceof Date ? dateValue : new Date(dateValue);

  if (Number.isNaN(date.getTime())) {
    const today = new Date();

    return `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(
      today.getDate()
    )}`;
  }

  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate()
  )}`;
}

function getTodayKey() {
  return makeDateKey(new Date());
}

function dateFromKey(value) {
  const text = String(value || '').trim();
  const match = text.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);

  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  const date = new Date(year, month - 1, day);
  return Number.isNaN(date.getTime()) ? null : date;
}

function safeDate(value) {
  if (!value) return null;

  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value;
  }

  const keyDate = dateFromKey(value);
  if (keyDate) return keyDate;

  const slashDate = String(value)
    .trim()
    .match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);

  if (slashDate) {
    const day = Number(slashDate[1]);
    const month = Number(slashDate[2]);
    const year = Number(slashDate[3]);
    const parsed = new Date(year, month - 1, day);

    return Number.isNaN(parsed.getTime()) ? null : parsed;
  }

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function normalizeDateKey(value) {
  const keyDate = dateFromKey(value);
  if (keyDate) return makeDateKey(keyDate);

  const parsed = safeDate(value);
  if (parsed) return makeDateKey(parsed);

  return getTodayKey();
}

function formatDateLabel(dateKey) {
  const date = safeDate(dateKey);

  if (!date) return toText(dateKey, '-');

  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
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

function formatMonthLabel(date) {
  return date.toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric',
  });
}

function formatFileSize(size) {
  const finalSize =
    typeof size === 'object' && size !== null
      ? Number(size.size || size.fileSize || 0)
      : Number(size || 0);

  if (!finalSize) return 'PDF';
  if (finalSize < 1024) return `${finalSize} B`;
  if (finalSize < 1024 * 1024) return `${Math.round(finalSize / 1024)} KB`;

  return `${(finalSize / (1024 * 1024)).toFixed(1)} MB`;
}

function buildCalendarDays(monthDate) {
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();

  const firstDay = new Date(year, month, 1);
  const totalDays = new Date(year, month + 1, 0).getDate();
  const emptyCount = firstDay.getDay();

  const days = [];

  for (let index = 0; index < emptyCount; index += 1) {
    days.push(null);
  }

  for (let day = 1; day <= totalDays; day += 1) {
    const date = new Date(year, month, day);

    days.push({
      day,
      date,
      key: makeDateKey(date),
    });
  }

  while (days.length % 7 !== 0) {
    days.push(null);
  }

  return days;
}

function unwrapPayload(value) {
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

  const raw = unwrapPayload(user) || {};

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
      raw.executiveName ||
      raw.fullName,
    ''
  );

  const email = cleanText(raw.email || raw.employeeEmail, '');
  const phone = cleanText(raw.phone || raw.mobile, '');

  return Boolean(id || name || email || phone);
}

function normalizeCurrentUser(user = {}) {
  const raw = unwrapPayload(user) || {};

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
      raw.executiveName ||
      raw.fullName,
    'Marketing Executive'
  );

  const email = cleanText(raw.email || raw.employeeEmail, '').toLowerCase();
  const phone = cleanText(raw.phone || raw.mobile, '');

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
    email,
    phone,
    mobile: cleanText(raw.mobile || phone, phone),
    role: cleanText(raw.role || raw.department || raw.designation, 'Marketing Executive'),
    department: cleanText(raw.department || raw.role || raw.designation, 'Marketing Executive'),
    designation: cleanText(raw.designation || raw.role || raw.department, 'Marketing Executive'),
    active: raw.active !== false,
    status: cleanText(raw.status, 'Active'),
  };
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

async function readManyStorageRows(keys, mode = 'all') {
  try {
    const allKeys = await AsyncStorage.getAllKeys();

    const dynamicKeys = allKeys.filter(key => {
      const value = String(key || '').toLowerCase();

      if (mode === 'assignments') {
        return (
          (
            value.includes('assign') ||
            value.includes('task') ||
            value.includes('pdf_work')
          ) &&
          !value.includes('submitted') &&
          !value.includes('submission') &&
          !value.includes('upload')
        );
      }

      if (mode === 'submissions') {
        return (
          value.includes('submitted') ||
          value.includes('submission') ||
          value.includes('upload')
        );
      }

      return (
        (value.includes('assign') ||
          value.includes('task') ||
          value.includes('work') ||
          value.includes('upload') ||
          value.includes('submitted') ||
          value.includes('submission')) &&
        (value.includes('pdf') ||
          value.includes('task') ||
          value.includes('work') ||
          value.includes('daily'))
      );
    });

    const finalKeys = Array.from(new Set([...keys, ...dynamicKeys]));
    const entries = await AsyncStorage.multiGet(finalKeys);
    const rows = [];

    entries.forEach(([key, raw]) => {
      if (!raw) return;

      try {
        const parsed = JSON.parse(raw);
        const array = extractArrayPayload(parsed);

        array.forEach((item, index) => {
          rows.push({
            ...item,
            sourceKey: item.sourceKey || key,
            sourceIndex: item.sourceIndex ?? index,
          });
        });
      } catch (error) {
        // Ignore invalid local rows.
      }
    });

    return rows;
  } catch (error) {
    return [];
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
      uriName,
    'assigned-work.pdf'
  );
}

function normalizeStatus(status) {
  const value = String(status || '').toLowerCase();

  if (
    value.includes('completed') ||
    value.includes('submitted') ||
    value.includes('uploaded') ||
    value.includes('done') ||
    value.includes('approved')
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

function getTaskKey(task = {}) {
  return [
    task.sourceKey || STORAGE_KEYS.ASSIGNMENTS,
    task.id || task.taskId || task.assignmentId || 'NO_ID',
    task.employeeId ||
      task.executiveId ||
      task.assignedToId ||
      task.employeeEmail ||
      task.employeeName ||
      'EMP',
    task.dateKey || 'DATE',
  ].join('|');
}

function normalizeTask(item = {}, index = 0, sourceKey = STORAGE_KEYS.ASSIGNMENTS) {
  const assignedAt =
    item.assignedAt ||
    item.createdAt ||
    item.date ||
    item.assignedDate ||
    item.workDate ||
    item.dueDate ||
    new Date().toISOString();

  const rawEmployeeId = cleanText(
    item.employeeId ||
      item.executiveId ||
      item.staffId ||
      item.assignedToId ||
      item.userId ||
      item.assignedEmployeeId,
    ''
  );

  const rawEmployeeName = cleanText(
    item.employeeName ||
      item.executiveName ||
      item.assignedToName ||
      item.assignedEmployeeName ||
      item.assignedTo ||
      item.name,
    ''
  );

  const rawEmployeeEmail = cleanText(
    item.email ||
      item.employeeEmail ||
      item.executiveEmail ||
      item.assignedEmail ||
      item.assignedEmployeeEmail,
    ''
  ).toLowerCase();

  const rawEmployeePhone = cleanText(
    item.phone ||
      item.mobile ||
      item.employeePhone ||
      item.executivePhone ||
      item.assignedPhone,
    ''
  );

  const title = cleanText(
    item.title ||
      item.taskTitle ||
      item.workTitle ||
      item.subject,
    'Assigned PDF Work'
  );

  const description = cleanText(
    item.description ||
      item.details ||
      item.instructions ||
      item.message ||
      item.remarks ||
      item.notes,
    'Open the assigned PDF and complete the given work.'
  );

  const dateKey = normalizeDateKey(
    item.dateKey ||
      item.workDate ||
      item.assignedDate ||
      item.dueDate ||
      item.date ||
      assignedAt
  );

  const id = cleanText(
    item.id || item.taskId || item.assignmentId || item.workId,
    `${sourceKey}-${index}-${dateKey}`
  );

  const pdfUri = getTaskPdfUri(item);
  const pdfName = getTaskPdfName(item);

  const normalized = {
    ...item,
    id,
    taskId: cleanText(item.taskId || item.id || id, id),
    assignmentId: cleanText(item.assignmentId || id, id),
    workId: cleanText(item.workId || item.taskId || id, id),

    employeeId: rawEmployeeId,
    executiveId: rawEmployeeId,
    staffId: cleanText(item.staffId || rawEmployeeId, rawEmployeeId),
    assignedEmployeeId: rawEmployeeId,
    assignedToId: cleanText(item.assignedToId || rawEmployeeId, rawEmployeeId),

    employeeName: rawEmployeeName,
    executiveName: rawEmployeeName,
    assignedEmployeeName: rawEmployeeName,
    assignedToName: rawEmployeeName,

    employeeEmail: rawEmployeeEmail,
    executiveEmail: rawEmployeeEmail,
    assignedEmail: rawEmployeeEmail,
    email: rawEmployeeEmail,

    employeePhone: rawEmployeePhone,
    executivePhone: rawEmployeePhone,
    phone: rawEmployeePhone,
    mobile: cleanText(item.mobile || rawEmployeePhone, rawEmployeePhone),

    title,
    taskTitle: title,
    description,
    instructions: description,

    priority: normalizePriority(item.priority),
    status: normalizeStatus(item.status || item.reviewStatus),

    pdf: pdfName,
    pdfName,
    pdfUri,
    fileName: pdfName,
    fileUri: pdfUri,

    size:
      item.size ||
      item.fileSize ||
      item.pdfSize ||
      item.pdf?.size ||
      item.pdf?.fileSize ||
      0,

    mimeType: cleanText(
      item.mimeType || item.type || item.pdf?.mimeType,
      'application/pdf'
    ),

    assignedBy: cleanText(
      item.assignedBy ||
        item.managerName ||
        item.createdBy,
      'Marketing Manager'
    ),

    dateKey,
    assignedAt,
    dueDate: item.dueDate || '',
    completedAt: item.completedAt || item.submittedAt || item.uploadedAt || '',
    sourceKey,
    sourceIndex: item.sourceIndex ?? index,

    hasExplicitAssignee: Boolean(
      item.employeeId ||
        item.executiveId ||
        item.staffId ||
        item.assignedToId ||
        item.assignedEmployeeId ||
        item.assignedTo ||
        item.employeeName ||
        item.executiveName ||
        item.assignedToName ||
        item.assignedEmployeeName ||
        item.email ||
        item.employeeEmail ||
        item.executiveEmail ||
        item.assignedEmail ||
        item.phone ||
        item.mobile ||
        item.employeePhone
    ),
  };

  normalized.taskKey = getTaskKey(normalized);
  return normalized;
}

function taskHasPdfOrWork(item = {}) {
  const pdfName = getTaskPdfName(item);
  const pdfUri = getTaskPdfUri(item);

  return Boolean(
    item.title ||
      item.taskTitle ||
      item.workTitle ||
      item.description ||
      item.details ||
      item.instructions ||
      pdfUri ||
      String(pdfName).toLowerCase().includes('.pdf')
  );
}

function normalizeSubmission(item = {}, index = 0, sourceKey = STORAGE_KEYS.SUBMITTED_WORKS) {
  const id = cleanText(
    item.id || item.submissionId || item.uploadId || item.taskId || item.workId,
    `${sourceKey}-${index}`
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

  const employeeEmail = cleanText(
    item.email ||
      item.employeeEmail ||
      item.executiveEmail ||
      item.assignedEmail ||
      item.uploadedByEmail,
    ''
  ).toLowerCase();

  const employeePhone = cleanText(
    item.phone ||
      item.mobile ||
      item.employeePhone ||
      item.executivePhone ||
      item.uploadedByPhone,
    ''
  );

  const taskId = cleanText(
    item.taskId || item.assignmentId || item.workId || item.taskKey || item.id,
    ''
  );

  return {
    ...item,
    id,
    taskId,
    taskKey: cleanText(item.taskKey || taskId, taskId),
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
    uploadedAt:
      item.uploadedAt ||
      item.submittedAt ||
      item.completedAt ||
      item.createdAt ||
      '',
    fileUri: item.fileUri || item.pdfUri || item.uri || '',
    pdfUri: item.pdfUri || item.fileUri || item.uri || '',
  };
}

function getCurrentUserKey(user = {}) {
  const finalUser = normalizeCurrentUser(user);

  return {
    userId: cleanText(
      finalUser.employeeId ||
        finalUser.executiveId ||
        finalUser.staffId ||
        finalUser.id ||
        finalUser.userId ||
        finalUser.loginId,
      ''
    ),
    userEmail: cleanText(finalUser.email, '').toLowerCase(),
    userName: cleanText(
      finalUser.name ||
        finalUser.employeeName ||
        finalUser.executiveName ||
        finalUser.fullName,
      ''
    ).toLowerCase(),
    userPhone: normalizePhone(finalUser.phone || finalUser.mobile),
  };
}

function matchCurrentUser(task, currentUser) {
  if (!hasUsefulUser(currentUser)) return true;
  if (!task.hasExplicitAssignee) return true;

  const { userId, userEmail, userName, userPhone } = getCurrentUserKey(currentUser);

  if (!userId && !userEmail && !userName && !userPhone) return true;

  const taskEmployeeId = cleanText(
    task.employeeId ||
      task.executiveId ||
      task.staffId ||
      task.assignedToId ||
      task.assignedEmployeeId,
    ''
  );

  const taskEmail = cleanText(
    task.email ||
      task.employeeEmail ||
      task.executiveEmail ||
      task.assignedEmail,
    ''
  ).toLowerCase();

  const taskPhone = normalizePhone(
    task.phone ||
      task.mobile ||
      task.employeePhone ||
      task.executivePhone
  );

  const taskName = cleanText(
    task.employeeName ||
      task.executiveName ||
      task.assignedToName ||
      task.assignedEmployeeName ||
      task.assignedTo,
    ''
  ).toLowerCase();

  if (userId && taskEmployeeId && userId === taskEmployeeId) return true;
  if (userEmail && taskEmail && userEmail === taskEmail) return true;
  if (userPhone && taskPhone && userPhone === taskPhone) return true;
  if (userName && taskName && userName === taskName) return true;

  return false;
}

function matchSubmissionCurrentUser(submission, currentUser) {
  if (!hasUsefulUser(currentUser)) return true;

  const { userId, userEmail, userName, userPhone } = getCurrentUserKey(currentUser);

  if (!userId && !userEmail && !userName && !userPhone) return true;

  const matchId =
    userId &&
    (
      submission.employeeId === userId ||
      submission.executiveId === userId ||
      submission.staffId === userId
    );

  const matchName =
    userName &&
    String(submission.employeeName || submission.executiveName || '')
      .toLowerCase() === userName;

  const matchEmail =
    userEmail &&
    String(submission.email || submission.employeeEmail || '')
      .toLowerCase() === userEmail;

  const matchPhone =
    userPhone &&
    normalizePhone(submission.phone || submission.employeePhone) === userPhone;

  return Boolean(matchId || matchName || matchEmail || matchPhone);
}

async function readCurrentUserFromStorage() {
  try {
    const entries = await AsyncStorage.multiGet(USER_KEYS);

    for (const [, raw] of entries) {
      if (!raw) continue;

      try {
        const parsed = JSON.parse(raw);
        const user = unwrapPayload(parsed);

        if (hasUsefulUser(user)) {
          return normalizeCurrentUser(user);
        }
      } catch (error) {
        // Ignore invalid user json.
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

function mergeUniqueTasks(rows) {
  const map = new Map();

  rows.filter(Boolean).forEach((item, index) => {
    const task = normalizeTask(
      item,
      item.sourceIndex ?? index,
      item.sourceKey || STORAGE_KEYS.ASSIGNMENTS
    );

    if (!taskHasPdfOrWork(task)) return;

    if (!map.has(task.taskKey)) {
      map.set(task.taskKey, task);
    } else {
      map.set(task.taskKey, {
        ...map.get(task.taskKey),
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

function isSameTaskSubmission(task, submission) {
  const taskIds = [
    task.taskKey,
    task.id,
    task.taskId,
    task.assignmentId,
    task.workId,
  ].filter(Boolean);

  const submissionIds = [
    submission.taskKey,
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

function applySubmissionStatus(task, submissions) {
  const match = submissions.find(item => isSameTaskSubmission(task, item));

  if (!match) return task;

  return {
    ...task,
    status: 'Completed',
    completedAt: match.submittedAt || match.uploadedAt || task.completedAt,
    submittedFileUri: match.fileUri || match.pdfUri || '',
  };
}

function statusColors(status) {
  const label = cleanText(status, 'Open');

  if (label === 'Completed') {
    return {
      bg: UI.softGreen,
      color: UI.green,
      icon: 'checkmark-circle',
    };
  }

  return {
    bg: UI.softOrange,
    color: UI.orange,
    icon: 'time',
  };
}

function priorityColors(priority) {
  const label = cleanText(priority, 'Medium');

  if (label === 'High') {
    return {
      bg: UI.softRed,
      color: UI.red,
      icon: 'alert-circle',
    };
  }

  if (label === 'Low') {
    return {
      bg: UI.softGreen,
      color: UI.green,
      icon: 'arrow-down-circle',
    };
  }

  return {
    bg: UI.softBlue,
    color: UI.blue,
    icon: 'flag',
  };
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

function findSubmitRoute(navigation) {
  const routeNames = getRouteNames(navigation);
  const matchedRoute = SUBMIT_WORK_ROUTES.find(routeName =>
    routeNames.includes(routeName)
  );

  return matchedRoute || 'MESubmitCompletedWork';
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

export default function MEAssignedTasksScreen({ navigation, route }) {
  const app = useApp();

  const [storageTasks, setStorageTasks] = useState([]);
  const [storageSubmissions, setStorageSubmissions] = useState([]);
  const [localStatusMap, setLocalStatusMap] = useState({});
  const [currentUser, setCurrentUser] = useState(null);

  const [selectedDateKey, setSelectedDateKey] = useState(getTodayKey());
  const [visibleMonth, setVisibleMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [showCalendar, setShowCalendar] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedTask, setSelectedTask] = useState(null);
  const [screenMode, setScreenMode] = useState('list');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const appCurrentUser = useMemo(() => {
    const routeUser = unwrapPayload(route?.params?.employee || route?.params?.user);

    if (hasUsefulUser(routeUser)) {
      return normalizeCurrentUser(routeUser);
    }

    const possibleUsers = [
      app?.currentUser,
      app?.auth?.user,
      app?.user,
      app?.employee,
      app?.profile,
      app?.authUser,
    ];

    for (const item of possibleUsers) {
      const user = unwrapPayload(item);

      if (hasUsefulUser(user)) {
        return normalizeCurrentUser(user);
      }
    }

    return null;
  }, [app, route?.params?.employee, route?.params?.user]);

  const loadData = useCallback(async () => {
    setLoading(true);
    setMessage('');

    try {
      const [
        taskRows,
        submissionRows,
        localStatuses,
        storedCurrentUser,
      ] = await Promise.all([
        readManyStorageRows(ASSIGNMENT_KEYS, 'assignments'),
        readManyStorageRows(SUBMISSION_KEYS, 'submissions'),
        readLocalStatusMap(),
        readCurrentUserFromStorage(),
      ]);

      setStorageTasks(taskRows);
      setStorageSubmissions(submissionRows);
      setLocalStatusMap(localStatuses);
      setCurrentUser(storedCurrentUser);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [loadData])
  );

  const finalTasks = useMemo(() => {
    const contextTasks = [
      ...(Array.isArray(app?.workAssignments) ? app.workAssignments : []),
      ...(Array.isArray(app?.assignedTasks) ? app.assignedTasks : []),
      ...(Array.isArray(app?.pdfAssignments) ? app.pdfAssignments : []),
    ].map((item, index) => ({
      ...item,
      sourceKey: item.sourceKey || 'APP_CONTEXT_ASSIGNMENTS',
      sourceIndex: item.sourceIndex ?? index,
    }));

    const contextSubmissions = [
      ...(Array.isArray(app?.submittedWorks) ? app.submittedWorks : []),
      ...(Array.isArray(app?.dailyUploads) ? app.dailyUploads : []),
    ].map((item, index) => ({
      ...item,
      sourceKey: item.sourceKey || 'APP_CONTEXT_SUBMISSIONS',
      sourceIndex: item.sourceIndex ?? index,
    }));

    const userForMatching = appCurrentUser || currentUser;

    const normalizedTasks = mergeUniqueTasks([
      ...contextTasks,
      ...storageTasks,
    ]).filter(task => matchCurrentUser(task, userForMatching));

    const normalizedSubmissions = [
      ...contextSubmissions,
      ...storageSubmissions,
    ]
      .filter(Boolean)
      .map((item, index) =>
        normalizeSubmission(
          item,
          item.sourceIndex ?? index,
          item.sourceKey || STORAGE_KEYS.SUBMITTED_WORKS
        )
      )
      .filter(submission => matchSubmissionCurrentUser(submission, userForMatching));

    return normalizedTasks
      .map(task => {
        const local =
          localStatusMap[task.taskKey] ||
          localStatusMap[task.taskId] ||
          localStatusMap[task.assignmentId] ||
          localStatusMap[task.id];

        const taskWithSubmission = applySubmissionStatus(task, normalizedSubmissions);

        if (!local) return taskWithSubmission;

        return {
          ...taskWithSubmission,
          status: normalizeStatus(local.status || taskWithSubmission.status),
          completedAt:
            local.completedAt ||
            taskWithSubmission.completedAt ||
            '',
        };
      })
      .sort((a, b) => {
        const first = safeDate(a.assignedAt)?.getTime() || 0;
        const second = safeDate(b.assignedAt)?.getTime() || 0;

        return second - first;
      });
  }, [
    app?.workAssignments,
    app?.assignedTasks,
    app?.pdfAssignments,
    app?.submittedWorks,
    app?.dailyUploads,
    appCurrentUser,
    currentUser,
    localStatusMap,
    storageSubmissions,
    storageTasks,
  ]);

  const selectedDateTasks = useMemo(() => {
    return finalTasks.filter(task => task.dateKey === selectedDateKey);
  }, [finalTasks, selectedDateKey]);

  const filteredTasks = useMemo(() => {
    return selectedDateTasks.filter(task => {
      if (activeFilter === 'All') return true;
      return task.status === activeFilter;
    });
  }, [activeFilter, selectedDateTasks]);

  React.useEffect(() => {
    setSelectedTask(current => {
      if (current) {
        const latest = filteredTasks.find(item => item.taskKey === current.taskKey);

        if (latest) return latest;
      }

      return filteredTasks[0] || null;
    });
  }, [filteredTasks]);

  const countByDate = useMemo(() => {
    return finalTasks.reduce((acc, task) => {
      if (!task.dateKey) return acc;

      acc[task.dateKey] = (acc[task.dateKey] || 0) + 1;
      return acc;
    }, {});
  }, [finalTasks]);

  const calendarDays = useMemo(
    () => buildCalendarDays(visibleMonth),
    [visibleMonth]
  );

  function getFilterCount(filter) {
    return selectedDateTasks.filter(task => {
      if (filter === 'All') return true;
      return task.status === filter;
    }).length;
  }

  function changeMonth(step) {
    setVisibleMonth(current => {
      const next = new Date(
        current.getFullYear(),
        current.getMonth() + step,
        1
      );

      setSelectedDateKey(makeDateKey(next));
      return next;
    });
  }

  function goToday() {
    const now = new Date();

    setSelectedDateKey(makeDateKey(now));
    setVisibleMonth(new Date(now.getFullYear(), now.getMonth(), 1));
  }

  function openTaskDetails(task) {
    setSelectedTask(task);
    setScreenMode('details');
    setMessage('');
  }

  function openSubmitCompletedWork(task) {
    if (!task) return;

    setSelectedTask(task);
    setMessage('');

    const routeName = findSubmitRoute(navigation);

    const params = {
      task,
      taskId: task.taskId,
      taskKey: task.taskKey,
      assignmentId: task.id,
      employeeId: task.employeeId,
      employeeName: task.employeeName,
      title: task.title,
      description: task.description,
      pdf: task.pdf,
      pdfUri: task.pdfUri,
      fileName: task.fileName,
      fileUri: task.fileUri,
      size: task.size,
      dateKey: task.dateKey,
      assignedAt: task.assignedAt,
      assignedBy: task.assignedBy,
      returnTo: 'MEAssignedTasks',
    };

    try {
      navigation.navigate(routeName, params);
    } catch (error) {
      setMessage(
        'Submit Work screen route missing. Add MESubmitCompletedWork route in App.js.'
      );
    }
  }

  async function openPdf(task) {
    setMessage('');

    const possibleUris = [
      task?.pdfUri,
      task?.uri,
      task?.fileUri,
      task?.downloadUrl,
      task?.fileUrl,
      task?.url,
      task?.path,
    ]
      .map(item => cleanText(item, ''))
      .filter(Boolean);

    if (possibleUris.length === 0) {
      setMessage('PDF path not available for this assigned work.');
      return;
    }

    try {
      let uri = possibleUris[0];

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
          const fallback = possibleUris.find(value => value !== uri);

          if (fallback) {
            uri = fallback;
          } else {
            setMessage('This PDF is not available on this device.');
            return;
          }
        }
      }

      const canShare = await Sharing.isAvailableAsync();

      if (canShare) {
        await Sharing.shareAsync(uri, {
          mimeType: 'application/pdf',
          dialogTitle: 'Open Assigned Work PDF',
          UTI: 'com.adobe.pdf',
        });
        return;
      }

      await openUrl(uri, setMessage);
    } catch (error) {
      setMessage('Unable to open this PDF. Please try again.');
    }
  }

  if (screenMode === 'details') {
    return (
      <ExecutiveScreen
        navigation={navigation}
        title="Assigned Work Details"
        subtitle="Open PDF and submit completed work."
        active="Tasks"
      >
        <TouchableOpacity
          activeOpacity={0.85}
          style={localStyles.backButton}
          onPress={() => {
            setScreenMode('list');
            setMessage('');
          }}
        >
          <Ionicons name="chevron-back" size={18} color={UI.navy} />
          <Text style={localStyles.backText}>Back to Tasks</Text>
        </TouchableOpacity>

        {!selectedTask ? (
          <Card>
            <EmptyState
              icon="document-text-outline"
              title="Task not found"
              text="Please select one assigned work from the tasks list."
            />
          </Card>
        ) : (
          <>
            <Card>
              <View style={localStyles.detailHeader}>
                <View style={localStyles.largePdfIcon}>
                  <Ionicons name="document-text" size={28} color={UI.red} />
                </View>

                <View style={localStyles.detailHeaderInfo}>
                  <Text style={localStyles.detailTitle} numberOfLines={2}>
                    {cleanText(selectedTask.title, 'Assigned PDF Work')}
                  </Text>

                  <Text style={localStyles.detailSub} numberOfLines={1}>
                    Assigned by {cleanText(selectedTask.assignedBy, 'Marketing Manager')}
                  </Text>

                  <View style={localStyles.pillRow}>
                    <SmallPill label={selectedTask.priority} type="priority" />
                    <SmallPill label={selectedTask.status} type="status" />
                  </View>
                </View>
              </View>
            </Card>

            {message ? (
              <View style={localStyles.messageBox}>
                <Ionicons
                  name="information-circle-outline"
                  size={17}
                  color={UI.green}
                />
                <Text style={localStyles.messageText}>{cleanText(message)}</Text>
              </View>
            ) : null}

            <Card>
              <Text style={localStyles.sectionTitle}>PDF Work</Text>

              <TouchableOpacity
                activeOpacity={0.88}
                style={localStyles.pdfPreviewCard}
                onPress={() => openPdf(selectedTask)}
              >
                <View style={localStyles.pdfPreviewIcon}>
                  <Ionicons name="document-text" size={42} color={UI.red} />
                  <Text style={localStyles.pdfPreviewLabel}>PDF</Text>
                </View>

                <View style={localStyles.pdfPreviewInfo}>
                  <Text style={localStyles.pdfName} numberOfLines={2}>
                    {cleanText(selectedTask.pdf, 'assigned-work.pdf')}
                  </Text>

                  <Text style={localStyles.pdfMeta} numberOfLines={1}>
                    {formatFileSize(selectedTask.size)} • Tap to open real PDF
                  </Text>
                </View>

                <Ionicons name="open-outline" size={20} color={UI.muted} />
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.88}
                style={localStyles.primaryButton}
                onPress={() => openPdf(selectedTask)}
              >
                <Ionicons name="open-outline" size={18} color={UI.white} />
                <Text style={localStyles.primaryButtonText}>
                  Open Assigned PDF
                </Text>
              </TouchableOpacity>
            </Card>

            <Card>
              <Text style={localStyles.sectionTitle}>Task Information</Text>

              <InfoLine
                icon="calendar-outline"
                label="Work Date"
                value={formatDateLabel(selectedTask.dateKey)}
              />

              <InfoLine
                icon="time-outline"
                label="Assigned"
                value={formatDateTime(selectedTask.assignedAt)}
              />

              <InfoLine
                icon="flag-outline"
                label="Priority"
                value={selectedTask.priority}
              />

              <InfoLine
                icon="checkmark-circle-outline"
                label="Status"
                value={selectedTask.status}
              />

              {selectedTask.dueDate ? (
                <InfoLine
                  icon="alarm-outline"
                  label="Due Date"
                  value={formatDateTime(selectedTask.dueDate)}
                />
              ) : null}

              {selectedTask.completedAt ? (
                <InfoLine
                  icon="checkmark-done-outline"
                  label="Completed"
                  value={formatDateTime(selectedTask.completedAt)}
                />
              ) : null}
            </Card>

            <Card>
              <Text style={localStyles.sectionTitle}>Instructions</Text>
              <Text style={localStyles.descriptionText}>
                {cleanText(
                  selectedTask.description,
                  'Open the assigned PDF and complete the given work.'
                )}
              </Text>
            </Card>

            <View style={localStyles.actionRow}>
              <TouchableOpacity
                activeOpacity={0.88}
                style={[localStyles.actionButton, localStyles.openButton]}
                onPress={() => openPdf(selectedTask)}
              >
                <Ionicons
                  name="document-text-outline"
                  size={18}
                  color={UI.blue}
                />
                <Text style={[localStyles.actionText, { color: UI.blue }]}>
                  Open PDF
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.88}
                style={[localStyles.actionButton, localStyles.completeButton]}
                onPress={() => openSubmitCompletedWork(selectedTask)}
              >
                <Ionicons
                  name="cloud-upload-outline"
                  size={18}
                  color={UI.green}
                />
                <Text style={[localStyles.actionText, { color: UI.green }]}>
                  Submit Work
                </Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </ExecutiveScreen>
    );
  }

  return (
    <ExecutiveScreen
      navigation={navigation}
      title="My Assigned Tasks"
      subtitle="Date-wise PDF tasks assigned by manager."
      active="Tasks"
    >
      <Card>
        <View style={localStyles.topRow}>
          <View style={localStyles.topTextWrap}>
            <Text style={localStyles.todayTitle}>
              {selectedDateKey === getTodayKey()
                ? "Today's Assigned Work"
                : `Work on ${formatDateLabel(selectedDateKey)}`}
            </Text>

            <Text style={localStyles.todaySub}>
              {selectedDateTasks.length} task(s) found
            </Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.88}
            style={localStyles.calendarButton}
            onPress={() => setShowCalendar(value => !value)}
          >
            <Ionicons
              name={showCalendar ? 'calendar' : 'calendar-outline'}
              size={18}
              color={UI.white}
            />
            <Text style={localStyles.calendarButtonText}>
              {showCalendar ? 'Hide' : 'Calendar'}
            </Text>
          </TouchableOpacity>
        </View>
      </Card>

      {showCalendar ? (
        <Card>
          <View style={localStyles.calendarHeader}>
            <TouchableOpacity
              activeOpacity={0.85}
              style={localStyles.monthButton}
              onPress={() => changeMonth(-1)}
            >
              <Ionicons name="chevron-back" size={18} color={UI.navy} />
            </TouchableOpacity>

            <View style={localStyles.monthCenter}>
              <Text style={localStyles.monthTitle}>
                {formatMonthLabel(visibleMonth)}
              </Text>

              <TouchableOpacity activeOpacity={0.85} onPress={goToday}>
                <Text style={localStyles.todayText}>Go to today</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              activeOpacity={0.85}
              style={localStyles.monthButton}
              onPress={() => changeMonth(1)}
            >
              <Ionicons name="chevron-forward" size={18} color={UI.navy} />
            </TouchableOpacity>
          </View>

          <View style={localStyles.weekRow}>
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <Text key={day} style={localStyles.weekText}>
                {day}
              </Text>
            ))}
          </View>

          <View style={localStyles.daysWrap}>
            {calendarDays.map((item, index) => {
              if (!item) {
                return (
                  <View key={`empty-${index}`} style={localStyles.dateCell} />
                );
              }

              const selected = selectedDateKey === item.key;
              const today = getTodayKey() === item.key;
              const count = countByDate[item.key] || 0;

              return (
                <TouchableOpacity
                  key={item.key}
                  activeOpacity={0.85}
                  style={[
                    localStyles.dateCell,
                    selected && localStyles.dateCellSelected,
                    today && !selected && localStyles.dateCellToday,
                  ]}
                  onPress={() => setSelectedDateKey(item.key)}
                >
                  <Text
                    style={[
                      localStyles.dateText,
                      selected && localStyles.dateTextSelected,
                    ]}
                  >
                    {item.day}
                  </Text>

                  {count > 0 ? (
                    <View
                      style={[
                        localStyles.dateCountDot,
                        selected && localStyles.dateCountDotSelected,
                      ]}
                    >
                      <Text
                        style={[
                          localStyles.dateCountText,
                          selected && localStyles.dateCountTextSelected,
                        ]}
                      >
                        {count > 9 ? '9+' : count}
                      </Text>
                    </View>
                  ) : null}
                </TouchableOpacity>
              );
            })}
          </View>
        </Card>
      ) : null}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={localStyles.filterScroll}
      >
        {FILTERS.map(filter => {
          const active = activeFilter === filter;

          return (
            <TouchableOpacity
              key={filter}
              activeOpacity={0.85}
              style={[
                localStyles.filterChip,
                active && localStyles.filterChipActive,
              ]}
              onPress={() => setActiveFilter(filter)}
            >
              <Text
                style={[
                  localStyles.filterText,
                  active && localStyles.filterTextActive,
                ]}
              >
                {filter} ({getFilterCount(filter)})
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {message ? (
        <View style={localStyles.messageBox}>
          <Ionicons
            name="information-circle-outline"
            size={17}
            color={UI.green}
          />
          <Text style={localStyles.messageText}>{cleanText(message)}</Text>
        </View>
      ) : null}

      <Card>
        <View style={localStyles.cardTitleRow}>
          <Text style={localStyles.sectionTitle}>
            Assigned Work - {formatDateLabel(selectedDateKey)}
          </Text>

          <TouchableOpacity
            activeOpacity={0.85}
            style={localStyles.refreshButton}
            onPress={loadData}
            disabled={loading}
          >
            <Ionicons
              name={loading ? 'hourglass-outline' : 'refresh-outline'}
              size={20}
              color={UI.green}
            />
          </TouchableOpacity>
        </View>

        {filteredTasks.length === 0 ? (
          <EmptyState
            icon="document-text-outline"
            title="No assigned work"
            text="Manager assigned PDF work will appear here date-wise. Use calendar to view past assigned work."
          />
        ) : (
          filteredTasks.map((task, index) => (
            <TouchableOpacity
              key={task.taskKey}
              activeOpacity={0.88}
              onPress={() => openTaskDetails(task)}
              style={[
                localStyles.taskCard,
                index === filteredTasks.length - 1 && localStyles.taskCardLast,
              ]}
            >
              <View style={localStyles.taskIcon}>
                <Ionicons name="document-text" size={18} color={UI.red} />
              </View>

              <View style={localStyles.taskInfo}>
                <Text style={localStyles.taskTitle} numberOfLines={1}>
                  {cleanText(task.title, 'Assigned PDF Work')}
                </Text>

                <Text style={localStyles.taskPdf} numberOfLines={1}>
                  {cleanText(task.pdf, 'assigned-work.pdf')} •{' '}
                  {formatFileSize(task.size)}
                </Text>

                <Text style={localStyles.taskDate} numberOfLines={1}>
                  Assigned: {formatDateTime(task.assignedAt)}
                </Text>

                <View style={localStyles.pillRow}>
                  <SmallPill label={task.priority} type="priority" />
                  <SmallPill label={task.status} type="status" />
                </View>
              </View>

              <TouchableOpacity
                activeOpacity={0.85}
                style={localStyles.openSmallButton}
                onPress={() => openTaskDetails(task)}
              >
                <Text style={localStyles.openSmallButtonText}>Open</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))
        )}
      </Card>
    </ExecutiveScreen>
  );
}

function SmallPill({ label, type }) {
  const safeLabel = cleanText(label, type === 'priority' ? 'Medium' : 'Open');
  const color =
    type === 'priority' ? priorityColors(safeLabel) : statusColors(safeLabel);

  return (
    <View style={[localStyles.smallPill, { backgroundColor: color.bg }]}>
      <Ionicons name={color.icon} size={12} color={color.color} />

      <Text style={[localStyles.smallPillText, { color: color.color }]}>
        {safeLabel}
      </Text>
    </View>
  );
}

function InfoLine({ icon, label, value }) {
  return (
    <View style={localStyles.infoLine}>
      <Ionicons name={icon} size={16} color={UI.muted} />

      <Text style={localStyles.infoLabel}>{cleanText(label)}</Text>

      <Text style={localStyles.infoValue} numberOfLines={2}>
        {cleanText(value, '-')}
      </Text>
    </View>
  );
}

function EmptyState({ icon, title, text }) {
  return (
    <View style={localStyles.emptyBox}>
      <Ionicons name={icon} size={30} color={UI.muted} />
      <Text style={localStyles.emptyTitle}>{cleanText(title)}</Text>
      <Text style={localStyles.emptyText}>{cleanText(text)}</Text>
    </View>
  );
}

const localStyles = StyleSheet.create({
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    minHeight: 38,
    borderRadius: 18,
    paddingHorizontal: 12,
    backgroundColor: UI.white,
    borderWidth: 1,
    borderColor: UI.line,
    marginBottom: 12,
  },

  backText: {
    color: UI.navy,
    fontWeight: '900',
    fontSize: 12,
    marginLeft: 4,
  },

  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  topTextWrap: {
    flex: 1,
    paddingRight: 10,
  },

  todayTitle: {
    color: UI.navy,
    fontSize: 15,
    fontWeight: '900',
  },

  todaySub: {
    color: UI.muted,
    fontSize: 12,
    fontWeight: '800',
    marginTop: 3,
  },

  calendarButton: {
    height: 40,
    borderRadius: 16,
    backgroundColor: UI.green,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  calendarButtonText: {
    color: UI.white,
    fontSize: 12,
    fontWeight: '900',
    marginLeft: 6,
  },

  calendarHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },

  monthButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: UI.line,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: UI.white,
  },

  monthCenter: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  monthTitle: {
    color: UI.navy,
    fontSize: 16,
    fontWeight: '900',
  },

  todayText: {
    color: UI.green,
    fontSize: 11,
    fontWeight: '900',
    marginTop: 3,
  },

  weekRow: {
    flexDirection: 'row',
    marginBottom: 6,
  },

  weekText: {
    width: `${100 / 7}%`,
    textAlign: 'center',
    color: UI.muted,
    fontSize: 11,
    fontWeight: '900',
  },

  daysWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  dateCell: {
    width: `${100 / 7}%`,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    marginVertical: 2,
  },

  dateCellSelected: {
    backgroundColor: UI.green,
  },

  dateCellToday: {
    borderWidth: 1,
    borderColor: UI.green,
    backgroundColor: UI.softGreen,
  },

  dateText: {
    color: UI.navy,
    fontSize: 13,
    fontWeight: '900',
  },

  dateTextSelected: {
    color: UI.white,
  },

  dateCountDot: {
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    paddingHorizontal: 4,
    backgroundColor: UI.green,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 3,
  },

  dateCountDotSelected: {
    backgroundColor: UI.white,
  },

  dateCountText: {
    color: UI.white,
    fontSize: 9,
    fontWeight: '900',
  },

  dateCountTextSelected: {
    color: UI.green,
  },

  filterScroll: {
    paddingBottom: 12,
  },

  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: '#F1F5F9',
    marginRight: 8,
    borderWidth: 1,
    borderColor: UI.line,
  },

  filterChipActive: {
    backgroundColor: UI.green,
    borderColor: UI.green,
  },

  filterText: {
    color: UI.navy,
    fontWeight: '900',
    fontSize: 12,
  },

  filterTextActive: {
    color: UI.white,
  },

  messageBox: {
    borderWidth: 1,
    borderColor: UI.line,
    borderRadius: 16,
    backgroundColor: UI.softGreen,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  messageText: {
    flex: 1,
    color: UI.navy,
    fontSize: 12,
    fontWeight: '800',
    marginLeft: 7,
    lineHeight: 17,
  },

  cardTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  refreshButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },

  sectionTitle: {
    color: UI.navy,
    fontSize: 15,
    fontWeight: '900',
  },

  taskCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: UI.line,
  },

  taskCardLast: {
    borderBottomWidth: 0,
  },

  taskIcon: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: UI.softRed,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  taskInfo: {
    flex: 1,
    paddingRight: 8,
  },

  taskTitle: {
    color: UI.navy,
    fontWeight: '900',
    fontSize: 15,
  },

  taskPdf: {
    color: UI.muted,
    fontWeight: '700',
    marginTop: 3,
    fontSize: 12,
  },

  taskDate: {
    color: UI.green,
    fontWeight: '800',
    marginTop: 3,
    fontSize: 11,
  },

  pillRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: 7,
  },

  smallPill: {
    minHeight: 24,
    borderRadius: 12,
    paddingHorizontal: 8,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 7,
    marginBottom: 4,
  },

  smallPillText: {
    fontSize: 10,
    fontWeight: '900',
    marginLeft: 4,
  },

  openSmallButton: {
    borderWidth: 1,
    borderColor: UI.blue,
    borderRadius: 10,
    paddingHorizontal: 13,
    paddingVertical: 8,
  },

  openSmallButtonText: {
    color: UI.blue,
    fontWeight: '900',
    fontSize: 12,
  },

  detailHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  largePdfIcon: {
    width: 58,
    height: 58,
    borderRadius: 20,
    backgroundColor: UI.softRed,
    alignItems: 'center',
    justifyContent: 'center',
  },

  detailHeaderInfo: {
    flex: 1,
    marginLeft: 12,
  },

  detailTitle: {
    color: UI.navy,
    fontSize: 16,
    fontWeight: '900',
    lineHeight: 21,
  },

  detailSub: {
    color: UI.muted,
    fontSize: 12,
    fontWeight: '800',
    marginTop: 3,
  },

  pdfPreviewCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: UI.line,
    borderRadius: 18,
    padding: 12,
    backgroundColor: UI.white,
    marginTop: 12,
  },

  pdfPreviewIcon: {
    width: 72,
    height: 86,
    borderRadius: 18,
    backgroundColor: UI.softRed,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  pdfPreviewLabel: {
    color: UI.red,
    fontSize: 12,
    fontWeight: '900',
    marginTop: 3,
  },

  pdfPreviewInfo: {
    flex: 1,
  },

  pdfName: {
    color: UI.navy,
    fontSize: 14,
    fontWeight: '900',
    lineHeight: 19,
  },

  pdfMeta: {
    color: UI.muted,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 4,
  },

  primaryButton: {
    height: 44,
    borderRadius: 16,
    backgroundColor: UI.green,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginTop: 14,
  },

  primaryButtonText: {
    color: UI.white,
    fontWeight: '900',
    fontSize: 13,
    marginLeft: 7,
  },

  infoLine: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 12,
  },

  infoLabel: {
    color: UI.muted,
    fontWeight: '700',
    marginLeft: 7,
    width: 92,
    fontSize: 12,
  },

  infoValue: {
    color: UI.navy,
    fontWeight: '900',
    flex: 1,
    fontSize: 12,
    lineHeight: 17,
  },

  descriptionText: {
    color: UI.muted,
    fontSize: 13,
    fontWeight: '700',
    lineHeight: 20,
    marginTop: 8,
  },

  actionRow: {
    flexDirection: 'row',
    marginBottom: 14,
  },

  actionButton: {
    flex: 1,
    minHeight: 42,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    flexDirection: 'row',
    backgroundColor: UI.white,
  },

  openButton: {
    borderColor: UI.blue,
    backgroundColor: UI.softBlue,
  },

  completeButton: {
    borderColor: UI.green,
    backgroundColor: UI.softGreen,
    marginRight: 0,
  },

  actionText: {
    fontSize: 12,
    fontWeight: '900',
    marginLeft: 5,
  },

  emptyBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 24,
  },

  emptyTitle: {
    color: UI.navy,
    fontSize: 14,
    fontWeight: '900',
    marginTop: 8,
  },

  emptyText: {
    color: UI.muted,
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 4,
    lineHeight: 18,
  },
});