

import React, { useCallback, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Linking,
  Platform,
  TextInput,
  ScrollView,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';

import { useApp } from '../../context/AppContext';

import {
  ManagerScreen,
  Card,
  Avatar,
  SectionTitle,
  COLORS,
} from './MMCommon';

const STORAGE_KEYS = {
  PDF_WORK: 'MM_PDF_WORK_ASSIGNMENTS',
  DAILY_UPLOADS: 'MM_DAILY_EMPLOYEE_PDF_UPLOADS',
  EXECUTIVE_SUBMISSIONS: 'ME_SUBMITTED_COMPLETED_WORKS',
  REVIEWS: 'MM_SUBMITTED_WORK_REVIEWS',
  MANAGER_NOTIFICATIONS: 'MM_MANAGER_NOTIFICATIONS',
  EXECUTIVE_NOTIFICATIONS: 'MM_EXECUTIVE_NOTIFICATIONS',
};

const EMPLOYEE_UPLOAD_KEYS = [
  'MM_DAILY_EMPLOYEE_PDF_UPLOADS',
  'MM_EXECUTIVE_DAILY_WORK_UPLOADS',
  'ME_DAILY_EMPLOYEE_PDF_UPLOADS',
  'ME_DAILY_WORK_PDF_UPLOADS',
  'ME_SUBMITTED_COMPLETED_WORKS',
  'EMPLOYEE_DAILY_WORK_PDFS',
  'EMPLOYEE_DAILY_PDF_UPLOADS',
  'DAILY_EMPLOYEE_PDF_UPLOADS',
  'MARKETING_EXECUTIVE_DAILY_UPLOADS',
];

const EXECUTIVE_NOTIFICATION_KEYS = [
  'MM_EXECUTIVE_NOTIFICATIONS',
  'ME_EXECUTIVE_NOTIFICATIONS',
  'ME_NOTIFICATIONS',
  'MARKETING_EXECUTIVE_NOTIFICATIONS',
];

const FILTERS = ['All', 'Pending', 'Reviewed', 'Approved', 'Changes'];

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
        value.fileName ||
        value.title ||
        value.label ||
        value.employeeId ||
        value.id,
      fallback
    );
  }

  return String(value);
}

function pad(value) {
  return String(value).padStart(2, '0');
}

