


import React, { useCallback, useMemo, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Linking,
  Platform,
  ScrollView,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';

import { useApp } from '../../context/AppContext';

import {
  ExecutiveScreen,
  Card,
  COLORS,
} from './MECommon';

const STORAGE_KEYS = {
  MANAGER_DAILY_UPLOADS: 'MM_DAILY_EMPLOYEE_PDF_UPLOADS',
  EXECUTIVE_SUBMISSIONS: 'ME_SUBMITTED_COMPLETED_WORKS',
  ASSIGNMENTS: 'MM_PDF_WORK_ASSIGNMENTS',
  LOCAL_STATUS: 'ME_ASSIGNED_TASK_LOCAL_STATUS',

  MANAGER_NOTIFICATIONS: 'MM_MANAGER_NOTIFICATIONS',
  EXECUTIVE_NOTIFICATIONS: 'MM_EXECUTIVE_NOTIFICATIONS',
  ADMIN_NOTIFICATIONS: 'ADMIN_NOTIFICATIONS',

  MANAGER_ISSUES: 'MM_EXECUTIVE_ISSUES',
  ADMIN_ISSUES: 'ADMIN_EXECUTIVE_ISSUES',
  EXECUTIVE_ISSUES: 'ME_EXECUTIVE_ISSUES',

  MANAGER_LEAVES: 'MM_EXECUTIVE_LEAVE_REQUESTS',
  ADMIN_LEAVES: 'ADMIN_EXECUTIVE_LEAVE_REQUESTS',
  EXECUTIVE_LEAVES: 'ME_EXECUTIVE_LEAVE_REQUESTS',
};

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

const ISSUE_CATEGORIES = ['Work Issue', 'PDF Issue', 'Client Issue', 'Technical'];
const ISSUE_PRIORITIES = ['Low', 'Medium', 'High'];
const LEAVE_TYPES = ['Casual Leave', 'Sick Leave', 'Emergency', 'Half Day'];
const SEND_TO_OPTIONS = ['Manager', 'Admin'];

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
  bg: COLORS.bg || '#F6F9FC',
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
    return `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
  }

  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function getTodayKey() {
  return makeDateKey(new Date());
}

function dateFromKey(value) {
  const text = String(value || '').trim();
  const match = text.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);

  if (!match) return null;

  const date = new Date(
    Number(match[1]),
    Number(match[2]) - 1,
    Number(match[3])
  );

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
    const parsed = new Date(
      Number(slashDate[3]),
      Number(slashDate[2]) - 1,
      Number(slashDate[1])
    );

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

function formatDateLabel(value) {
  const date = safeDate(value);
  if (!date) return cleanText(value, '-');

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
  const value =
    typeof size === 'object' && size !== null
      ? Number(size.size || size.fileSize || 0)
      : Number(size || 0);

  if (!value) return 'PDF';
  if (value < 1024) return `${value} B`;
  if (value < 1024 * 1024) return `${Math.round(value / 1024)} KB`;

  return `${(value / (1024 * 1024)).toFixed(1)} MB`;
}

function calculateLeaveDays(fromDate, toDate) {
  const start = safeDate(fromDate);
  const end = safeDate(toDate);

  if (!start || !end) return 0;

  const startTime = new Date(
    start.getFullYear(),
    start.getMonth(),
    start.getDate()
  ).getTime();

  const endTime = new Date(
    end.getFullYear(),
    end.getMonth(),
    end.getDate()
  ).getTime();

  if (endTime < startTime) return 0;

  return Math.floor((endTime - startTime) / 86400000) + 1;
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

function sanitizeFileName(name) {
  return String(name || 'completed-work.pdf')
    .replace(/[^\w.\-]+/g, '_')
    .replace(/_+/g, '_');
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
    employeeEmail: email,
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
    parsed.uploads,
    parsed.dailyUploads,
    parsed.submissions,
    parsed.pdfs,
    parsed.files,
    parsed.items,
    parsed.data,
    parsed.records,
    parsed.rows,
    parsed.documents,
    parsed.issues,
    parsed.issueRequests,
    parsed.leaves,
    parsed.leaveRequests,
    parsed.requests,
    parsed.assignments,
    parsed.tasks,
    parsed.work,
  ].filter(Array.isArray);

  if (possibleArrays.length === 0) return [];

  return possibleArrays.sort((a, b) => b.length - a.length)[0];
}

async function readJsonArray(key) {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    const array = extractArrayPayload(parsed);

    return Array.isArray(array) ? array : [];
  } catch (error) {
    return [];
  }
}

async function writeJsonArray(key, array) {
  try {
    await AsyncStorage.setItem(
      key,
      JSON.stringify(Array.isArray(array) ? array : [])
    );
  } catch (error) {
    // Keep screen stable if local storage write fails.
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

async function writeJsonObject(key, value) {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value || {}));
  } catch (error) {
    // Silent fail.
  }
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
        // Ignore invalid json.
      }
    }

    return null;
  } catch (error) {
    return null;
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

async function copyPdfToPermanentStorage(uri, fileName) {
  try {
    if (Platform.OS === 'web') return uri;
    if (!FileSystem.documentDirectory) return uri;
    if (!uri || /^https?:\/\//i.test(uri)) return uri;

    const folder = `${FileSystem.documentDirectory}completed_work_pdfs/`;
    const folderInfo = await FileSystem.getInfoAsync(folder);

    if (!folderInfo.exists) {
      await FileSystem.makeDirectoryAsync(folder, { intermediates: true });
    }

    const finalName = `${Date.now()}_${sanitizeFileName(fileName)}`;
    const destination = `${folder}${finalName}`;

    await FileSystem.copyAsync({
      from: uri,
      to: destination,
    });

    return destination;
  } catch (error) {
    return uri;
  }
}

async function addNotification(key, notification) {
  const rows = await readJsonArray(key);
  await writeJsonArray(key, [notification, ...rows]);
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
      item.pdf ||
      item.pdfName ||
      item.fileName ||
      item.documentName ||
      item.name ||
      item.assignedFileName ||
      uriName,
    'assigned-work.pdf'
  );
}

function getUploadUri(item = {}) {
  const pdf = item.pdf && typeof item.pdf === 'object' ? item.pdf : {};
  const file = item.file && typeof item.file === 'object' ? item.file : {};
  const document = item.document && typeof item.document === 'object' ? item.document : {};

  return cleanText(
    item.uri ||
      item.fileUri ||
      item.pdfUri ||
      item.localUri ||
      item.documentUri ||
      item.storedUri ||
      item.downloadUrl ||
      item.fileUrl ||
      item.url ||
      item.path ||
      pdf.uri ||
      pdf.fileUri ||
      pdf.pdfUri ||
      pdf.url ||
      file.uri ||
      file.fileUri ||
      file.pdfUri ||
      file.url ||
      document.uri ||
      document.fileUri ||
      document.pdfUri ||
      document.url,
    ''
  );
}

function getUploadFileName(item = {}) {
  const uri = getUploadUri(item);
  const uriName = uri ? String(uri).split('/').pop() : '';

  return cleanText(
    item.fileName ||
      item.submittedFile ||
      item.name ||
      item.pdfName ||
      item.documentName ||
      item.title ||
      item.pdf?.fileName ||
      item.file?.fileName ||
      item.document?.fileName ||
      uriName,
    'completed-work.pdf'
  );
}

function normalizePriority(priority) {
  const value = String(priority || '').toLowerCase();

  if (value.includes('high') || value.includes('urgent')) return 'High';
  if (value.includes('low')) return 'Low';

  return 'Medium';
}

function normalizeTaskStatus(status) {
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
  const routeTask = item && typeof item === 'object' ? item : {};

  const assignedAt =
    routeTask.assignedAt ||
    routeTask.createdAt ||
    routeTask.date ||
    routeTask.assignedDate ||
    routeTask.workDate ||
    routeTask.dueDate ||
    new Date().toISOString();

  const dateKey = normalizeDateKey(
    routeTask.dateKey ||
      routeTask.workDate ||
      routeTask.assignedDate ||
      routeTask.dueDate ||
      routeTask.date ||
      assignedAt
  );

  const employeeId = cleanText(
    routeTask.employeeId ||
      routeTask.executiveId ||
      routeTask.staffId ||
      routeTask.assignedToId ||
      routeTask.userId ||
      routeTask.assignedEmployeeId,
    ''
  );

  const employeeName = cleanText(
    routeTask.employeeName ||
      routeTask.executiveName ||
      routeTask.assignedToName ||
      routeTask.assignedEmployeeName ||
      routeTask.assignedTo ||
      routeTask.name,
    ''
  );

  const employeeEmail = cleanText(
    routeTask.email ||
      routeTask.employeeEmail ||
      routeTask.executiveEmail ||
      routeTask.assignedEmail,
    ''
  ).toLowerCase();

  const employeePhone = cleanText(
    routeTask.phone ||
      routeTask.mobile ||
      routeTask.employeePhone ||
      routeTask.executivePhone,
    ''
  );

  const id = cleanText(
    routeTask.id ||
      routeTask.taskId ||
      routeTask.assignmentId ||
      routeTask.workId,
    `TASK-${index + 1}`
  );

  const taskKey = cleanText(
    routeTask.taskKey,
    `${id}|${employeeId || employeeEmail || employeeName}|${dateKey}`
  );

  return {
    ...routeTask,
    id,
    taskId: cleanText(routeTask.taskId || routeTask.id || id, id),
    assignmentId: cleanText(routeTask.assignmentId || routeTask.taskId || routeTask.id || id, id),
    workId: cleanText(routeTask.workId || routeTask.assignmentId || routeTask.taskId || id, id),
    taskKey,

    employeeId,
    executiveId: employeeId,
    staffId: cleanText(routeTask.staffId || employeeId, employeeId),
    assignedEmployeeId: employeeId,

    employeeName,
    executiveName: employeeName,
    assignedEmployeeName: employeeName,

    employeeEmail,
    executiveEmail: employeeEmail,
    email: employeeEmail,

    employeePhone,
    executivePhone: employeePhone,
    phone: employeePhone,
    mobile: cleanText(routeTask.mobile || employeePhone, employeePhone),

    title: cleanText(
      routeTask.title ||
        routeTask.taskTitle ||
        routeTask.workTitle ||
        routeTask.subject,
      'Assigned PDF Work'
    ),

    description: cleanText(
      routeTask.description ||
        routeTask.details ||
        routeTask.instructions ||
        routeTask.message ||
        routeTask.remarks,
      'Open the assigned PDF and complete the given work.'
    ),

    priority: normalizePriority(routeTask.priority),
    status: normalizeTaskStatus(routeTask.status || routeTask.reviewStatus),

    pdf: getTaskPdfName(routeTask),
    pdfName: getTaskPdfName(routeTask),
    pdfUri: getTaskPdfUri(routeTask),
    fileName: getTaskPdfName(routeTask),
    fileUri: getTaskPdfUri(routeTask),

    size:
      routeTask.size ||
      routeTask.fileSize ||
      routeTask.pdf?.size ||
      routeTask.pdf?.fileSize ||
      0,

    mimeType: cleanText(
      routeTask.mimeType || routeTask.type || routeTask.pdf?.mimeType,
      'application/pdf'
    ),

    assignedBy: cleanText(
      routeTask.assignedBy ||
        routeTask.managerName ||
        routeTask.createdBy,
      'Marketing Manager'
    ),

    dateKey,
    assignedAt,
    dueDate: routeTask.dueDate || '',

    hasExplicitEmployee: Boolean(
      routeTask.employeeId ||
        routeTask.executiveId ||
        routeTask.staffId ||
        routeTask.assignedToId ||
        routeTask.assignedEmployeeId ||
        routeTask.employeeName ||
        routeTask.executiveName ||
        routeTask.assignedToName ||
        routeTask.assignedEmployeeName ||
        routeTask.email ||
        routeTask.employeeEmail ||
        routeTask.executiveEmail ||
        routeTask.phone ||
        routeTask.mobile ||
        routeTask.employeePhone
    ),

    sourceKey: routeTask.sourceKey || STORAGE_KEYS.ASSIGNMENTS,
  };
}

function normalizeSubmission(item = {}, index = 0) {
  const uploadedAt =
    item.uploadedAt ||
    item.submittedAt ||
    item.createdAt ||
    item.updatedAt ||
    new Date().toISOString();

  const dateKey = normalizeDateKey(
    item.dateKey ||
      item.workDate ||
      item.selectedDate ||
      item.date ||
      item.uploadDate ||
      item.submittedDate ||
      uploadedAt
  );

  return {
    ...item,
    id: cleanText(item.id || item.uploadId || item.fileId || item.submissionId, `SUB-${index + 1}`),
    uploadId: cleanText(item.uploadId || item.id || item.submissionId, `SUB-${index + 1}`),
    submissionId: cleanText(item.submissionId || item.uploadId || item.id, `SUB-${index + 1}`),
    taskId: cleanText(item.taskId || item.assignmentId || item.workId, ''),
    taskKey: cleanText(item.taskKey, ''),
    assignmentId: cleanText(item.assignmentId || item.taskId || item.workId, ''),
    employeeId: cleanText(item.employeeId || item.executiveId || item.staffId, ''),
    executiveId: cleanText(item.executiveId || item.employeeId || item.staffId, ''),
    staffId: cleanText(item.staffId || item.employeeId || item.executiveId, ''),
    employeeName: cleanText(item.employeeName || item.executiveName || item.uploadedByName || item.uploadedBy, 'Employee'),
    executiveName: cleanText(item.executiveName || item.employeeName || item.uploadedByName || item.uploadedBy, 'Employee'),
    employeeRole: cleanText(item.employeeRole || item.role || item.designation, 'Marketing Executive'),
    email: cleanText(item.email || item.employeeEmail, '').toLowerCase(),
    phone: cleanText(item.phone || item.mobile || item.employeePhone, ''),
    title: cleanText(item.title || item.taskTitle || item.workTitle, 'Completed Work'),
    remarks: cleanText(item.remarks || item.description || item.note || item.message, ''),
    dateKey,
    fileName: getUploadFileName(item),
    fileSize: item.fileSize || item.size || item.pdfSize || item.pdf?.size || 0,
    mimeType: cleanText(item.mimeType || item.type, 'application/pdf'),
    uri: getUploadUri(item),
    pdfUri: cleanText(item.pdfUri || getUploadUri(item), getUploadUri(item)),
    fileUri: cleanText(item.fileUri || getUploadUri(item), getUploadUri(item)),
    originalUri: cleanText(item.originalUri || item.originalFileUri, ''),
    uploadedAt,
    submittedAt: item.submittedAt || uploadedAt,
    status: cleanText(item.status || item.reviewStatus, 'Uploaded'),
    reviewStatus: cleanText(item.reviewStatus, 'Pending Review'),
    managerStatus: cleanText(item.managerStatus || item.reviewStatus, 'Pending Review'),
    assignedPdf: cleanText(item.assignedPdf || item.assignedPdfName, ''),
    assignedPdfUri: cleanText(item.assignedPdfUri, ''),
    sourceKey: item.sourceKey || STORAGE_KEYS.EXECUTIVE_SUBMISSIONS,
  };
}

function mergeUniqueUploads(list) {
  const map = new Map();

  list.filter(Boolean).forEach((item, index) => {
    const normalized = normalizeSubmission(item, index);
    const key = [
      normalized.id,
      normalized.taskId,
      normalized.taskKey,
      normalized.employeeId,
      normalized.dateKey,
      normalized.uri || normalized.fileName,
    ]
      .filter(Boolean)
      .join('|');

    if (!map.has(key)) {
      map.set(key, normalized);
      return;
    }

    map.set(key, {
      ...map.get(key),
      ...normalized,
    });
  });

  return Array.from(map.values()).sort((a, b) => {
    const first = safeDate(a.uploadedAt)?.getTime() || 0;
    const second = safeDate(b.uploadedAt)?.getTime() || 0;

    return second - first;
  });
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
    employeeId: cleanText(item.employeeId || item.executiveId || item.staffId, ''),
    executiveId: cleanText(item.executiveId || item.employeeId || item.staffId, ''),
    employeeName: cleanText(item.employeeName || item.executiveName || item.reportedBy || item.name, ''),
    executiveName: cleanText(item.executiveName || item.employeeName || item.reportedBy || item.name, ''),
    email: cleanText(item.email || item.employeeEmail, '').toLowerCase(),
    phone: cleanText(item.phone || item.mobile, ''),
    status: cleanText(item.status, type === 'issue' ? 'Open' : 'Pending'),
  };
}

function getUserMatchKeys(currentUser = {}) {
  const user = normalizeCurrentUser(currentUser);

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
    userPhone: normalizePhone(user.phone || user.mobile),
  };
}

function matchCurrentUser(item, currentUser) {
  if (!hasUsefulUser(currentUser)) return true;
  if (item.hasExplicitEmployee === false) return true;

  const { userId, userEmail, userName, userPhone } = getUserMatchKeys(currentUser);

  if (!userId && !userEmail && !userName && !userPhone) return true;

  const itemEmployeeId = cleanText(item.employeeId || item.executiveId || item.staffId, '');
  const itemEmail = cleanText(item.email || item.employeeEmail || item.executiveEmail, '').toLowerCase();
  const itemPhone = normalizePhone(item.phone || item.mobile || item.employeePhone || item.executivePhone);
  const itemName = cleanText(
    item.employeeName ||
      item.executiveName ||
      item.assignedToName ||
      item.assignedEmployeeName ||
      item.uploadedBy,
    ''
  ).toLowerCase();

  if (userId && itemEmployeeId && userId === itemEmployeeId) return true;
  if (userEmail && itemEmail && userEmail === itemEmail) return true;
  if (userPhone && itemPhone && userPhone === itemPhone) return true;
  if (userName && itemName && userName === itemName) return true;

  return false;
}

function isSameTask(itemTask, task) {
  if (!task) return false;

  return Boolean(
    (itemTask.taskKey && itemTask.taskKey === task.taskKey) ||
      (itemTask.taskId && itemTask.taskId === task.taskId) ||
      (itemTask.assignmentId && itemTask.assignmentId === task.assignmentId) ||
      (itemTask.id && itemTask.id === task.id)
  );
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
  if (!navigation?.navigate || !routeCandidates) return false;

  const candidates = Array.isArray(routeCandidates)
    ? routeCandidates
    : [routeCandidates];

  const routeNames = getRouteNames(navigation);

  const target =
    routeNames.length === 0
      ? candidates[0]
      : candidates.find(route => routeNames.includes(route));

  if (!target) return false;

  try {
    navigation.navigate(target, params);
    return true;
  } catch (error) {
    return false;
  }
}

function statusColors(status) {
  const value = String(status || '').toLowerCase();

  if (
    value.includes('approved') ||
    value.includes('resolved') ||
    value.includes('completed') ||
    value.includes('uploaded') ||
    value.includes('sent')
  ) {
    return {
      bg: UI.softGreen,
      color: UI.green,
    };
  }

  if (
    value.includes('rejected') ||
    value.includes('declined') ||
    value.includes('cancelled')
  ) {
    return {
      bg: UI.softRed,
      color: UI.red,
    };
  }

  if (value.includes('open') || value.includes('pending')) {
    return {
      bg: UI.softOrange,
      color: UI.orange,
    };
  }

  return {
    bg: UI.softBlue,
    color: UI.blue,
  };
}

function getCurrentEmployee(task, currentUser) {
  const user = normalizeCurrentUser(currentUser || {});

  return {
    employeeId: cleanText(
      task?.employeeId ||
        user?.employeeId ||
        user?.executiveId ||
        user?.staffId ||
        user?.id,
      'EMP-001'
    ),
    employeeName: cleanText(
      task?.employeeName ||
        user?.employeeName ||
        user?.executiveName ||
        user?.name ||
        user?.fullName,
      'Employee'
    ),
    employeeRole: cleanText(
      user?.role ||
        user?.designation ||
        task?.employeeRole,
      'Marketing Executive'
    ),
    phone: cleanText(user?.phone || user?.mobile, ''),
    email: cleanText(user?.email || user?.employeeEmail, '').toLowerCase(),
  };
}

function isSameSubmissionTask(submission, task) {
  if (!task) return false;

  return Boolean(
    (submission.taskKey && submission.taskKey === task.taskKey) ||
      (submission.taskId && submission.taskId === task.taskId) ||
      (submission.assignmentId && submission.assignmentId === task.assignmentId) ||
      (submission.workId && submission.workId === task.workId)
  );
}

export default function MESubmitCompletedWorkScreen({ navigation, route }) {
  const app = useApp();

  const [screenMode, setScreenMode] = useState('home');
  const [currentUser, setCurrentUser] = useState(null);
  const [allTasks, setAllTasks] = useState([]);
  const [task, setTask] = useState(null);

  const [selectedPdf, setSelectedPdf] = useState(null);
  const [remarks, setRemarks] = useState('');
  const [submissions, setSubmissions] = useState([]);

  const [selectedDateKey, setSelectedDateKey] = useState(getTodayKey());
  const [visibleMonth, setVisibleMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [showCalendar, setShowCalendar] = useState(false);

  const [sendTo, setSendTo] = useState('Manager');

  const [issueSubject, setIssueSubject] = useState('');
  const [issueCategory, setIssueCategory] = useState('Work Issue');
  const [issuePriority, setIssuePriority] = useState('Medium');
  const [issueMessage, setIssueMessage] = useState('');
  const [issues, setIssues] = useState([]);

  const [leaveType, setLeaveType] = useState('Casual Leave');
  const [leaveFromDate, setLeaveFromDate] = useState(getTodayKey());
  const [leaveToDate, setLeaveToDate] = useState(getTodayKey());
  const [leaveReason, setLeaveReason] = useState('');
  const [leaves, setLeaves] = useState([]);

  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const appUser = useMemo(() => {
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
      app?.profiles?.employee,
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
        storedUser,
        assignmentRows,
        submissionRows,
        savedIssues,
        savedLeaves,
      ] = await Promise.all([
        readCurrentUserFromStorage(),
        readManyRows(ASSIGNMENT_KEYS),
        readManyRows(SUBMISSION_KEYS),
        readJsonArray(STORAGE_KEYS.EXECUTIVE_ISSUES),
        readJsonArray(STORAGE_KEYS.EXECUTIVE_LEAVES),
      ]);

      const finalUser = appUser || storedUser;

      const contextTasks = [
        ...(Array.isArray(app?.workAssignments) ? app.workAssignments : []),
        ...(Array.isArray(app?.assignedTasks) ? app.assignedTasks : []),
        ...(Array.isArray(app?.pdfAssignments) ? app.pdfAssignments : []),
      ].map((item, index) => ({
        ...item,
        sourceKey: item.sourceKey || 'APP_CONTEXT_ASSIGNMENTS',
        sourceIndex: item.sourceIndex ?? index,
      }));

      const normalizedTasks = [...contextTasks, ...assignmentRows]
        .map((item, index) => normalizeTask(item, item.sourceIndex ?? index))
        .filter(item => matchCurrentUser(item, finalUser));

      const routeTask = route?.params?.task
        ? normalizeTask(route.params.task)
        : null;

      const routeTaskId = cleanText(
        route?.params?.taskKey ||
          route?.params?.taskId ||
          route?.params?.assignmentId ||
          route?.params?.workId,
        ''
      );

      const selectedRouteTask =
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
        normalizedTasks.find(item => item.status !== 'Completed') ||
        normalizedTasks[0] ||
        null;

      const contextSubmissions = [
        ...(Array.isArray(app?.submittedWorks) ? app.submittedWorks : []),
        ...(Array.isArray(app?.dailyUploads) ? app.dailyUploads : []),
      ].map((item, index) => ({
        ...item,
        sourceKey: item.sourceKey || 'APP_CONTEXT_SUBMISSIONS',
        sourceIndex: item.sourceIndex ?? index,
      }));

      const normalizedSubmissions = mergeUniqueUploads([
        ...contextSubmissions,
        ...submissionRows,
      ]).filter(item => matchCurrentUser(item, finalUser));

      const fixedTask =
        selectedRouteTask && normalizedSubmissions.some(item => isSameSubmissionTask(item, selectedRouteTask))
          ? {
              ...selectedRouteTask,
              status: 'Completed',
            }
          : selectedRouteTask;

      const normalizedIssues = savedIssues
        .map((item, index) => normalizeRequest(item, index, 'issue'))
        .filter(item => matchCurrentUser(item, finalUser));

      const normalizedLeaves = savedLeaves
        .map((item, index) => normalizeRequest(item, index, 'leave'))
        .filter(item => matchCurrentUser(item, finalUser));

      setCurrentUser(storedUser);
      setAllTasks(normalizedTasks);
      setTask(fixedTask);
      setSubmissions(normalizedSubmissions);
      setIssues(normalizedIssues);
      setLeaves(normalizedLeaves);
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
    route?.params?.user,
    route?.params?.employee,
    route?.params?.workId,
  ]);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [loadData])
  );

  const selectedDateSubmissions = useMemo(() => {
    return submissions.filter(item => item.dateKey === selectedDateKey);
  }, [selectedDateKey, submissions]);

  const countByDate = useMemo(() => {
    return submissions.reduce((acc, item) => {
      if (!item.dateKey) return acc;
      acc[item.dateKey] = (acc[item.dateKey] || 0) + 1;
      return acc;
    }, {});
  }, [submissions]);

  const calendarDays = useMemo(
    () => buildCalendarDays(visibleMonth),
    [visibleMonth]
  );

  const currentEmployee = useMemo(
    () => getCurrentEmployee(task, appUser || currentUser || {}),
    [appUser, currentUser, task]
  );

  function changeMonth(step) {
    setVisibleMonth(current => {
      const next = new Date(current.getFullYear(), current.getMonth() + step, 1);
      setSelectedDateKey(makeDateKey(next));
      return next;
    });
  }

  function goToday() {
    const now = new Date();
    setSelectedDateKey(makeDateKey(now));
    setVisibleMonth(new Date(now.getFullYear(), now.getMonth(), 1));
  }

  async function openPdfByUri(uri, fallbackMessage) {
    try {
      setMessage('');
      const finalUri = cleanText(uri, '');

      if (!finalUri) {
        setMessage(fallbackMessage || 'PDF path not available.');
        return;
      }

      if (Platform.OS === 'web') {
        await Linking.openURL(finalUri);
        return;
      }

      const isRemote = /^https?:\/\//i.test(finalUri);

      if (isRemote) {
        await Linking.openURL(finalUri);
        return;
      }

      if (String(finalUri).startsWith('file://')) {
        const fileInfo = await FileSystem.getInfoAsync(finalUri);

        if (!fileInfo.exists) {
          setMessage('This PDF is not available on this device.');
          return;
        }
      }

      const canShare = await Sharing.isAvailableAsync();

      if (canShare) {
        await Sharing.shareAsync(finalUri, {
          mimeType: 'application/pdf',
          dialogTitle: 'Open PDF',
          UTI: 'com.adobe.pdf',
        });
        return;
      }

      const supported = await Linking.canOpenURL(finalUri);

      if (supported) {
        await Linking.openURL(finalUri);
      } else {
        setMessage('No supported PDF viewer found on this device.');
      }
    } catch (error) {
      setMessage('Unable to open this PDF. Please try again.');
    }
  }

  function openAssignedPdf() {
    if (!task) {
      setMessage('No assigned task selected.');
      return;
    }

    openPdfByUri(task.pdfUri, 'Assigned PDF path not available.');
  }

  async function pickCompletedPdf() {
    try {
      setMessage('');

      const result = await DocumentPicker.getDocumentAsync({
        type: 'application/pdf',
        copyToCacheDirectory: true,
        multiple: false,
      });

      const cancelled =
        result?.canceled === true ||
        result?.cancelled === true ||
        result?.type === 'cancel';

      if (cancelled) return;

      const asset =
        Array.isArray(result?.assets) && result.assets.length > 0
          ? result.assets[0]
          : result;

      if (!asset?.uri) {
        setMessage('Please select a valid PDF file.');
        return;
      }

      const fileName = asset.name || `completed-work-${selectedDateKey}.pdf`;

      const isPdf =
        String(fileName).toLowerCase().endsWith('.pdf') ||
        String(asset.mimeType || '').toLowerCase().includes('pdf');

      if (!isPdf) {
        setMessage('Only PDF file is allowed.');
        return;
      }

      setSelectedPdf({
        name: fileName,
        fileName,
        uri: asset.uri,
        size: asset.size || 0,
        mimeType: asset.mimeType || 'application/pdf',
      });

      setMessage('Completed work PDF selected. Tap Submit Work to send manager.');
    } catch (error) {
      setMessage('Unable to select PDF. Please try again.');
    }
  }

  async function updateTaskCompletedStatus(uploadItem, finalTask) {
    try {
      const statusMap = await readJsonObject(STORAGE_KEYS.LOCAL_STATUS);

      const statusPayload = {
        status: 'Completed',
        completedAt: uploadItem.uploadedAt,
        submittedPdfUri: uploadItem.uri,
        submittedPdfName: uploadItem.fileName,
      };

      await writeJsonObject(STORAGE_KEYS.LOCAL_STATUS, {
        ...statusMap,
        [uploadItem.taskKey || uploadItem.taskId || uploadItem.assignmentId]: statusPayload,
        [uploadItem.taskId]: statusPayload,
        [uploadItem.assignmentId]: statusPayload,
        [uploadItem.workId]: statusPayload,
      });

      for (const key of ASSIGNMENT_KEYS) {
        const assignments = await readJsonArray(key);

        if (!assignments.length) continue;

        let found = false;

        const updatedAssignments = assignments.map((item, index) => {
          const itemTask = normalizeTask(
            {
              ...item,
              sourceKey: key,
              sourceIndex: index,
            },
            index
          );

          const matched = isSameTask(itemTask, finalTask);

          if (!matched) return item;

          found = true;

          return {
            ...item,
            status: 'Completed',
            reviewStatus: 'Submitted',
            submittedAt: uploadItem.uploadedAt,
            completedAt: uploadItem.uploadedAt,
            submittedFile: uploadItem.fileName,
            submittedFileName: uploadItem.fileName,
            submittedFileUri: uploadItem.uri,
            completedPdf: uploadItem.fileName,
            completedPdfUri: uploadItem.uri,
            remarks: uploadItem.remarks,
          };
        });

        if (found) {
          await writeJsonArray(key, updatedAssignments);
        }
      }
    } catch (error) {
      // Submission is already stored.
    }
  }

  async function submitWork() {
    if (!selectedPdf?.uri) {
      setMessage('Please upload completed work PDF before submitting.');
      return;
    }

    try {
      setUploading(true);
      setMessage('');

      const finalTask = task || normalizeTask({
        title: 'Daily Completed Work',
        employeeId: currentEmployee.employeeId,
        employeeName: currentEmployee.employeeName,
        email: currentEmployee.email,
        phone: currentEmployee.phone,
        dateKey: selectedDateKey,
      });

      const storedUri = await copyPdfToPermanentStorage(
        selectedPdf.uri,
        selectedPdf.fileName
      );

      const now = new Date().toISOString();
      const id = `SUBMIT-PDF-${Date.now()}`;

      const uploadItem = {
        id,
        uploadId: id,
        submissionId: id,

        taskId: finalTask.taskId,
        taskKey: finalTask.taskKey,
        assignmentId: finalTask.assignmentId || finalTask.id,
        workId: finalTask.workId,

        executiveId: currentEmployee.employeeId,
        employeeId: currentEmployee.employeeId,
        staffId: currentEmployee.employeeId,
        executiveName: currentEmployee.employeeName,
        employeeName: currentEmployee.employeeName,
        uploadedBy: currentEmployee.employeeName,
        uploadedByName: currentEmployee.employeeName,
        employeeRole: currentEmployee.employeeRole,
        role: currentEmployee.employeeRole,
        phone: currentEmployee.phone,
        email: currentEmployee.email,

        title: finalTask.title,
        taskTitle: finalTask.title,
        description: remarks || 'Completed work submitted.',
        remarks: remarks || 'Completed work submitted.',

        dateKey: finalTask.dateKey || selectedDateKey,
        workDate: finalTask.dateKey || selectedDateKey,

        fileName: selectedPdf.fileName,
        submittedFile: selectedPdf.fileName,
        fileSize: selectedPdf.size || 0,
        size: selectedPdf.size || 0,
        mimeType: selectedPdf.mimeType || 'application/pdf',
        uri: storedUri,
        fileUri: storedUri,
        pdfUri: storedUri,
        originalUri: selectedPdf.uri,

        assignedPdf: finalTask.pdf,
        assignedPdfName: finalTask.pdf,
        assignedPdfUri: finalTask.pdfUri,
        assignedBy: finalTask.assignedBy,

        uploadedAt: now,
        submittedAt: now,
        status: 'Uploaded',
        reviewStatus: 'Pending Review',
        managerStatus: 'Pending Review',
        source: 'completed_work_submission',
      };

      const [oldExecutiveSubmissions, oldManagerUploads] = await Promise.all([
        readJsonArray(STORAGE_KEYS.EXECUTIVE_SUBMISSIONS),
        readJsonArray(STORAGE_KEYS.MANAGER_DAILY_UPLOADS),
      ]);

      const updatedExecutiveSubmissions = mergeUniqueUploads([
        uploadItem,
        ...oldExecutiveSubmissions,
      ]);

      const updatedManagerUploads = mergeUniqueUploads([
        uploadItem,
        ...oldManagerUploads,
      ]);

      await Promise.all([
        writeJsonArray(STORAGE_KEYS.EXECUTIVE_SUBMISSIONS, updatedExecutiveSubmissions),
        writeJsonArray(STORAGE_KEYS.MANAGER_DAILY_UPLOADS, updatedManagerUploads),
        updateTaskCompletedStatus(uploadItem, finalTask),
        addNotification(STORAGE_KEYS.MANAGER_NOTIFICATIONS, {
          id: `MM-WORK-SUBMITTED-${Date.now()}`,
          title: 'Completed Work Submitted',
          message: `${currentEmployee.employeeName} submitted ${selectedPdf.fileName}.`,
          category: 'Work Submission',
          relatedId: id,
          relatedType: 'SUBMITTED_WORK',
          employeeId: currentEmployee.employeeId,
          executiveId: currentEmployee.employeeId,
          employeeName: currentEmployee.employeeName,
          executiveName: currentEmployee.employeeName,
          route: 'MMSubmittedWorkReview',
          read: false,
          icon: 'cloud-upload-outline',
          createdAt: now,
        }),
        addNotification(STORAGE_KEYS.EXECUTIVE_NOTIFICATIONS, {
          id: `ME-WORK-SUBMITTED-${Date.now()}`,
          title: 'Work Submitted',
          message: `${selectedPdf.fileName} was submitted for manager review.`,
          category: 'Work Submission',
          relatedId: id,
          relatedType: 'SUBMITTED_WORK',
          employeeId: currentEmployee.employeeId,
          executiveId: currentEmployee.employeeId,
          employeeName: currentEmployee.employeeName,
          executiveName: currentEmployee.employeeName,
          route: 'MESubmissionHistory',
          read: false,
          icon: 'checkmark-circle-outline',
          createdAt: now,
        }),
      ]);

      if (app?.addSubmittedWork) {
        await app.addSubmittedWork(uploadItem);
      }

      if (app?.addNotification) {
        await app.addNotification({
          id: `ME-WORK-SUBMITTED-${Date.now()}`,
          title: 'Completed Work Submitted',
          message: `${currentEmployee.employeeName} submitted ${selectedPdf.fileName}.`,
          category: 'Work Submission',
          relatedId: id,
          relatedType: 'SUBMITTED_WORK',
          route: 'MMSubmittedWorkReview',
          read: false,
          icon: 'cloud-upload-outline',
          createdAt: now,
        });
      }

      setSubmissions(mergeUniqueUploads([uploadItem, ...submissions, ...updatedManagerUploads]));
      setSelectedPdf(null);
      setRemarks('');
      setTask(current => (current ? { ...current, status: 'Completed' } : current));
      setMessage('Work submitted successfully. Manager can view this PDF now.');
    } catch (error) {
      setMessage('Unable to submit work. Please try again.');
    } finally {
      setUploading(false);
    }
  }

  async function sendIssue() {
    const cleanMessage = issueMessage.trim();
    const cleanSubject = issueSubject.trim();

    if (!cleanSubject || !cleanMessage) {
      setMessage('Please enter issue subject and message before sending.');
      return;
    }

    try {
      const now = new Date().toISOString();
      const id = `ISSUE-${Date.now()}`;

      const targetKey =
        sendTo === 'Admin'
          ? STORAGE_KEYS.ADMIN_ISSUES
          : STORAGE_KEYS.MANAGER_ISSUES;

      const issueItem = {
        id,
        issueId: id,
        issueKey: `${targetKey}|${id}|${currentEmployee.employeeId}`,
        executiveId: currentEmployee.employeeId,
        employeeId: currentEmployee.employeeId,
        staffId: currentEmployee.employeeId,
        executiveName: currentEmployee.employeeName,
        employeeName: currentEmployee.employeeName,
        executiveRole: currentEmployee.employeeRole,
        employeeRole: currentEmployee.employeeRole,
        phone: currentEmployee.phone,
        email: currentEmployee.email,
        sendTo,
        sentTo: sendTo,
        title: cleanSubject,
        subject: cleanSubject,
        category: issueCategory,
        type: issueCategory,
        priority: issuePriority,
        message: cleanMessage,
        description: cleanMessage,
        createdAt: now,
        dateKey: getTodayKey(),
        status: 'Open',
        attachments: [],
        source: 'executive_issue_message',
      };

      const [oldExecutiveIssues, oldTargetIssues] = await Promise.all([
        readJsonArray(STORAGE_KEYS.EXECUTIVE_ISSUES),
        readJsonArray(targetKey),
      ]);

      const updatedExecutiveIssues = [issueItem, ...oldExecutiveIssues];
      const updatedTargetIssues = [issueItem, ...oldTargetIssues];

      await Promise.all([
        writeJsonArray(STORAGE_KEYS.EXECUTIVE_ISSUES, updatedExecutiveIssues),
        writeJsonArray(targetKey, updatedTargetIssues),
        addNotification(
          sendTo === 'Admin'
            ? STORAGE_KEYS.ADMIN_NOTIFICATIONS
            : STORAGE_KEYS.MANAGER_NOTIFICATIONS,
          {
            id: `${sendTo.toUpperCase()}-ISSUE-${Date.now()}`,
            title: 'New Executive Issue',
            message: `${currentEmployee.employeeName} reported: ${cleanSubject}`,
            category: 'Issue',
            relatedId: id,
            relatedType: 'EXECUTIVE_ISSUE',
            employeeId: currentEmployee.employeeId,
            executiveId: currentEmployee.employeeId,
            employeeName: currentEmployee.employeeName,
            executiveName: currentEmployee.employeeName,
            route:
              sendTo === 'Admin'
                ? 'AdminExecutiveIssues'
                : 'MMExecutiveIssues',
            read: false,
            icon: 'alert-circle-outline',
            createdAt: now,
          }
        ),
      ]);

      if (app?.addIssueRequest) {
        await app.addIssueRequest(issueItem);
      }

      setIssues(updatedExecutiveIssues.map((item, index) => normalizeRequest(item, index, 'issue')));
      setIssueSubject('');
      setIssueMessage('');
      setIssueCategory('Work Issue');
      setIssuePriority('Medium');
      setSendTo('Manager');
      setMessage(`Issue sent successfully to ${sendTo}.`);
    } catch (error) {
      setMessage('Unable to send issue. Please try again.');
    }
  }

  async function submitLeaveRequest() {
    const cleanReason = leaveReason.trim();
    const fromDate = normalizeDateKey(leaveFromDate);
    const toDate = normalizeDateKey(leaveToDate);
    const days = calculateLeaveDays(fromDate, toDate);

    if (!fromDate || !toDate || !cleanReason) {
      setMessage('Please enter valid leave dates and reason before submitting.');
      return;
    }

    if (days <= 0) {
      setMessage('To Date must be same or after From Date.');
      return;
    }

    try {
      const now = new Date().toISOString();
      const id = `LEAVE-${Date.now()}`;

      const targetKey =
        sendTo === 'Admin'
          ? STORAGE_KEYS.ADMIN_LEAVES
          : STORAGE_KEYS.MANAGER_LEAVES;

      const leaveItem = {
        id,
        leaveId: id,
        leaveKey: `${targetKey}|${id}|${currentEmployee.employeeId}`,
        executiveId: currentEmployee.employeeId,
        employeeId: currentEmployee.employeeId,
        staffId: currentEmployee.employeeId,
        executiveName: currentEmployee.employeeName,
        employeeName: currentEmployee.employeeName,
        executiveRole: currentEmployee.employeeRole,
        employeeRole: currentEmployee.employeeRole,
        phone: currentEmployee.phone,
        email: currentEmployee.email,
        sendTo,
        sentTo: sendTo,
        leaveType,
        type: leaveType,
        fromDate,
        toDate,
        days: `${days} day${days > 1 ? 's' : ''}`,
        reason: cleanReason,
        message: cleanReason,
        createdAt: now,
        requestedAt: now,
        dateKey: getTodayKey(),
        status: 'Pending',
        source: 'executive_leave_request',
      };

      const [oldExecutiveLeaves, oldTargetLeaves] = await Promise.all([
        readJsonArray(STORAGE_KEYS.EXECUTIVE_LEAVES),
        readJsonArray(targetKey),
      ]);

      const updatedExecutiveLeaves = [leaveItem, ...oldExecutiveLeaves];
      const updatedTargetLeaves = [leaveItem, ...oldTargetLeaves];

      await Promise.all([
        writeJsonArray(STORAGE_KEYS.EXECUTIVE_LEAVES, updatedExecutiveLeaves),
        writeJsonArray(targetKey, updatedTargetLeaves),
        addNotification(
          sendTo === 'Admin'
            ? STORAGE_KEYS.ADMIN_NOTIFICATIONS
            : STORAGE_KEYS.MANAGER_NOTIFICATIONS,
          {
            id: `${sendTo.toUpperCase()}-LEAVE-${Date.now()}`,
            title: 'New Leave Request',
            message: `${currentEmployee.employeeName} requested ${leaveType} for ${leaveItem.days}.`,
            category: 'Leave',
            relatedId: id,
            relatedType: 'EXECUTIVE_LEAVE',
            employeeId: currentEmployee.employeeId,
            executiveId: currentEmployee.employeeId,
            employeeName: currentEmployee.employeeName,
            executiveName: currentEmployee.employeeName,
            route:
              sendTo === 'Admin'
                ? 'AdminExecutiveLeaves'
                : 'MMLeaveRequests',
            read: false,
            icon: 'calendar-outline',
            createdAt: now,
          }
        ),
      ]);

      if (app?.addLeaveRequest) {
        await app.addLeaveRequest(leaveItem);
      }

      setLeaves(updatedExecutiveLeaves.map((item, index) => normalizeRequest(item, index, 'leave')));
      setLeaveType('Casual Leave');
      setLeaveFromDate(getTodayKey());
      setLeaveToDate(getTodayKey());
      setLeaveReason('');
      setSendTo('Manager');
      setMessage(`Leave request submitted successfully to ${sendTo}.`);
    } catch (error) {
      setMessage('Unable to submit leave request. Please try again.');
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

  return (
    <ExecutiveScreen
      navigation={navigation}
      title={
        screenMode === 'home'
          ? 'Submit Completed Work'
          : screenMode === 'leave'
            ? 'Leave Request'
            : 'Report Issue'
      }
      subtitle={
        screenMode === 'home'
          ? 'Upload completed work, apply leave, or report an issue.'
          : screenMode === 'leave'
            ? 'Send leave request to manager or admin.'
            : 'Send issue message to manager or admin.'
      }
      active="Submit"
    >
      {screenMode !== 'home' ? (
        <TouchableOpacity
          activeOpacity={0.85}
          style={localStyles.backButton}
          onPress={() => {
            setScreenMode('home');
            setMessage('');
          }}
        >
          <Ionicons name="chevron-back" size={18} color={UI.navy} />
          <Text style={localStyles.backText}>Back</Text>
        </TouchableOpacity>
      ) : null}

      {message ? (
        <View style={localStyles.messageBox}>
          <Ionicons name="information-circle-outline" size={18} color={UI.green} />
          <Text style={localStyles.messageText}>{message}</Text>
        </View>
      ) : null}

      {screenMode === 'home' ? (
        <>
          <Card>
            <View style={localStyles.cardTitleRow}>
              <View style={{ flex: 1 }}>
                <Text style={localStyles.sectionTitle}>Today Work Center</Text>
                <Text style={localStyles.subTitle}>
                  Complete your assigned work and update your manager.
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
                  size={18}
                  color={UI.green}
                />
              </TouchableOpacity>
            </View>

            <View style={localStyles.actionGrid}>
              <WorkActionTile
                icon="cloud-upload-outline"
                title="Submit Work"
                text="Upload completed PDF"
                color={UI.green}
                bg={UI.softGreen}
                active
                onPress={() => setScreenMode('home')}
              />

              <WorkActionTile
                icon="calendar-outline"
                title="Leave"
                text="Request leave"
                color={UI.blue}
                bg={UI.softBlue}
                onPress={() => {
                  setScreenMode('leave');
                  setMessage('');
                }}
              />

              <WorkActionTile
                icon="chatbubble-ellipses-outline"
                title="Issue"
                text="Send message"
                color={UI.orange}
                bg={UI.softOrange}
                onPress={() => {
                  setScreenMode('issue');
                  setMessage('');
                }}
              />
            </View>
          </Card>

          {!task ? (
            <Card>
              <EmptyState
                icon="document-text-outline"
                title="No assigned task found"
                text="Manager assigned PDF work will appear here. You can still upload daily completed work."
              />

              <TouchableOpacity
                activeOpacity={0.88}
                style={[localStyles.outlineButton, { marginTop: 10 }]}
                onPress={goAssignedTasks}
              >
                <Ionicons name="list-outline" size={18} color={UI.blue} />
                <Text style={[localStyles.outlineButtonText, { color: UI.blue }]}>
                  View Assigned Tasks
                </Text>
              </TouchableOpacity>
            </Card>
          ) : (
            <>
              <Card>
                <Text style={localStyles.sectionTitle}>Task Summary</Text>

                <View style={localStyles.summaryGrid}>
                  <MiniInfo
                    icon="document-text-outline"
                    label="Task"
                    value={task.title}
                    color={UI.blue}
                  />

                  <MiniInfo
                    icon="person-outline"
                    label="Assigned by"
                    value={task.assignedBy}
                    color={UI.purple}
                  />

                  <MiniInfo
                    icon="calendar-outline"
                    label="Work Date"
                    value={formatDateLabel(task.dateKey)}
                    color={UI.green}
                  />

                  <MiniInfo
                    icon="trending-up-outline"
                    label="Priority"
                    value={task.priority}
                    color={UI.red}
                  />
                </View>
              </Card>

              <Card>
                <Text style={localStyles.sectionTitle}>Assigned PDF</Text>

                <TouchableOpacity
                  activeOpacity={0.88}
                  style={localStyles.fileCard}
                  onPress={openAssignedPdf}
                >
                  <View style={localStyles.assignedFileIcon}>
                    <Ionicons name="document-text" size={28} color={UI.blue} />
                  </View>

                  <View style={localStyles.fileInfo}>
                    <Text style={localStyles.fileName} numberOfLines={2}>
                      {task.pdf}
                    </Text>

                    <Text style={localStyles.fileMeta} numberOfLines={1}>
                      {formatFileSize(task.size)} • Tap to open assigned PDF
                    </Text>
                  </View>

                  <Ionicons name="open-outline" size={20} color={UI.muted} />
                </TouchableOpacity>
              </Card>
            </>
          )}

          <Card>
            <Text style={localStyles.sectionTitle}>Completed Work Submission</Text>

            <TouchableOpacity
              activeOpacity={0.88}
              style={[localStyles.fileCard, selectedPdf && localStyles.selectedFileCard]}
              onPress={pickCompletedPdf}
            >
              <View style={localStyles.completedFileIcon}>
                <Ionicons
                  name={selectedPdf ? 'checkmark-circle' : 'cloud-upload-outline'}
                  size={28}
                  color={UI.green}
                />
              </View>

              <View style={localStyles.fileInfo}>
                <Text style={localStyles.fileName} numberOfLines={2}>
                  {selectedPdf?.fileName || 'Upload completed work PDF'}
                </Text>

                <Text style={localStyles.fileMeta} numberOfLines={1}>
                  {selectedPdf
                    ? `${formatFileSize(selectedPdf.size)} • Tap to change PDF`
                    : 'Select daily completed work PDF'}
                </Text>
              </View>

              <Ionicons name="chevron-forward" size={20} color={UI.muted} />
            </TouchableOpacity>

            <Text style={localStyles.label}>Remarks</Text>

            <TextInput
              value={remarks}
              onChangeText={setRemarks}
              placeholder="Write remarks about completed work..."
              placeholderTextColor={UI.muted}
              multiline
              textAlignVertical="top"
              style={localStyles.remarksInput}
            />

            <TouchableOpacity
              activeOpacity={0.88}
              style={[localStyles.submitButton, uploading && localStyles.disabledButton]}
              onPress={submitWork}
              disabled={uploading}
            >
              <Ionicons
                name={uploading ? 'hourglass-outline' : 'paper-plane-outline'}
                size={20}
                color={UI.white}
              />

              <Text style={localStyles.submitButtonText}>
                {uploading ? 'Submitting...' : 'Submit Work'}
              </Text>
            </TouchableOpacity>
          </Card>

          <Card>
            <View style={localStyles.cardTitleRow}>
              <View style={{ flex: 1 }}>
                <Text style={localStyles.sectionTitle}>Submitted Work History</Text>
                <Text style={localStyles.subTitle}>
                  Past submitted PDFs are stored date-wise.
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
              </TouchableOpacity>
            </View>

            {showCalendar ? (
              <CalendarBlock
                visibleMonth={visibleMonth}
                selectedDateKey={selectedDateKey}
                calendarDays={calendarDays}
                countByDate={countByDate}
                onPrev={() => changeMonth(-1)}
                onNext={() => changeMonth(1)}
                onToday={goToday}
                onDatePress={setSelectedDateKey}
              />
            ) : null}

            <View style={localStyles.historyHeader}>
              <Text style={localStyles.historyTitle}>
                PDFs on {formatDateLabel(selectedDateKey)}
              </Text>

              <View style={localStyles.countPill}>
                <Text style={localStyles.countPillText}>
                  {selectedDateSubmissions.length}
                </Text>
              </View>
            </View>

            {selectedDateSubmissions.length === 0 ? (
              <EmptyState
                icon="document-text-outline"
                title="No PDFs on this date"
                text="Submitted work PDFs will appear here after upload."
              />
            ) : (
              selectedDateSubmissions.map(item => (
                <TouchableOpacity
                  key={`${item.id}-${item.uri || item.fileName}`}
                  activeOpacity={0.88}
                  style={localStyles.submissionCard}
                  onPress={() => openPdfByUri(item.uri, 'Submitted PDF path not available.')}
                >
                  <View style={localStyles.submissionIcon}>
                    <Ionicons name="document-text" size={24} color={UI.green} />
                  </View>

                  <View style={localStyles.fileInfo}>
                    <Text style={localStyles.fileName} numberOfLines={2}>
                      {item.fileName}
                    </Text>

                    <Text style={localStyles.fileMeta} numberOfLines={1}>
                      {formatFileSize(item.fileSize)} • {formatDateTime(item.uploadedAt)}
                    </Text>

                    {item.remarks ? (
                      <Text style={localStyles.remarksPreview} numberOfLines={2}>
                        {item.remarks}
                      </Text>
                    ) : null}
                  </View>

                  <StatusPill status={item.reviewStatus || item.status || 'Pending Review'} />
                </TouchableOpacity>
              ))
            )}
          </Card>
        </>
      ) : null}

      {screenMode === 'leave' ? (
        <>
          <Card>
            <View style={localStyles.pageHero}>
              <View style={[localStyles.pageHeroIcon, { backgroundColor: UI.softBlue }]}>
                <Ionicons name="calendar-outline" size={28} color={UI.blue} />
              </View>

              <View style={localStyles.pageHeroInfo}>
                <Text style={localStyles.pageHeroTitle}>Apply Leave</Text>
                <Text style={localStyles.pageHeroText}>
                  Send your leave request directly to manager or admin.
                </Text>
              </View>
            </View>
          </Card>

          <Card>
            <Text style={localStyles.sectionTitle}>Leave Details</Text>

            <Text style={localStyles.label}>Leave Type</Text>
            <OptionRow
              options={LEAVE_TYPES}
              value={leaveType}
              onChange={setLeaveType}
            />

            <Text style={localStyles.label}>From Date</Text>
            <TextInput
              value={leaveFromDate}
              onChangeText={setLeaveFromDate}
              placeholder="YYYY-MM-DD"
              placeholderTextColor={UI.muted}
              style={localStyles.input}
              autoCapitalize="none"
            />

            <Text style={localStyles.label}>To Date</Text>
            <TextInput
              value={leaveToDate}
              onChangeText={setLeaveToDate}
              placeholder="YYYY-MM-DD"
              placeholderTextColor={UI.muted}
              style={localStyles.input}
              autoCapitalize="none"
            />

            <Text style={localStyles.label}>Send To</Text>
            <SendToRow value={sendTo} onChange={setSendTo} />

            <Text style={localStyles.label}>Reason</Text>
            <TextInput
              value={leaveReason}
              onChangeText={setLeaveReason}
              placeholder="Write leave reason..."
              placeholderTextColor={UI.muted}
              multiline
              textAlignVertical="top"
              style={localStyles.remarksInput}
            />

            <TouchableOpacity
              activeOpacity={0.88}
              style={localStyles.submitButton}
              onPress={submitLeaveRequest}
            >
              <Ionicons name="send-outline" size={20} color={UI.white} />
              <Text style={localStyles.submitButtonText}>Submit Leave Request</Text>
            </TouchableOpacity>
          </Card>

          <Card>
            <Text style={localStyles.sectionTitle}>My Leave Requests</Text>

            {leaves.length === 0 ? (
              <EmptyState
                icon="calendar-clear-outline"
                title="No leave requests"
                text="Submitted leave requests will appear here."
              />
            ) : (
              leaves.slice(0, 8).map(item => (
                <View key={item.id} style={localStyles.historyCard}>
                  <View style={[localStyles.historyIcon, { backgroundColor: UI.softBlue }]}>
                    <Ionicons name="calendar-outline" size={22} color={UI.blue} />
                  </View>

                  <View style={localStyles.fileInfo}>
                    <Text style={localStyles.fileName}>{item.leaveType || item.type}</Text>
                    <Text style={localStyles.fileMeta}>
                      {formatDateLabel(item.fromDate)} to {formatDateLabel(item.toDate)}
                    </Text>
                    <Text style={localStyles.remarksPreview} numberOfLines={2}>
                      {item.reason || item.message}
                    </Text>
                  </View>

                  <StatusPill status={item.status || 'Pending'} />
                </View>
              ))
            )}
          </Card>
        </>
      ) : null}

      {screenMode === 'issue' ? (
        <>
          <Card>
            <View style={localStyles.pageHero}>
              <View style={[localStyles.pageHeroIcon, { backgroundColor: UI.softOrange }]}>
                <Ionicons name="chatbubble-ellipses-outline" size={28} color={UI.orange} />
              </View>

              <View style={localStyles.pageHeroInfo}>
                <Text style={localStyles.pageHeroTitle}>Report Issue</Text>
                <Text style={localStyles.pageHeroText}>
                  Type your issue message and send it to manager or admin.
                </Text>
              </View>
            </View>
          </Card>

          <Card>
            <Text style={localStyles.sectionTitle}>Issue Message</Text>

            <Text style={localStyles.label}>Subject</Text>
            <TextInput
              value={issueSubject}
              onChangeText={setIssueSubject}
              placeholder="Example: PDF not opening / work clarification"
              placeholderTextColor={UI.muted}
              style={localStyles.input}
            />

            <Text style={localStyles.label}>Category</Text>
            <OptionRow
              options={ISSUE_CATEGORIES}
              value={issueCategory}
              onChange={setIssueCategory}
            />

            <Text style={localStyles.label}>Priority</Text>
            <OptionRow
              options={ISSUE_PRIORITIES}
              value={issuePriority}
              onChange={setIssuePriority}
            />

            <Text style={localStyles.label}>Send To</Text>
            <SendToRow value={sendTo} onChange={setSendTo} />

            <Text style={localStyles.label}>Message</Text>
            <TextInput
              value={issueMessage}
              onChangeText={setIssueMessage}
              placeholder="Type your issue message here..."
              placeholderTextColor={UI.muted}
              multiline
              textAlignVertical="top"
              style={[localStyles.remarksInput, { minHeight: 120 }]}
            />

            <TouchableOpacity
              activeOpacity={0.88}
              style={localStyles.submitButton}
              onPress={sendIssue}
            >
              <Ionicons name="paper-plane-outline" size={20} color={UI.white} />
              <Text style={localStyles.submitButtonText}>Send Issue</Text>
            </TouchableOpacity>
          </Card>

          <Card>
            <Text style={localStyles.sectionTitle}>My Sent Issues</Text>

            {issues.length === 0 ? (
              <EmptyState
                icon="chatbubble-ellipses-outline"
                title="No issues sent"
                text="Your sent issue messages will appear here."
              />
            ) : (
              issues.slice(0, 8).map(item => (
                <View key={item.id} style={localStyles.historyCard}>
                  <View style={[localStyles.historyIcon, { backgroundColor: UI.softOrange }]}>
                    <Ionicons name="chatbubble-ellipses-outline" size={22} color={UI.orange} />
                  </View>

                  <View style={localStyles.fileInfo}>
                    <Text style={localStyles.fileName}>{item.title || item.subject}</Text>
                    <Text style={localStyles.fileMeta}>
                      {item.category} • {formatDateTime(item.createdAt)}
                    </Text>
                    <Text style={localStyles.remarksPreview} numberOfLines={2}>
                      {item.message}
                    </Text>
                  </View>

                  <StatusPill status={item.status || 'Open'} />
                </View>
              ))
            )}
          </Card>
        </>
      ) : null}

      <View style={localStyles.footerNote}>
        <Ionicons name="checkmark-circle" size={34} color={UI.green} />

        <View style={localStyles.footerInfo}>
          <Text style={localStyles.footerTitle}>End-of-day update required.</Text>

          <Text style={localStyles.footerText}>
            Submit work PDF daily. Leave requests and issue messages are stored for review.
          </Text>
        </View>
      </View>
    </ExecutiveScreen>
  );
}

function WorkActionTile({
  icon,
  title,
  text,
  color,
  bg,
  onPress,
  active,
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.88}
      style={[localStyles.actionTile, active && { borderColor: color }]}
      onPress={onPress}
    >
      <View style={[localStyles.actionIcon, { backgroundColor: bg }]}>
        <Ionicons name={icon} size={22} color={color} />
      </View>

      <Text style={localStyles.actionTitle}>{title}</Text>
      <Text style={localStyles.actionTextSmall}>{text}</Text>
    </TouchableOpacity>
  );
}

function MiniInfo({
  icon,
  label,
  value,
  color,
}) {
  return (
    <View style={localStyles.miniInfo}>
      <View style={[localStyles.iconCircle, { backgroundColor: `${color}18` }]}>
        <Ionicons name={icon} size={20} color={color} />
      </View>

      <Text style={localStyles.miniLabel} numberOfLines={1}>
        {label}
      </Text>

      <Text style={[localStyles.miniValue, { color }]} numberOfLines={2}>
        {cleanText(value, '-')}
      </Text>
    </View>
  );
}

function CalendarBlock({
  visibleMonth,
  selectedDateKey,
  calendarDays,
  countByDate,
  onPrev,
  onNext,
  onToday,
  onDatePress,
}) {
  return (
    <View style={localStyles.calendarWrap}>
      <View style={localStyles.calendarHeader}>
        <TouchableOpacity
          activeOpacity={0.85}
          style={localStyles.monthButton}
          onPress={onPrev}
        >
          <Ionicons name="chevron-back" size={18} color={UI.navy} />
        </TouchableOpacity>

        <View style={localStyles.monthCenter}>
          <Text style={localStyles.monthTitle}>
            {formatMonthLabel(visibleMonth)}
          </Text>

          <TouchableOpacity activeOpacity={0.85} onPress={onToday}>
            <Text style={localStyles.todayText}>Go to today</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          activeOpacity={0.85}
          style={localStyles.monthButton}
          onPress={onNext}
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
            return <View key={`empty-${index}`} style={localStyles.dateCell} />;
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
              onPress={() => onDatePress(item.key)}
            >
              <Text style={[localStyles.dateText, selected && localStyles.dateTextSelected]}>
                {item.day}
              </Text>

              {count > 0 ? (
                <View style={[localStyles.dateCountDot, selected && localStyles.dateCountDotSelected]}>
                  <Text style={[localStyles.dateCountText, selected && localStyles.dateCountTextSelected]}>
                    {count > 9 ? '9+' : count}
                  </Text>
                </View>
              ) : null}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

function OptionRow({
  options,
  value,
  onChange,
}) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={localStyles.optionRow}
    >
      {options.map(item => {
        const active = value === item;

        return (
          <TouchableOpacity
            key={item}
            activeOpacity={0.85}
            style={[localStyles.optionChip, active && localStyles.optionChipActive]}
            onPress={() => onChange(item)}
          >
            <Text style={[localStyles.optionText, active && localStyles.optionTextActive]}>
              {item}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

function SendToRow({
  value,
  onChange,
}) {
  return (
    <View style={localStyles.sendToRow}>
      {SEND_TO_OPTIONS.map(item => {
        const active = value === item;

        return (
          <TouchableOpacity
            key={item}
            activeOpacity={0.85}
            style={[
              localStyles.sendToButton,
              active && localStyles.sendToButtonActive,
            ]}
            onPress={() => onChange(item)}
          >
            <Ionicons
              name={item === 'Admin' ? 'shield-checkmark-outline' : 'person-outline'}
              size={18}
              color={active ? UI.green : UI.blue}
            />

            <Text
              style={[
                localStyles.sendToText,
                active && localStyles.sendToTextActive,
              ]}
            >
              {item}
            </Text>

            <Ionicons
              name={active ? 'radio-button-on' : 'radio-button-off'}
              size={16}
              color={active ? UI.green : UI.muted}
              style={{ marginLeft: 6 }}
            />
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

function StatusPill({ status }) {
  const value = cleanText(status, 'Pending');
  const color = statusColors(value);

  return (
    <View style={[localStyles.statusPill, { backgroundColor: color.bg }]}>
      <Text style={[localStyles.statusText, { color: color.color }]}>
        {value}
      </Text>
    </View>
  );
}

function EmptyState({
  icon,
  title,
  text,
}) {
  return (
    <View style={localStyles.emptyBox}>
      <Ionicons name={icon} size={30} color={UI.muted} />
      <Text style={localStyles.emptyTitle}>{title}</Text>
      <Text style={localStyles.emptyText}>{text}</Text>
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

  messageBox: {
    borderWidth: 1,
    borderColor: '#BCEBD1',
    backgroundColor: UI.softGreen,
    borderRadius: 14,
    padding: 11,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  messageText: {
    flex: 1,
    color: UI.navy,
    fontWeight: '800',
    fontSize: 12,
    marginLeft: 8,
    lineHeight: 17,
  },

  cardTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  sectionTitle: {
    color: UI.navy,
    fontSize: 16,
    fontWeight: '900',
  },

  subTitle: {
    color: UI.muted,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 4,
    lineHeight: 18,
  },

  refreshButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: UI.softGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },

  actionGrid: {
    flexDirection: 'row',
    marginTop: 14,
  },

  actionTile: {
    flex: 1,
    minHeight: 102,
    borderWidth: 1,
    borderColor: UI.line,
    borderRadius: 16,
    backgroundColor: UI.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    padding: 8,
  },

  actionIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },

  actionTitle: {
    color: UI.navy,
    fontSize: 12,
    fontWeight: '900',
    textAlign: 'center',
  },

  actionTextSmall: {
    color: UI.muted,
    fontSize: 10,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 3,
  },

  outlineButton: {
    minHeight: 42,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: UI.blue,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  outlineButtonText: {
    fontSize: 12,
    fontWeight: '900',
    marginLeft: 6,
  },

  summaryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 12,
  },

  miniInfo: {
    width: '50%',
    padding: 6,
  },

  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },

  miniLabel: {
    color: UI.muted,
    fontSize: 11,
    fontWeight: '800',
  },

  miniValue: {
    fontSize: 12,
    fontWeight: '900',
    marginTop: 2,
    lineHeight: 17,
  },

  fileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: UI.line,
    borderRadius: 18,
    padding: 12,
    backgroundColor: UI.white,
    marginTop: 12,
  },

  selectedFileCard: {
    borderColor: UI.green,
    backgroundColor: UI.softGreen,
  },

  assignedFileIcon: {
    width: 52,
    height: 52,
    borderRadius: 17,
    backgroundColor: UI.softBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  completedFileIcon: {
    width: 52,
    height: 52,
    borderRadius: 17,
    backgroundColor: UI.softGreen,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  fileInfo: {
    flex: 1,
  },

  fileName: {
    color: UI.navy,
    fontSize: 13,
    fontWeight: '900',
    lineHeight: 18,
  },

  fileMeta: {
    color: UI.muted,
    fontSize: 11,
    fontWeight: '700',
    marginTop: 4,
  },

  remarksPreview: {
    color: UI.muted,
    fontSize: 11,
    fontWeight: '700',
    marginTop: 5,
    lineHeight: 16,
  },

  label: {
    color: UI.navy,
    fontSize: 12,
    fontWeight: '900',
    marginTop: 14,
    marginBottom: 7,
  },

  input: {
    minHeight: 46,
    borderWidth: 1,
    borderColor: UI.line,
    borderRadius: 14,
    backgroundColor: UI.white,
    paddingHorizontal: 12,
    color: UI.navy,
    fontWeight: '800',
  },

  remarksInput: {
    minHeight: 92,
    borderWidth: 1,
    borderColor: UI.line,
    borderRadius: 14,
    backgroundColor: UI.white,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: UI.navy,
    fontWeight: '700',
    lineHeight: 18,
  },

  submitButton: {
    minHeight: 48,
    borderRadius: 15,
    backgroundColor: UI.green,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginTop: 14,
  },

  submitButtonText: {
    color: UI.white,
    fontSize: 14,
    fontWeight: '900',
    marginLeft: 8,
  },

  disabledButton: {
    opacity: 0.65,
  },

  calendarButton: {
    width: 42,
    height: 42,
    borderRadius: 18,
    backgroundColor: UI.green,
    alignItems: 'center',
    justifyContent: 'center',
  },

  calendarWrap: {
    marginTop: 16,
    borderTopWidth: 1,
    borderTopColor: UI.line,
    paddingTop: 14,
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
  },

  monthTitle: {
    color: UI.navy,
    fontSize: 15,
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

  historyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
    marginBottom: 8,
  },

  historyTitle: {
    flex: 1,
    color: UI.navy,
    fontSize: 13,
    fontWeight: '900',
  },

  countPill: {
    minWidth: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: UI.softGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },

  countPillText: {
    color: UI.green,
    fontWeight: '900',
  },

  submissionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: UI.line,
    borderRadius: 16,
    padding: 12,
    marginBottom: 10,
    backgroundColor: UI.white,
  },

  submissionIcon: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: UI.softGreen,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  pageHero: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  pageHeroIcon: {
    width: 58,
    height: 58,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  pageHeroInfo: {
    flex: 1,
  },

  pageHeroTitle: {
    color: UI.navy,
    fontSize: 17,
    fontWeight: '900',
  },

  pageHeroText: {
    color: UI.muted,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 4,
    lineHeight: 18,
  },

  optionRow: {
    paddingBottom: 6,
  },

  optionChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: UI.line,
    marginRight: 8,
  },

  optionChipActive: {
    backgroundColor: UI.green,
    borderColor: UI.green,
  },

  optionText: {
    color: UI.navy,
    fontSize: 12,
    fontWeight: '900',
  },

  optionTextActive: {
    color: UI.white,
  },

  sendToRow: {
    flexDirection: 'row',
    marginBottom: 4,
  },

  sendToButton: {
    flex: 1,
    minHeight: 46,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: UI.line,
    backgroundColor: UI.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },

  sendToButtonActive: {
    borderColor: UI.green,
    backgroundColor: UI.softGreen,
  },

  sendToText: {
    color: UI.navy,
    fontSize: 12,
    fontWeight: '900',
    marginLeft: 6,
  },

  sendToTextActive: {
    color: UI.green,
  },

  historyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: UI.line,
    borderRadius: 16,
    padding: 12,
    marginTop: 10,
    backgroundColor: UI.white,
  },

  historyIcon: {
    width: 46,
    height: 46,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  statusPill: {
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 999,
    marginLeft: 8,
  },

  statusText: {
    fontSize: 10,
    fontWeight: '900',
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

  footerNote: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: UI.softGreen,
    borderWidth: 1,
    borderColor: '#BCEBD1',
    borderRadius: 18,
    padding: 14,
    marginBottom: 16,
  },

  footerInfo: {
    flex: 1,
    marginLeft: 10,
  },

  footerTitle: {
    color: UI.navy,
    fontSize: 13,
    fontWeight: '900',
  },

  footerText: {
    color: UI.muted,
    fontSize: 11.5,
    fontWeight: '700',
    marginTop: 3,
    lineHeight: 17,
  },
});