function makeDateKey(dateValue = new Date()) {
  const date = dateValue instanceof Date ? dateValue : new Date(dateValue);

  if (Number.isNaN(date.getTime())) {
    const now = new Date();

    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(
      now.getDate()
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
  if (!date) return String(dateKey || '-');

  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function formatMonthLabel(date) {
  return date.toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric',
  });
}

function formatTime(value) {
  const date = safeDate(value);
  if (!date) return '-';

  return date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function formatDateTime(value) {
  const date = safeDate(value);
  if (!date) return '-';

  return `${formatDateLabel(makeDateKey(date))} • ${formatTime(date)}`;
}

function formatFileSize(size) {
  const value = Number(size || 0);

  if (!value) return 'PDF';
  if (value < 1024) return `${value} B`;
  if (value < 1024 * 1024) return `${Math.round(value / 1024)} KB`;

  return `${(value / (1024 * 1024)).toFixed(1)} MB`;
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

function extractArrayPayload(parsed) {
  if (Array.isArray(parsed)) return parsed;

  if (!parsed || typeof parsed !== 'object') return [];

  const possibleArrays = [
    parsed.uploads,
    parsed.dailyUploads,
    parsed.pdfs,
    parsed.files,
    parsed.items,
    parsed.data,
    parsed.records,
    parsed.documents,
    parsed.assignments,
    parsed.submissions,
    parsed.tasks,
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

async function writeJsonArray(key, rows) {
  try {
    await AsyncStorage.setItem(
      key,
      JSON.stringify(Array.isArray(rows) ? rows : [])
    );
  } catch (error) {
    // Silent fail to avoid UI crash.
  }
}

async function readReviewMap() {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEYS.REVIEWS);

    if (!raw) return {};

    const parsed = JSON.parse(raw);

    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? parsed
      : {};
  } catch (error) {
    return {};
  }
}

async function writeReviewMap(map) {
  try {
    await AsyncStorage.setItem(
      STORAGE_KEYS.REVIEWS,
      JSON.stringify(map || {})
    );
  } catch (error) {
    // Silent fail.
  }
}

function getUploadUri(item = {}) {
  const pdf =
    item.pdf && typeof item.pdf === 'object'
      ? item.pdf
      : {};

  const file =
    item.file && typeof item.file === 'object'
      ? item.file
      : {};

  const document =
    item.document && typeof item.document === 'object'
      ? item.document
      : {};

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

  const pdf =
    item.pdf && typeof item.pdf === 'object'
      ? item.pdf
      : {};

  const file =
    item.file && typeof item.file === 'object'
      ? item.file
      : {};

  const document =
    item.document && typeof item.document === 'object'
      ? item.document
      : {};

  return cleanText(
    item.fileName ||
      item.submittedFile ||
      item.submittedFileName ||
      item.completedPdf ||
      item.name ||
      item.pdfName ||
      item.documentName ||
      item.title ||
      pdf.name ||
      pdf.fileName ||
      file.name ||
      file.fileName ||
      document.name ||
      document.fileName ||
      uriName,
    'daily-work.pdf'
  );
}

function getReviewKey(item = {}) {
  const primaryId = cleanText(
    item.taskKey ||
      item.taskId ||
      item.assignmentId ||
      item.workId ||
      item.id ||
      item.submissionId ||
      item.uploadId ||
      item.fileId ||
      item.title,
    ''
  );

  const employeeId = cleanText(
    item.employeeId ||
      item.executiveId ||
      item.staffId ||
      item.uploadedById,
    ''
  );

  const uri = cleanText(item.uri || item.fileUri || item.pdfUri, '');
  const fileName = cleanText(item.fileName || item.submittedFile, '');

  return [
    primaryId || 'NO_ID',
    employeeId || 'EMP',
    item.dateKey || 'DATE',
    uri || fileName || 'PDF',
  ].join('|');
}

function getBaseReviewStatus(status) {
  const value = String(status || '').toLowerCase();

  if (value.includes('approved')) return 'Approved';
  if (value.includes('changes')) return 'Changes Requested';
  if (value.includes('reviewed')) return 'Reviewed';

  return 'Pending Review';
}

function isPendingReview(status) {
  const value = String(status || '').toLowerCase();

  return (
    value.includes('pending') ||
    value.includes('uploaded') ||
    value.includes('submitted') ||
    value.includes('review')
  );
}

function isReviewed(status) {
  const value = String(status || '').toLowerCase();

  return (
    value.includes('approved') ||
    value.includes('changes') ||
    value === 'reviewed'
  );
}

function applyFilter(item, filter) {
  const status = String(item.reviewStatus || '').toLowerCase();

  if (filter === 'All') return true;
  if (filter === 'Pending') return isPendingReview(status) && !isReviewed(status);
  if (filter === 'Reviewed') return isReviewed(status);
  if (filter === 'Approved') return status.includes('approved');
  if (filter === 'Changes') return status.includes('changes');

  return true;
}

function statusStyle(status) {
  const value = String(status || '').toLowerCase();

  if (value.includes('approved')) {
    return {
      bg: COLORS.softGreen || '#EAF8F0',
      color: COLORS.green,
      icon: 'checkmark-circle',
    };
  }

  if (value.includes('changes')) {
    return {
      bg: COLORS.softRed || '#FDECEC',
      color: COLORS.red || '#D92D20',
      icon: 'chatbubble-ellipses',
    };
  }

  if (value.includes('reviewed')) {
    return {
      bg: COLORS.softBlue || '#EAF4FF',
      color: COLORS.blue || '#0C65A8',
      icon: 'eye',
    };
  }

  return {
    bg: COLORS.softOrange || '#FFF4E5',
    color: COLORS.orange || '#F57C00',
    icon: 'time',
  };
}

function looksLikePdfSubmission(item, sourceKey) {
  const uri = getUploadUri(item);
  const fileName = getUploadFileName(item);
  const mimeType = String(item?.mimeType || item?.type || '').toLowerCase();
  const key = String(sourceKey || '').toLowerCase();
  const status = String(item?.status || item?.reviewStatus || '').toLowerCase();

  const isPdf =
    fileName.toLowerCase().endsWith('.pdf') ||
    mimeType.includes('pdf') ||
    String(uri).toLowerCase().includes('.pdf');

  const isUploadKey =
    key.includes('daily') ||
    key.includes('upload') ||
    key.includes('work') ||
    key.includes('pdf') ||
    key.includes('submitted') ||
    key.includes('submission');

  const isSubmission =
    Boolean(item?.uploadedAt) ||
    Boolean(item?.submittedAt) ||
    Boolean(item?.fileUri) ||
    Boolean(item?.pdfUri) ||
    Boolean(item?.submittedFile) ||
    Boolean(item?.completedPdf) ||
    status.includes('uploaded') ||
    status.includes('submitted') ||
    status.includes('completed') ||
    status.includes('approved') ||
    status.includes('changes');

  return Boolean(uri) && isPdf && isSubmission && (isUploadKey || Boolean(uri));
}

function normalizeUploadSubmission(
  item = {},
  index = 0,
  sourceKey = STORAGE_KEYS.DAILY_UPLOADS
) {
  const uri = getUploadUri(item);
  const fileName = getUploadFileName(item);

  const uploadedAt =
    item.uploadedAt ||
    item.submittedAt ||
    item.createdAt ||
    item.updatedAt ||
    item.time ||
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

  const employeeId = cleanText(
    item.employeeId ||
      item.executiveId ||
      item.staffId ||
      item.uploadedById ||
      item.userId ||
      item.assignedTo ||
      item.assignedEmployeeId,
    'EMP'
  );

  const employeeName = cleanText(
    item.employeeName ||
      item.executiveName ||
      item.uploadedBy ||
      item.uploadedByName ||
      item.name ||
      item.userName ||
      item.assignedEmployeeName,
    'Employee'
  );

  const employeeEmail = cleanText(
    item.email ||
      item.employeeEmail ||
      item.executiveEmail ||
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

  const id = cleanText(
    item.id || item.uploadId || item.fileId || item.submissionId,
    `${employeeId}-${dateKey}-${index}-${fileName}`
  );
  const reviewKey = getReviewKey({
    ...item,
    id,
    dateKey,
    uploadedAt,
    uri,
    fileName,
    employeeId,
  });

  const normalized = {
    ...item,

    id: reviewKey,
    uploadId: reviewKey,
    submissionId: reviewKey,

    taskId: item.taskId || item.workId || item.assignmentId || '',
    workId: item.workId || item.taskId || item.assignmentId || '',
    assignmentId: item.assignmentId || item.taskId || item.workId || '',
    taskKey: cleanText(item.taskKey, ''),

    employeeId,
    executiveId: employeeId,
    staffId: item.staffId || employeeId,

    employeeName,
    executiveName: employeeName,
    employeeRole: cleanText(
      item.employeeRole || item.role || item.designation,
      'Marketing Executive'
    ),

    email: employeeEmail,
    employeeEmail,
    phone: employeePhone,
    employeePhone,

    title: cleanText(
      item.title || item.workTitle || item.taskTitle || item.description,
      'Daily Work PDF'
    ),

    remarks: cleanText(item.remarks || item.description || item.note || item.message, ''),

    dateKey,
    workDate: dateKey,

    fileName,
    fileSize: item.fileSize || item.size || item.pdfSize || item.pdf?.size || 0,
    size: item.size || item.fileSize || item.pdfSize || item.pdf?.size || 0,
    mimeType: item.mimeType || item.type || 'application/pdf',

    uri,
    fileUri: item.fileUri || uri,
    pdfUri: item.pdfUri || uri,
    originalUri: item.originalUri || item.originalFileUri || '',

    uploadedAt,
    submittedAt: item.submittedAt || uploadedAt,

    reviewStatus: getBaseReviewStatus(
      item.reviewStatus || item.managerStatus || item.status
    ),

    reviewedAt: item.reviewedAt || '',
    managerNote: item.managerNote || '',
    sourceKey,
  };

  normalized.reviewKey = reviewKey;
  return normalized;
}

function normalizeAssignmentSubmission(item = {}, index = 0) {
  const submittedAt =
    item.submittedAt ||
    item.uploadedAt ||
    item.completedAt ||
    item.createdAt ||
    new Date().toISOString();

  return normalizeUploadSubmission(
    {
      ...item,
      uploadedAt: submittedAt,
      employeeId: item.executiveId || item.employeeId || item.staffId,
      employeeName:
        item.executive ||
        item.executiveName ||
        item.employeeName ||
        item.assignedToName ||
        item.assignedEmployeeName ||
        item.name,
      fileName: getUploadFileName(item),
      uri: getUploadUri(item),
      title: item.title || item.taskTitle || 'Submitted Work',
    },
    index,
    STORAGE_KEYS.PDF_WORK
  );
}

async function readEmployeeSubmissions() {
  try {
    const allKeys = await AsyncStorage.getAllKeys();

    const dynamicKeys = allKeys.filter(key => {
      const value = String(key || '').toLowerCase();

      return (
        value.includes('daily') ||
        value.includes('upload') ||
        value.includes('work') ||
        value.includes('submitted') ||
        value.includes('submission') ||
        value.includes('employee_pdf')
      );
    });

    const finalKeys = Array.from(
      new Set([...EMPLOYEE_UPLOAD_KEYS, ...dynamicKeys])
    );

    const entries = await AsyncStorage.multiGet(finalKeys);
    const merged = [];

    entries.forEach(([key, raw]) => {
      if (!raw) return;

      try {
        const parsed = JSON.parse(raw);
        const array = extractArrayPayload(parsed);

        array.forEach((item, index) => {
          if (looksLikePdfSubmission(item, key)) {
            merged.push(normalizeUploadSubmission(item, index, key));
          }
        });
      } catch (error) {
        // Ignore wrong local-storage data.
      }
    });

    const assignmentRows = await readJsonArray(STORAGE_KEYS.PDF_WORK);

    assignmentRows.forEach((item, index) => {
      if (looksLikePdfSubmission(item, STORAGE_KEYS.PDF_WORK)) {
        merged.push(normalizeAssignmentSubmission(item, index));
      }
    });

    const uniqueMap = new Map();

    merged.forEach(item => {
      if (!uniqueMap.has(item.reviewKey)) {
        uniqueMap.set(item.reviewKey, item);
      } else {
        uniqueMap.set(item.reviewKey, {
          ...uniqueMap.get(item.reviewKey),
          ...item,
        });
      }
    });

    return Array.from(uniqueMap.values()).sort((a, b) => {
      const first = safeDate(a.uploadedAt)?.getTime() || 0;
      const second = safeDate(b.uploadedAt)?.getTime() || 0;

      return second - first;
    });
  } catch (error) {
    return [];
  }
}

function sameSubmittedRecord(normalized, item) {
  return (
    normalized.reviewKey === item.reviewKey ||
    (!!item.taskKey && item.taskKey === normalized.taskKey) ||
    (!!item.taskId && item.taskId === normalized.taskId) ||
    (!!item.assignmentId && item.assignmentId === normalized.assignmentId) ||
    (!!item.workId && item.workId === normalized.workId) ||
    (!!item.id && item.id === normalized.id) ||
    (!!item.uploadId && item.uploadId === normalized.uploadId) ||
    (!!item.submissionId && item.submissionId === normalized.submissionId) ||
    (!!item.uri && item.uri === normalized.uri)
  );
}

async function updateSubmittedWorkInStorage(item, nextStatus, noteText) {
  const updatedAt = new Date().toISOString();
  const sourceKeys = Array.from(
    new Set([
      item.sourceKey,
      STORAGE_KEYS.DAILY_UPLOADS,
      STORAGE_KEYS.EXECUTIVE_SUBMISSIONS,
      STORAGE_KEYS.PDF_WORK,
      ...EMPLOYEE_UPLOAD_KEYS,
    ].filter(Boolean))
  );

  for (const key of sourceKeys) {
    const rows = await readJsonArray(key);

    if (!rows.length) continue;

    let found = false;

    const updatedRows = rows.map((row, index) => {
      const normalized =
        key === STORAGE_KEYS.PDF_WORK
          ? normalizeAssignmentSubmission(row, index)
          : normalizeUploadSubmission(row, index, key);

      if (!sameSubmittedRecord(normalized, item)) return row;

      found = true;

      return {
        ...row,
        reviewStatus: nextStatus,
        managerStatus: nextStatus,
        managerNote: noteText || '',
        reviewedAt: updatedAt,
        status:
          nextStatus === 'Approved'
            ? 'Approved'
            : nextStatus === 'Changes Requested'
              ? 'Needs Changes'
              : 'Reviewed',
      };
    });

    if (found) {
      await writeJsonArray(key, updatedRows);
    }
  }
}

async function addReviewNotifications(item, nextStatus) {
  const createdAt = new Date().toISOString();

  const executiveNotification = {
    id: `ME-REVIEW-${item.id}-${Date.now()}`,
    title: `Work ${nextStatus}`,
    message: `${item.fileName} was marked as ${nextStatus} by Marketing Manager.`,
    category: 'Work Review',
    relatedId: item.id,
    relatedType: 'SUBMITTED_WORK',
    executiveId: item.employeeId,
    employeeId: item.employeeId,
    employeeName: item.employeeName,
    executiveName: item.employeeName,
    email: item.email,
    phone: item.phone,
    route: 'MESubmissionHistory',
    read: false,
    icon:
      nextStatus === 'Approved'
        ? 'checkmark-circle-outline'
        : nextStatus === 'Changes Requested'
          ? 'chatbubble-ellipses-outline'
          : 'eye-outline',
    createdAt,
  };

  const managerNotification = {
    id: `MM-REVIEW-${item.id}-${Date.now()}`,
    title: `Submitted Work ${nextStatus}`,
    message: `${item.employeeName} work ${item.fileName} marked as ${nextStatus}.`,
    category: 'Work Review',
    relatedId: item.id,
    relatedType: 'SUBMITTED_WORK',
    route: 'MMSubmittedWorkReview',
    read: true,
    icon: executiveNotification.icon,
    createdAt,
  };

  for (const key of EXECUTIVE_NOTIFICATION_KEYS) {
    const oldExecutiveNotifications = await readJsonArray(key);

    await writeJsonArray(key, [
      executiveNotification,
      ...oldExecutiveNotifications,
    ]);
  }

  const oldManagerNotifications = await readJsonArray(
    STORAGE_KEYS.MANAGER_NOTIFICATIONS
  );

  await writeJsonArray(STORAGE_KEYS.MANAGER_NOTIFICATIONS, [
    managerNotification,
    ...oldManagerNotifications,
  ]);
}

async function openUrl(uri, setToast) {
  try {
    const supported = await Linking.canOpenURL(uri);

    if (!supported) {
      setToast('Unable to open this PDF.');
      return false;
    }

    await Linking.openURL(uri);
    return true;
  } catch (error) {
    setToast('Unable to open this PDF.');
    return false;
  }
}

export default function MMSubmittedWorkReviewScreen({ navigation }) {
  const app = useApp();
  const toastTimerRef = useRef(null);

  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedDateKey, setSelectedDateKey] = useState(getTodayKey());
  const [visibleMonth, setVisibleMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [storageSubmissions, setStorageSubmissions] = useState([]);
  const [reviewMap, setReviewMap] = useState({});
  const [selected, setSelected] = useState(null);
  const [reviewNote, setReviewNote] = useState('');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState('');

  const loadData = useCallback(async () => {
    setLoading(true);

    try {
      const [storedSubmissions, storedReviews] = await Promise.all([
        readEmployeeSubmissions(),
        readReviewMap(),
      ]);

      setStorageSubmissions(storedSubmissions);
      setReviewMap(storedReviews);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();

      return () => {
        if (toastTimerRef.current) {
          clearTimeout(toastTimerRef.current);
          toastTimerRef.current = null;
        }
      };
    }, [loadData])
  );

  const reviewedSubmissions = useMemo(() => {
    const contextSubmittedWorks = Array.isArray(app?.submittedWorks)
      ? app.submittedWorks
      : [];
    const contextDailyUploads = Array.isArray(app?.dailyUploads)
      ? app.dailyUploads
      : [];

    const contextRows = [...contextSubmittedWorks, ...contextDailyUploads]
      .filter(item => looksLikePdfSubmission(item, 'CONTEXT_SUBMISSIONS'))
      .map((item, index) =>
        normalizeUploadSubmission(item, index, 'CONTEXT_SUBMISSIONS')
      );

    const map = new Map();

    [...contextRows, ...storageSubmissions].forEach(item => {
      const review = reviewMap[item.reviewKey];

      const finalItem = review
        ? {
            ...item,
            reviewStatus: review.status || item.reviewStatus,
            reviewedAt: review.reviewedAt || item.reviewedAt,
            managerNote: review.managerNote || item.managerNote || '',
          }
        : item;

      if (!map.has(finalItem.reviewKey)) {
        map.set(finalItem.reviewKey, finalItem);
      } else {
        map.set(finalItem.reviewKey, {
          ...map.get(finalItem.reviewKey),
          ...finalItem,
        });
      }
    });

    return Array.from(map.values()).sort((a, b) => {
      const first = safeDate(a.uploadedAt)?.getTime() || 0;
      const second = safeDate(b.uploadedAt)?.getTime() || 0;
      return second - first;
    });
  }, [app?.dailyUploads, app?.submittedWorks, reviewMap, storageSubmissions]);

  const selectedDateSubmissions = useMemo(() => {
    return reviewedSubmissions.filter(item => item.dateKey === selectedDateKey);
  }, [reviewedSubmissions, selectedDateKey]);

  const filteredSubmissions = useMemo(() => {
    return selectedDateSubmissions.filter(item => applyFilter(item, activeFilter));
  }, [activeFilter, selectedDateSubmissions]);

  React.useEffect(() => {
    setSelected(current => {
      if (current) {
        const latest = filteredSubmissions.find(
          item => item.reviewKey === current.reviewKey
        );

        if (latest) {
          setReviewNote(latest.managerNote || '');
          return latest;
        }
      }

      setReviewNote(filteredSubmissions[0]?.managerNote || '');
      return filteredSubmissions[0] || null;
    });
  }, [filteredSubmissions]);

  const calendarDays = useMemo(
    () => buildCalendarDays(visibleMonth),
    [visibleMonth]
  );

  const uploadCountByDate = useMemo(() => {
    return reviewedSubmissions.reduce((acc, item) => {
      if (!item.dateKey) return acc;

      acc[item.dateKey] = (acc[item.dateKey] || 0) + 1;
      return acc;
    }, {});
  }, [reviewedSubmissions]);

  function getFilterCount(filter) {
    return selectedDateSubmissions.filter(item => applyFilter(item, filter)).length;
  }

  function showToast(text) {
    setToast(text);

    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }

    toastTimerRef.current = setTimeout(() => {
      setToast('');
      toastTimerRef.current = null;
    }, 1800);
  }

  function changeMonth(step) {
    setVisibleMonth(current => {
      const nextMonth = new Date(
        current.getFullYear(),
        current.getMonth() + step,
        1
      );

      setSelectedDateKey(makeDateKey(nextMonth));
      return nextMonth;
    });
  }

  function goToday() {
    const now = new Date();

    setSelectedDateKey(makeDateKey(now));
    setVisibleMonth(new Date(now.getFullYear(), now.getMonth(), 1));
  }

  async function handleOpenPdf(item) {
    const possibleUris = [
      item?.uri,
      item?.fileUri,
      item?.pdfUri,
      item?.originalUri,
      item?.downloadUrl,
      item?.fileUrl,
      item?.url,
    ]
      .map(value => cleanText(value, ''))
      .filter(Boolean);

    if (possibleUris.length === 0) {
      showToast('This submitted work has no PDF file path.');
      return;
    }

    try {
      let uri = possibleUris[0];

      if (Platform.OS === 'web') {
        await openUrl(uri, showToast);
        return;
      }

      const isRemote = /^https?:\/\//i.test(uri);

      if (isRemote) {
        await openUrl(uri, showToast);
        return;
      }

      if (String(uri).startsWith('file://')) {
        const fileInfo = await FileSystem.getInfoAsync(uri);

        if (!fileInfo.exists) {
          const fallbackUri = possibleUris.find(value => value !== uri);

          if (fallbackUri) {
            uri = fallbackUri;
          } else {
            showToast('This PDF is not available on this device.');
            return;
          }
        }
      }

      const canShare = await Sharing.isAvailableAsync();

      if (canShare) {
        await Sharing.shareAsync(uri, {
          mimeType: 'application/pdf',
          dialogTitle: 'Open Submitted Work PDF',
          UTI: 'com.adobe.pdf',
        });
        return;
      }

      await openUrl(uri, showToast);
    } catch (error) {
      showToast('Unable to open this PDF.');
    }
  }

  async function updateReviewStatus(item, nextStatus) {
    if (!item) return;

    const now = new Date().toISOString();
    const key = item.reviewKey;
    const noteText = reviewNote.trim();

    const updatedReviewMap = {
      ...reviewMap,
      [key]: {
        status: nextStatus,
        reviewedAt: now,
        employeeId: item.employeeId,
        employeeName: item.employeeName,
        fileName: item.fileName,
        dateKey: item.dateKey,
        managerNote: noteText,
      },
    };

    await writeReviewMap(updatedReviewMap);
    await updateSubmittedWorkInStorage(item, nextStatus, noteText);
    await addReviewNotifications(item, nextStatus);

    if (app?.updateSubmittedWorkReview) {
      await app.updateSubmittedWorkReview(item.id, {
        ...item,
        reviewStatus: nextStatus,
        reviewedAt: now,
        managerNote: noteText,
      });
    }

    if (app?.addNotification) {
      await app.addNotification({
        id: `MM-REVIEW-${item.id}-${Date.now()}`,
        title: `Submitted Work ${nextStatus}`,
        message: `${item.employeeName} work ${item.fileName} marked as ${nextStatus}.`,
        category: 'Work Review',
        relatedId: item.id,
        relatedType: 'SUBMITTED_WORK',
        route: 'MMSubmittedWorkReview',
        read: true,
        createdAt: now,
        icon:
          nextStatus === 'Approved'
            ? 'checkmark-circle-outline'
            : nextStatus === 'Changes Requested'
              ? 'chatbubble-ellipses-outline'
              : 'eye-outline',
      });
    }

    setReviewMap(updatedReviewMap);

    const updatedSelected = {
      ...item,
      reviewStatus: nextStatus,
      reviewedAt: now,
      managerNote: noteText,
    };

    setSelected(updatedSelected);
    setReviewNote(noteText);
    showToast(`Work marked as ${nextStatus}.`);
    loadData();
  }

  return (
    <ManagerScreen
      navigation={navigation}
      title="Submitted Work Review"
      subtitle="Open executive submitted PDFs and verify completed work."
      active="Work"
    >
      {!!toast ? (
        <View style={localStyles.toastBox}>
          <Ionicons name="information-circle-outline" size={18} color={COLORS.green} />
          <Text style={localStyles.toastText}>{toast}</Text>
        </View>
      ) : null}

      <Card>
        <View style={localStyles.calendarHeader}>
          <TouchableOpacity
            activeOpacity={0.85}
            style={localStyles.monthButton}
            onPress={() => changeMonth(-1)}
          >
            <Ionicons name="chevron-back" size={18} color={COLORS.navy} />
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
            <Ionicons name="chevron-forward" size={18} color={COLORS.navy} />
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

            const selectedDay = selectedDateKey === item.key;
            const today = getTodayKey() === item.key;
            const count = uploadCountByDate[item.key] || 0;

            return (
              <TouchableOpacity
                key={item.key}
                activeOpacity={0.85}
                style={[
                  localStyles.dateCell,
                  selectedDay && localStyles.dateCellSelected,
                  today && !selectedDay && localStyles.dateCellToday,
                ]}
                onPress={() => setSelectedDateKey(item.key)}
              >
                <Text
                  style={[
                    localStyles.dateText,
                    selectedDay && localStyles.dateTextSelected,
                  ]}
                >
                  {item.day}
                </Text>

                {count > 0 ? (
                  <View
                    style={[
                      localStyles.dateCountDot,
                      selectedDay && localStyles.dateCountDotSelected,
                    ]}
                  >
                    <Text
                      style={[
                        localStyles.dateCountText,
                        selectedDay && localStyles.dateCountTextSelected,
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

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={localStyles.filterScroll}
      >
        {FILTERS.map(filter => {
          const active = activeFilter === filter;
          const count = getFilterCount(filter);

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
                {filter} ({count})
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <Card>
        <View style={localStyles.cardTitleRow}>
          <SectionTitle title={`Work on ${formatDateLabel(selectedDateKey)}`} />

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

        {filteredSubmissions.length === 0 ? (
          <EmptyState
            icon="document-text-outline"
            title="No submitted work"
            text="Executive submitted PDF work will appear here date-wise. Select previous dates also to view old work."
          />
        ) : (
          filteredSubmissions.map(item => {
            const active = selected?.reviewKey === item.reviewKey;

            return (
              <TouchableOpacity
                key={item.reviewKey}
                activeOpacity={0.88}
                onPress={() => {
                  setSelected(item);
                  setReviewNote(item.managerNote || '');
                }}
                style={[
                  localStyles.submissionCard,
                  active && localStyles.submissionCardActive,
                ]}
              >
                <Avatar
                  label={String(item.employeeName || 'E').charAt(0).toUpperCase()}
                  size={38}
                />

                <View style={localStyles.submissionInfo}>
                  <Text style={localStyles.employeeName} numberOfLines={1}>
                    {item.employeeName}
                  </Text>

                  <Text style={localStyles.workTitle} numberOfLines={1}>
                    {item.title}
                  </Text>

                  <Text style={localStyles.workMeta} numberOfLines={1}>
                    {item.fileName} • {formatFileSize(item.fileSize)}
                  </Text>

                  <Text style={localStyles.workDate} numberOfLines={1}>
                    Submitted: {formatDateTime(item.uploadedAt)}
                  </Text>
                </View>

                <StatusPill status={item.reviewStatus} />
              </TouchableOpacity>
            );
          })
        )}
      </Card>

      <Card>
        <SectionTitle title="Selected Submission" />

        {!selected ? (
          <EmptyState
            icon="reader-outline"
            title="No work selected"
            text="Select a submitted PDF from the list to open, approve, or request changes."
          />
        ) : (
          <>
            <View style={localStyles.selectedWrap}>
              <TouchableOpacity
                activeOpacity={0.9}
                style={localStyles.pdfPreview}
                onPress={() => handleOpenPdf(selected)}
              >
                <Ionicons
                  name="document-text"
                  size={46}
                  color={COLORS.blue || '#0C65A8'}
                />
                <Text style={localStyles.pdfPreviewText}>PDF</Text>
              </TouchableOpacity>

              <View style={localStyles.selectedInfo}>
                <Text style={localStyles.selectedFileName} numberOfLines={2}>
                  {selected.fileName}
                </Text>

                <InfoLine
                  icon="person-outline"
                  label="Submitted by"
                  value={selected.employeeName}
                />

                <InfoLine
                  icon="calendar-outline"
                  label="Work Date"
                  value={formatDateLabel(selected.dateKey)}
                />

                <InfoLine
                  icon="time-outline"
                  label="Submitted"
                  value={formatDateTime(selected.uploadedAt)}
                />

                <InfoLine
                  icon="shield-checkmark-outline"
                  label="Status"
                  value={selected.reviewStatus}
                />

                {selected.reviewedAt ? (
                  <InfoLine
                    icon="checkmark-done-outline"
                    label="Reviewed"
                    value={formatDateTime(selected.reviewedAt)}
                  />
                ) : null}
              </View>
            </View>

            <Text style={localStyles.noteLabel}>Manager Note</Text>

            <TextInput
              value={reviewNote}
              onChangeText={setReviewNote}
              placeholder="Add note for executive..."
              placeholderTextColor={COLORS.muted}
              multiline
              textAlignVertical="top"
              style={localStyles.noteInput}
            />
          </>
        )}
      </Card>

      {selected ? (
        <View style={localStyles.actionRow}>
          <TouchableOpacity
            activeOpacity={0.88}
            style={[localStyles.actionButton, localStyles.openAction]}
            onPress={() => handleOpenPdf(selected)}
          >
            <Ionicons
              name="document-text-outline"
              size={18}
              color={COLORS.blue || '#0C65A8'}
            />
            <Text style={[localStyles.actionText, { color: COLORS.blue || '#0C65A8' }]}>
              Open PDF
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.88}
            style={[localStyles.actionButton, localStyles.approveAction]}
            onPress={() => updateReviewStatus(selected, 'Approved')}
          >
            <Ionicons
              name="checkmark-circle-outline"
              size={18}
              color={COLORS.green}
            />
            <Text style={[localStyles.actionText, { color: COLORS.green }]}>
              Approve
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.88}
            style={[localStyles.actionButton, localStyles.changesAction]}
            onPress={() => updateReviewStatus(selected, 'Changes Requested')}
          >
            <Ionicons
              name="chatbubble-ellipses-outline"
              size={18}
              color={COLORS.red || '#D92D20'}
            />
            <Text style={[localStyles.actionText, { color: COLORS.red || '#D92D20' }]}>
              Changes
            </Text>
          </TouchableOpacity>
        </View>
      ) : null}
    </ManagerScreen>
  );
}

function StatusPill({ status }) {
  const color = statusStyle(status);

  return (
    <View style={[localStyles.statusPill, { backgroundColor: color.bg }]}>
      <Ionicons name={color.icon} size={13} color={color.color} />
      <Text style={[localStyles.statusText, { color: color.color }]}>
        {getBaseReviewStatus(status)}
      </Text>
    </View>
  );
}

function InfoLine({ icon, label, value }) {
  return (
    <View style={localStyles.infoLine}>
      <Ionicons name={icon} size={16} color={COLORS.muted} />

      <Text style={localStyles.infoLabel}>{label}</Text>

      <Text style={localStyles.infoValue} numberOfLines={2}>
        {value || '-'}
      </Text>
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
  toastBox: {
    borderWidth: 1,
    borderColor: '#BCEBD1',
    backgroundColor: COLORS.softGreen || '#EAF8F0',
    borderRadius: 14,
    padding: 11,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  toastText: {
    flex: 1,
    color: COLORS.navy,
    fontWeight: '800',
    fontSize: 12,
    marginLeft: 8,
    lineHeight: 17,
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
    borderColor: COLORS.line,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
  },

  monthCenter: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  monthTitle: {
    color: COLORS.navy,
    fontSize: 16,
    fontWeight: '900',
  },

  todayText: {
    color: COLORS.green,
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
    color: COLORS.muted,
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
    backgroundColor: COLORS.green,
  },

  dateCellToday: {
    borderWidth: 1,
    borderColor: COLORS.green,
    backgroundColor: COLORS.softGreen || '#EAF8F0',
  },

  dateText: {
    color: COLORS.navy,
    fontSize: 13,
    fontWeight: '900',
  },

  dateTextSelected: {
    color: COLORS.white,
  },

  dateCountDot: {
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    paddingHorizontal: 4,
    backgroundColor: COLORS.green,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 3,
  },

  dateCountDotSelected: {
    backgroundColor: COLORS.white,
  },

  dateCountText: {
    color: COLORS.white,
    fontSize: 9,
    fontWeight: '900',
  },

  dateCountTextSelected: {
    color: COLORS.green,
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
    borderColor: COLORS.line,
  },

  filterChipActive: {
    backgroundColor: COLORS.green,
    borderColor: COLORS.green,
  },

  filterText: {
    color: COLORS.navy,
    fontWeight: '900',
    fontSize: 12,
  },

  filterTextActive: {
    color: COLORS.white,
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

  submissionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.line,
    marginBottom: 10,
    backgroundColor: COLORS.white,
  },

  submissionCardActive: {
    borderWidth: 1.5,
    borderColor: COLORS.blue || '#0C65A8',
    backgroundColor: COLORS.softBlue || '#EAF4FF',
  },

  submissionInfo: {
    flex: 1,
    marginLeft: 10,
    paddingRight: 8,
  },

  employeeName: {
    color: COLORS.navy,
    fontWeight: '900',
    fontSize: 13,
  },

  workTitle: {
    color: COLORS.text || COLORS.navy,
    fontWeight: '800',
    fontSize: 12,
    marginTop: 2,
  },

  workMeta: {
    color: COLORS.muted,
    fontWeight: '700',
    fontSize: 11,
    marginTop: 3,
  },

  workDate: {
    color: COLORS.green,
    fontWeight: '800',
    fontSize: 10,
    marginTop: 3,
  },

  statusPill: {
    minHeight: 28,
    borderRadius: 14,
    paddingHorizontal: 9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    maxWidth: 122,
  },

  statusText: {
    fontSize: 10,
    fontWeight: '900',
    marginLeft: 4,
  },

  selectedWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },

  pdfPreview: {
    width: 96,
    height: 112,
    borderRadius: 18,
    backgroundColor: COLORS.softBlue || '#EAF4FF',
    borderWidth: 1,
    borderColor: '#CDE6FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },

  pdfPreviewText: {
    color: COLORS.blue || '#0C65A8',
    fontWeight: '900',
    marginTop: 2,
  },

  selectedInfo: {
    flex: 1,
  },

  selectedFileName: {
    color: COLORS.navy,
    fontWeight: '900',
    fontSize: 15,
    lineHeight: 20,
  },

  infoLine: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 9,
  },

  infoLabel: {
    color: COLORS.muted,
    fontWeight: '700',
    marginLeft: 7,
    width: 92,
    fontSize: 12,
  },

  infoValue: {
    color: COLORS.navy,
    fontWeight: '900',
    flex: 1,
    fontSize: 12,
    lineHeight: 17,
  },

  noteLabel: {
    color: COLORS.navy,
    fontSize: 13,
    fontWeight: '900',
    marginTop: 14,
    marginBottom: 7,
  },

  noteInput: {
    minHeight: 86,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 15,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: COLORS.navy,
    fontSize: 13,
    fontWeight: '700',
    backgroundColor: COLORS.white,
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
    backgroundColor: COLORS.white,
  },

  openAction: {
    borderColor: COLORS.blue || '#0C65A8',
    backgroundColor: COLORS.softBlue || '#EAF4FF',
  },

  approveAction: {
    borderColor: COLORS.green,
    backgroundColor: COLORS.softGreen || '#EAF8F0',
  },

  changesAction: {
    marginRight: 0,
    borderColor: COLORS.red || '#D92D20',
    backgroundColor: COLORS.softRed || '#FDECEC',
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
