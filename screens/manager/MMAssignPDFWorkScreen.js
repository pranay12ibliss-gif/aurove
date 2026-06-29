


import React, { useCallback, useMemo, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Modal,
  TextInput,
  StyleSheet,
  Platform,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { useApp } from '../../context/AppContext';

import {
  ManagerScreen,
  Card,
  Pill,
  COLORS,
  styles,
} from './MMCommon';

const STORAGE_KEYS = {
  EXECUTIVES: 'MM_EXECUTIVES',
  PDF_WORK: 'MM_PDF_WORK_ASSIGNMENTS',
  EXECUTIVE_NOTIFICATIONS: 'MM_EXECUTIVE_NOTIFICATIONS',
  MANAGER_NOTIFICATIONS: 'MM_MANAGER_NOTIFICATIONS',
};

const ASSIGNMENT_SAVE_KEYS = [
  'MM_PDF_WORK_ASSIGNMENTS',
  'ME_ASSIGNED_TASKS',
  'ME_PDF_WORK_ASSIGNMENTS',
  'EXECUTIVE_ASSIGNED_TASKS',
  'MARKETING_EXECUTIVE_ASSIGNED_TASKS',
  'DAILY_ASSIGNED_PDF_TASKS',
  'ASSIGNED_PDF_WORK',
];

const EXECUTIVE_NOTIFICATION_KEYS = [
  'MM_EXECUTIVE_NOTIFICATIONS',
  'ME_EXECUTIVE_NOTIFICATIONS',
  'ME_NOTIFICATIONS',
  'MARKETING_EXECUTIVE_NOTIFICATIONS',
];

const PRIORITIES = ['Low', 'Medium', 'High', 'Urgent'];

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

function safeDate(value) {
  if (!value) return null;

  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value;
  }

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function sanitizeFileName(name) {
  return String(name || 'assigned-work.pdf')
    .replace(/[^\w.\-]+/g, '_')
    .replace(/_+/g, '_');
}

function extractArrayPayload(parsed) {
  if (Array.isArray(parsed)) return parsed;

  if (!parsed || typeof parsed !== 'object') return [];

  const possibleArrays = [
    parsed.executives,
    parsed.employees,
    parsed.assignments,
    parsed.tasks,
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

async function writeJsonArray(key, rows) {
  try {
    await AsyncStorage.setItem(
      key,
      JSON.stringify(Array.isArray(rows) ? rows : [])
    );
  } catch (error) {
    // Avoid UI crash.
  }
}

async function copyPdfToPermanentStorage(uri, fileName) {
  try {
    if (Platform.OS === 'web') return uri;
    if (!FileSystem.documentDirectory) return uri;
    if (!uri || /^https?:\/\//i.test(uri)) return uri;

    const folder = `${FileSystem.documentDirectory}manager_assigned_pdfs/`;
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

function getExecutiveKey(item, index = 0) {
  return cleanText(
    item?.employeeId ||
      item?.id ||
      item?.executiveId ||
      item?.staffId ||
      item?.loginId ||
      item?.email ||
      item?.phone,
    `EXEC-${index}`
  );
}

function normalizeExecutive(item = {}, index = 0) {
  const id = getExecutiveKey(item, index);

  const name = cleanText(
    item.name ||
      item.employeeName ||
      item.fullName ||
      item.executiveName,
    'Unnamed Executive'
  );

  return {
    ...item,

    id,
    employeeId: cleanText(item.employeeId || id, id),
    executiveId: cleanText(item.executiveId || id, id),
    staffId: cleanText(item.staffId || id, id),
    loginId: cleanText(item.loginId || id, id),

    name,
    employeeName: cleanText(item.employeeName || name, name),
    executiveName: cleanText(item.executiveName || name, name),
    fullName: cleanText(item.fullName || name, name),

    role: 'Marketing Executive',
    department: 'Marketing Executive',
    designation: 'Marketing Executive',
    employeeRole: 'Marketing Executive',

    status: item.active === false ? 'Inactive' : cleanText(item.status, 'Active'),
    active: item.active !== false,

    phone: cleanText(item.phone || item.mobile, ''),
    mobile: cleanText(item.mobile || item.phone, ''),
    email: cleanText(item.email || item.employeeEmail, '').toLowerCase(),

    avatar: item.avatar || item.photo || '',
    photo: item.photo || item.avatar || '',
    createdAt: item.createdAt || '',
    updatedAt: item.updatedAt || '',
  };
}

function isMarketingExecutive(item) {
  const status = String(item?.status || '').toLowerCase();

  if (status === 'inactive' || item?.active === false) return false;

  const combined = String(
    [
      item?.role,
      item?.department,
      item?.designation,
      item?.employeeRole,
    ]
      .filter(Boolean)
      .join(' ')
  ).toLowerCase();

  return (
    combined.includes('marketing executive') ||
    (combined.includes('marketing') && combined.includes('executive'))
  );
}

function mergeUnique(rows, getKey) {
  const map = new Map();

  rows.filter(Boolean).forEach((item, index) => {
    const key = getKey(item, index);

    if (!key) return;

    if (!map.has(key)) {
      map.set(key, item);
    } else {
      map.set(key, {
        ...map.get(key),
        ...item,
      });
    }
  });

  return Array.from(map.values());
}

function getAssignmentKey(item, index = 0) {
  return cleanText(
    item?.id ||
      item?.taskId ||
      item?.assignmentId ||
      item?.workId ||
      item?.taskKey,
    `TASK-${index}`
  );
}

function getPdfName(item = {}) {
  const pdf = item.pdf && typeof item.pdf === 'object' ? item.pdf : {};
  const uri = cleanText(
    pdf.uri ||
      pdf.fileUri ||
      item.pdfUri ||
      item.fileUri ||
      item.uri,
    ''
  );

  const uriName = uri ? String(uri).split('/').pop() : '';

  return cleanText(
    pdf.name ||
      pdf.fileName ||
      item.pdfName ||
      item.fileName ||
      item.name ||
      uriName,
    'assigned-work.pdf'
  );
}

function getPdfUri(item = {}) {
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

function normalizeAssignment(item = {}, index = 0) {
  const id = getAssignmentKey(item, index);

  const executiveId = cleanText(
    item.executiveId ||
      item.employeeId ||
      item.assignedEmployeeId ||
      item.staffId ||
      item.assignedToId,
    ''
  );

  const executiveName = cleanText(
    item.executiveName ||
      item.employeeName ||
      item.assignedEmployeeName ||
      item.assignedToName ||
      item.assignedTo,
    'Executive'
  );

  const executiveEmail = cleanText(
    item.executiveEmail ||
      item.employeeEmail ||
      item.assignedEmail ||
      item.email,
    ''
  ).toLowerCase();

  const executivePhone = cleanText(
    item.executivePhone ||
      item.employeePhone ||
      item.phone ||
      item.mobile,
    ''
  );

  const taskTitle = cleanText(
    item.taskTitle ||
      item.title ||
      item.name ||
      item.subject,
    'Assigned PDF Work'
  );

  const pdf = item.pdf && typeof item.pdf === 'object'
    ? item.pdf
    : {
        name: item.pdfName || item.fileName || '',
        uri: item.pdfUri || item.fileUri || '',
        size: item.pdfSize || item.fileSize || 0,
        mimeType: item.mimeType || 'application/pdf',
      };

  const createdAt = item.createdAt || item.assignedAt || new Date().toISOString();
  const dateKey = item.dateKey || item.workDate || item.assignedDate || makeDateKey(createdAt);

  const pdfName = cleanText(item.pdfName || item.fileName || pdf.name, 'assigned-work.pdf');
  const pdfUri = cleanText(item.pdfUri || item.fileUri || pdf.uri, '');

  const taskKey = cleanText(
    item.taskKey,
    `${id}|${executiveId || executiveEmail || executiveName}|${dateKey}`
  );

  return {
    ...item,

    id,
    taskId: cleanText(item.taskId || id, id),
    assignmentId: cleanText(item.assignmentId || id, id),
    workId: cleanText(item.workId || id, id),
    taskKey,

    executiveId,
    employeeId: cleanText(item.employeeId || executiveId, executiveId),
    staffId: cleanText(item.staffId || executiveId, executiveId),
    assignedEmployeeId: cleanText(
      item.assignedEmployeeId || executiveId,
      executiveId
    ),
    assignedToId: cleanText(item.assignedToId || executiveId, executiveId),

    executiveName,
    employeeName: cleanText(item.employeeName || executiveName, executiveName),
    assignedEmployeeName: cleanText(
      item.assignedEmployeeName || executiveName,
      executiveName
    ),
    assignedToName: cleanText(item.assignedToName || executiveName, executiveName),

    executiveEmail,
    employeeEmail: cleanText(item.employeeEmail || executiveEmail, executiveEmail),
    assignedEmail: cleanText(item.assignedEmail || executiveEmail, executiveEmail),
    email: cleanText(item.email || executiveEmail, executiveEmail),

    executivePhone,
    employeePhone: cleanText(item.employeePhone || executivePhone, executivePhone),
    phone: cleanText(item.phone || executivePhone, executivePhone),
    mobile: cleanText(item.mobile || executivePhone, executivePhone),

    executiveRole: cleanText(item.executiveRole || item.employeeRole, 'Marketing Executive'),
    employeeRole: cleanText(item.employeeRole || item.executiveRole, 'Marketing Executive'),
    role: 'Marketing Executive',
    department: 'Marketing Executive',
    designation: 'Marketing Executive',

    taskTitle,
    title: cleanText(item.title || taskTitle, taskTitle),
    subject: cleanText(item.subject || taskTitle, taskTitle),
    description: cleanText(item.description || item.notes || item.instructions, ''),
    instructions: cleanText(item.instructions || item.notes || item.description, ''),
    notes: cleanText(item.notes || item.description, ''),

    priority: cleanText(item.priority, 'Medium'),
    dueDate: cleanText(item.dueDate || item.due, ''),

    pdf: {
      name: pdfName,
      fileName: pdfName,
      uri: pdfUri,
      fileUri: pdfUri,
      size: item.pdfSize || item.fileSize || pdf.size || 0,
      fileSize: item.pdfSize || item.fileSize || pdf.size || 0,
      mimeType: item.mimeType || pdf.mimeType || 'application/pdf',
    },

    pdfName,
    pdfUri,
    fileName: pdfName,
    fileUri: pdfUri,
    pdfSize: item.pdfSize || item.fileSize || pdf.size || 0,
    fileSize: item.fileSize || item.pdfSize || pdf.size || 0,
    size: item.size || item.fileSize || item.pdfSize || pdf.size || 0,
    mimeType: item.mimeType || pdf.mimeType || 'application/pdf',

    status: cleanText(item.status, 'Assigned'),
    reviewStatus: cleanText(item.reviewStatus, ''),
    managerStatus: cleanText(item.managerStatus, ''),

    dateKey,
    workDate: dateKey,
    assignedDate: dateKey,
    createdAt,
    assignedAt: item.assignedAt || createdAt,
    submittedAt: item.submittedAt || null,
    completedAt: item.completedAt || null,
    reviewedAt: item.reviewedAt || null,
    sourceKey: item.sourceKey || STORAGE_KEYS.PDF_WORK,
  };
}

function normalizeNotification(item = {}, index = 0) {
  const id = cleanText(
    item.id || item.notificationId,
    `NOTI-${Date.now()}-${index}`
  );

  return {
    ...item,
    id,
    notificationId: id,
    title: cleanText(item.title, 'Notification'),
    message: cleanText(item.message, ''),
    read: item.read === true,
    createdAt: item.createdAt || new Date().toISOString(),
    route: item.route || 'MEAssignedTasks',
    relatedId: item.relatedId || item.taskId || item.workId || '',
    relatedType: item.relatedType || 'PDF_WORK',
    icon: item.icon || 'document-text-outline',
  };
}

function getPriorityType(priority) {
  const value = String(priority || '').toLowerCase();

  if (value === 'urgent' || value === 'high') return 'red';
  if (value === 'medium') return 'orange';
  return 'green';
}

function getStatusType(status) {
  const value = String(status || '').toLowerCase();

  if (value.includes('submitted') || value.includes('completed')) return 'green';
  if (value.includes('review')) return 'orange';
  if (value.includes('rejected')) return 'red';
  return 'blue';
}

function formatFileSize(size) {
  const value = Number(size || 0);

  if (!value) return 'PDF selected';
  if (value < 1024) return `${value} B`;
  if (value < 1024 * 1024) return `${Math.round(value / 1024)} KB`;

  return `${(value / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDate(value) {
  const date = safeDate(value);

  if (!date) {
    return '-';
  }

  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

async function saveAssignmentToAllKeys(assignment) {
  const finalAssignment = normalizeAssignment(assignment);

  for (const key of ASSIGNMENT_SAVE_KEYS) {
    const oldRows = await readJsonArray(key);

    const updatedRows = mergeUnique(
      [finalAssignment, ...oldRows],
      getAssignmentKey
    ).sort((a, b) => {
      const first = new Date(a.createdAt || a.assignedAt || 0).getTime();
      const second = new Date(b.createdAt || b.assignedAt || 0).getTime();
      return second - first;
    });

    await writeJsonArray(key, updatedRows);
  }

  return finalAssignment;
}

async function saveExecutiveNotification(notification) {
  const finalNotification = normalizeNotification(notification);

  for (const key of EXECUTIVE_NOTIFICATION_KEYS) {
    const oldRows = await readJsonArray(key);
    await writeJsonArray(key, [finalNotification, ...oldRows]);
  }

  return finalNotification;
}

export default function MMAssignPDFWorkScreen({ navigation }) {
  const app = useApp();

  const [storageExecutives, setStorageExecutives] = useState([]);
  const [storageAssignments, setStorageAssignments] = useState([]);

  const [selectedExecutive, setSelectedExecutive] = useState(null);
  const [dropdownVisible, setDropdownVisible] = useState(false);

  const [taskTitle, setTaskTitle] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [dueDate, setDueDate] = useState('');
  const [notes, setNotes] = useState('');

  const [pdfFile, setPdfFile] = useState(null);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [sending, setSending] = useState(false);

  const loadData = useCallback(async () => {
    const storedExecutives = await readJsonArray(STORAGE_KEYS.EXECUTIVES);
    const storedAssignments = await readJsonArray(STORAGE_KEYS.PDF_WORK);

    setStorageExecutives(storedExecutives);
    setStorageAssignments(storedAssignments);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [loadData])
  );

  const executives = useMemo(() => {
    const contextEmployees = Array.isArray(app?.employees) ? app.employees : [];

    return mergeUnique(
      [...contextEmployees, ...storageExecutives]
        .map(normalizeExecutive)
        .filter(isMarketingExecutive),
      getExecutiveKey
    ).sort((a, b) => {
      const first = new Date(a.createdAt || 0).getTime();
      const second = new Date(b.createdAt || 0).getTime();
      return second - first;
    });
  }, [app?.employees, storageExecutives]);

  const recentAssignments = useMemo(() => {
    const contextAssignments = Array.isArray(app?.workAssignments)
      ? app.workAssignments
      : [];

    return mergeUnique(
      [...contextAssignments, ...storageAssignments].map(normalizeAssignment),
      getAssignmentKey
    ).sort((a, b) => {
      const first = new Date(a.createdAt || a.assignedAt || 0).getTime();
      const second = new Date(b.createdAt || b.assignedAt || 0).getTime();
      return second - first;
    });
  }, [app?.workAssignments, storageAssignments]);

  React.useEffect(() => {
    if (!selectedExecutive && executives.length > 0) {
      setSelectedExecutive(executives[0]);
      return;
    }

    if (
      selectedExecutive &&
      executives.length > 0 &&
      !executives.some(item => getExecutiveKey(item) === getExecutiveKey(selectedExecutive))
    ) {
      setSelectedExecutive(executives[0]);
    }
  }, [executives, selectedExecutive]);

  function showMessage(text, type = 'info') {
    setMessage(text);
    setMessageType(type);
  }

  function clearMessage() {
    if (message) {
      setMessage('');
      setMessageType('');
    }
  }

  async function pickPdfFile() {
    try {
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
        showMessage('PDF file not selected.', 'warning');
        return;
      }

      const fileName = asset.name || 'selected-file.pdf';

      const isPdf =
        String(fileName).toLowerCase().endsWith('.pdf') ||
        String(asset.mimeType || '').toLowerCase().includes('pdf');

      if (!isPdf) {
        showMessage('Only PDF file is allowed.', 'warning');
        return;
      }

      setPdfFile({
        name: fileName,
        fileName,
        size: asset.size || 0,
        uri: asset.uri,
        originalUri: asset.uri,
        mimeType: asset.mimeType || 'application/pdf',
      });

      clearMessage();
    } catch (error) {
      showMessage('PDF upload failed. Please try again.', 'warning');
    }
  }

  function resetFormAfterSend() {
    setPdfFile(null);
    setTaskTitle('');
    setPriority('Medium');
    setDueDate('');
    setNotes('');
  }

  async function sendPdfWork() {
    const title = cleanText(taskTitle);
    const due = cleanText(dueDate);
    const noteText = cleanText(notes);

    if (!selectedExecutive) {
      showMessage('Please select executive.', 'warning');
      return;
    }

    if (!title) {
      showMessage('Please enter task title.', 'warning');
      return;
    }

    if (!pdfFile?.uri) {
      showMessage('Please upload PDF file.', 'warning');
      return;
    }

    setSending(true);

    try {
      const now = new Date().toISOString();
      const assignmentId = `PDF-${Date.now()}`;
      const storedPdfUri = await copyPdfToPermanentStorage(
        pdfFile.uri,
        pdfFile.fileName || pdfFile.name
      );

      const executiveId =
        selectedExecutive.employeeId ||
        selectedExecutive.id ||
        selectedExecutive.executiveId ||
        selectedExecutive.staffId;

      const employeeName =
        selectedExecutive.name ||
        selectedExecutive.employeeName ||
        selectedExecutive.executiveName ||
        'Executive';

      const dateKey = makeDateKey(now);

      const assignment = normalizeAssignment({
        id: assignmentId,
        taskId: assignmentId,
        assignmentId,
        workId: assignmentId,
        taskKey: `${assignmentId}|${executiveId}|${dateKey}`,

        executiveId,
        employeeId: executiveId,
        staffId: executiveId,
        assignedEmployeeId: executiveId,
        assignedToId: executiveId,

        executiveName: employeeName,
        employeeName,
        assignedEmployeeName: employeeName,
        assignedToName: employeeName,

        executiveEmail: selectedExecutive.email || '',
        employeeEmail: selectedExecutive.email || '',
        assignedEmail: selectedExecutive.email || '',
        email: selectedExecutive.email || '',

        executivePhone: selectedExecutive.phone || selectedExecutive.mobile || '',
        employeePhone: selectedExecutive.phone || selectedExecutive.mobile || '',
        phone: selectedExecutive.phone || selectedExecutive.mobile || '',
        mobile: selectedExecutive.mobile || selectedExecutive.phone || '',

        executiveRole: 'Marketing Executive',
        employeeRole: 'Marketing Executive',
        role: 'Marketing Executive',
        department: 'Marketing Executive',
        designation: 'Marketing Executive',

        taskTitle: title,
        title,
        subject: title,
        priority,
        dueDate: due,
        notes: noteText,
        description: noteText,
        instructions: noteText,

        pdf: {
          name: pdfFile.fileName || pdfFile.name,
          fileName: pdfFile.fileName || pdfFile.name,
          uri: storedPdfUri,
          fileUri: storedPdfUri,
          size: pdfFile.size || 0,
          fileSize: pdfFile.size || 0,
          mimeType: pdfFile.mimeType || 'application/pdf',
        },

        pdfName: pdfFile.fileName || pdfFile.name,
        pdfUri: storedPdfUri,
        fileName: pdfFile.fileName || pdfFile.name,
        fileUri: storedPdfUri,
        pdfSize: pdfFile.size || 0,
        fileSize: pdfFile.size || 0,
        size: pdfFile.size || 0,
        mimeType: pdfFile.mimeType || 'application/pdf',
        originalUri: pdfFile.originalUri || pdfFile.uri,

        status: 'Assigned',
        reviewStatus: 'Assigned',
        managerStatus: 'Assigned',

        dateKey,
        workDate: dateKey,
        assignedDate: dateKey,
        createdAt: now,
        assignedAt: now,
        submittedAt: null,
        completedAt: null,
        reviewedAt: null,
      });

      let finalAssignment = assignment;

      if (app?.createWorkAssignment) {
        const result = await app.createWorkAssignment(assignment);
        finalAssignment = normalizeAssignment(
          result?.assignment || result?.task || result || assignment
        );
      } else if (app?.assignPdfWork) {
        const result = await app.assignPdfWork(assignment);
        finalAssignment = normalizeAssignment(
          result?.assignment || result?.task || result || assignment
        );
      }

      finalAssignment = await saveAssignmentToAllKeys(finalAssignment);

      const mainAssignments = await readJsonArray(STORAGE_KEYS.PDF_WORK);
      setStorageAssignments(
        mergeUnique(mainAssignments.map(normalizeAssignment), getAssignmentKey)
      );

      const notification = await saveExecutiveNotification({
        id: `NOTI-${Date.now()}`,
        executiveId: finalAssignment.executiveId,
        employeeId: finalAssignment.employeeId,
        staffId: finalAssignment.employeeId,
        executiveName: finalAssignment.executiveName,
        employeeName: finalAssignment.employeeName,
        email: finalAssignment.employeeEmail,
        phone: finalAssignment.employeePhone,
        role: 'Marketing Executive',
        targetRole: 'Marketing Executive',
        title: 'New PDF Work Assigned',
        message: `${finalAssignment.taskTitle} assigned by Marketing Manager.`,
        pdfName: finalAssignment.pdfName,
        pdfUri: finalAssignment.pdfUri,
        taskId: finalAssignment.taskId,
        taskKey: finalAssignment.taskKey,
        assignmentId: finalAssignment.assignmentId,
        workId: finalAssignment.workId,
        relatedId: finalAssignment.id,
        relatedType: 'PDF_WORK',
        read: false,
        createdAt: now,
        route: 'MEAssignedTasks',
        icon: 'document-text-outline',
      });

      const managerNotification = normalizeNotification({
        id: `MM-NOTI-${Date.now()}`,
        title: 'PDF Work Assigned',
        message: `${finalAssignment.taskTitle} sent to ${finalAssignment.executiveName}.`,
        pdfName: finalAssignment.pdfName,
        pdfUri: finalAssignment.pdfUri,
        taskId: finalAssignment.taskId,
        taskKey: finalAssignment.taskKey,
        workId: finalAssignment.id,
        relatedId: finalAssignment.id,
        relatedType: 'PDF_WORK',
        read: true,
        createdAt: now,
        route: 'MMAssignPDFWork',
        icon: 'paper-plane-outline',
      });

      const oldManagerNotifications = await readJsonArray(
        STORAGE_KEYS.MANAGER_NOTIFICATIONS
      );

      await writeJsonArray(
        STORAGE_KEYS.MANAGER_NOTIFICATIONS,
        [managerNotification, ...oldManagerNotifications]
      );

      if (app?.addNotification) {
        await app.addNotification(notification);
      }

      showMessage(
        `PDF work sent to ${finalAssignment.executiveName}.`,
        'success'
      );

      resetFormAfterSend();
    } catch (error) {
      showMessage('Unable to send PDF work right now.', 'warning');
    } finally {
      setSending(false);
    }
  }

  return (
    <ManagerScreen
      navigation={navigation}
      title="Assign PDF Work"
      subtitle="Send a PDF task to a marketing executive and track the assignment."
      active="Work"
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Card>
          <Text style={styles.sectionTitle}>Assign To Executive</Text>

          <TouchableOpacity
            activeOpacity={0.85}
            style={localStyles.dropdownBox}
            onPress={() => setDropdownVisible(true)}
          >
            <View style={[styles.smallIcon, { backgroundColor: COLORS.softGreen }]}>
              <Ionicons name="person-outline" size={18} color={COLORS.green} />
            </View>

            <View style={localStyles.dropdownTextWrap}>
              <Text style={localStyles.dropdownLabel}>Select Executive</Text>
              <Text style={localStyles.dropdownValue} numberOfLines={1}>
                {selectedExecutive
                  ? `${selectedExecutive.name} (${selectedExecutive.employeeId || selectedExecutive.id})`
                  : 'Choose Executive'}
              </Text>
            </View>

            <Ionicons name="chevron-down" size={20} color={COLORS.navy} />
          </TouchableOpacity>

          {executives.length === 0 ? (
            <View style={localStyles.noExecutiveBox}>
              <Ionicons name="people-outline" size={22} color={COLORS.orange} />
              <Text style={localStyles.noExecutiveText}>
                No marketing executives found. Add employee first from Team.
              </Text>
            </View>
          ) : null}

          <View style={localStyles.inputGroup}>
            <Text style={localStyles.inputLabel}>Task Title</Text>
            <TextInput
              value={taskTitle}
              onChangeText={value => {
                setTaskTitle(value);
                clearMessage();
              }}
              placeholder="Enter task title"
              placeholderTextColor={COLORS.muted}
              style={localStyles.input}
              autoCorrect={false}
            />
          </View>

          <Text style={localStyles.inputLabel}>Priority</Text>

          <View style={localStyles.priorityRow}>
            {PRIORITIES.map(item => {
              const active = priority === item;
              const activeColor =
                item === 'High' || item === 'Urgent'
                  ? COLORS.red
                  : item === 'Medium'
                    ? COLORS.orange
                    : COLORS.green;

              return (
                <TouchableOpacity
                  key={item}
                  activeOpacity={0.85}
                  style={[
                    localStyles.priorityChip,
                    active && {
                      backgroundColor: activeColor,
                      borderColor: activeColor,
                    },
                  ]}
                  onPress={() => {
                    setPriority(item);
                    clearMessage();
                  }}
                >
                  <Text
                    style={[
                      localStyles.priorityChipText,
                      active && { color: COLORS.white },
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={localStyles.inputGroup}>
            <Text style={localStyles.inputLabel}>Due Date</Text>
            <TextInput
              value={dueDate}
              onChangeText={value => {
                setDueDate(value);
                clearMessage();
              }}
              placeholder="Example: Today / Tomorrow / 25 Jun"
              placeholderTextColor={COLORS.muted}
              style={localStyles.input}
              autoCorrect={false}
            />
          </View>
        </Card>

        <Card>
          <Text style={styles.sectionTitle}>Attach PDF</Text>

          {!pdfFile ? (
            <TouchableOpacity
              activeOpacity={0.85}
              style={localStyles.uploadBox}
              onPress={pickPdfFile}
            >
              <View style={localStyles.uploadIcon}>
                <Ionicons
                  name="cloud-upload-outline"
                  size={28}
                  color={COLORS.blue}
                />
              </View>

              <Text style={localStyles.uploadTitle}>Upload PDF File</Text>
              <Text style={localStyles.uploadSub}>
                Tap here to select a PDF document
              </Text>
            </TouchableOpacity>
          ) : (
            <View style={localStyles.pdfBox}>
              <View style={[styles.smallIcon, { backgroundColor: COLORS.softRed }]}>
                <Ionicons name="document-text" size={18} color={COLORS.red} />
              </View>

              <View style={localStyles.pdfTextWrap}>
                <Text style={localStyles.pdfName} numberOfLines={1}>
                  {pdfFile.name}
                </Text>
                <Text style={localStyles.pdfSize}>
                  {formatFileSize(pdfFile.size)}
                </Text>
              </View>

              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => setPdfFile(null)}
              >
                <Ionicons
                  name="close-circle-outline"
                  size={25}
                  color={COLORS.red}
                />
              </TouchableOpacity>
            </View>
          )}
        </Card>

        <Card>
          <Text style={styles.sectionTitle}>Notes Optional</Text>

          <TextInput
            value={notes}
            onChangeText={value => {
              setNotes(value);
              clearMessage();
            }}
            placeholder="Add notes for executive"
            placeholderTextColor={COLORS.muted}
            multiline
            textAlignVertical="top"
            style={localStyles.notesInput}
          />
        </Card>

        {!!message ? (
          <View
            style={[
              localStyles.messageBox,
              messageType === 'success'
                ? localStyles.successBox
                : localStyles.warningBox,
            ]}
          >
            <Ionicons
              name={
                messageType === 'success'
                  ? 'checkmark-circle'
                  : 'alert-circle'
              }
              size={18}
              color={messageType === 'success' ? COLORS.green : COLORS.orange}
            />
            <Text style={localStyles.messageText}>{message}</Text>
          </View>
        ) : null}

        <TouchableOpacity
          activeOpacity={0.85}
          style={[
            styles.primaryButton,
            sending && localStyles.disabledButton,
          ]}
          onPress={sendPdfWork}
          disabled={sending}
        >
          <Ionicons
            name={sending ? 'hourglass-outline' : 'paper-plane-outline'}
            size={20}
            color={COLORS.white}
          />
          <Text style={styles.primaryButtonText}>
            {sending ? 'Sending PDF Work...' : 'Send PDF Work'}
          </Text>
        </TouchableOpacity>

        <Card>
          <Text style={styles.sectionTitle}>Recent Assignments</Text>

          {recentAssignments.length === 0 ? (
            <Text style={localStyles.emptyText}>No PDF work assigned yet.</Text>
          ) : (
            recentAssignments.slice(0, 6).map((item, index) => (
              <RecentItem
                key={item.id || item.taskId || index}
                name={item.executiveName || item.employeeName}
                task={item.taskTitle || item.title}
                priority={item.priority}
                status={item.status}
                pdfName={item.pdfName || item.pdf?.name}
                date={item.createdAt || item.assignedAt}
                isLast={index === recentAssignments.slice(0, 6).length - 1}
              />
            ))
          )}
        </Card>
      </ScrollView>

      <Modal
        visible={dropdownVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setDropdownVisible(false)}
      >
        <TouchableOpacity
          activeOpacity={1}
          style={localStyles.modalOverlay}
          onPress={() => setDropdownVisible(false)}
        >
          <TouchableOpacity activeOpacity={1} style={localStyles.modalCard}>
            <View style={localStyles.modalHeader}>
              <Text style={localStyles.modalTitle}>Select Executive</Text>

              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => setDropdownVisible(false)}
              >
                <Ionicons name="close" size={22} color={COLORS.navy} />
              </TouchableOpacity>
            </View>

            {executives.length === 0 ? (
              <View style={localStyles.emptyExecutiveBox}>
                <Ionicons name="people-outline" size={32} color={COLORS.muted} />
                <Text style={localStyles.emptyText}>
                  No executives found. Add employee first.
                </Text>
              </View>
            ) : (
              <ScrollView showsVerticalScrollIndicator={false}>
                {executives.map(item => {
                  const isSelected =
                    getExecutiveKey(selectedExecutive || {}) === getExecutiveKey(item);

                  return (
                    <TouchableOpacity
                      key={item.employeeId || item.id}
                      activeOpacity={0.85}
                      style={[
                        localStyles.executiveItem,
                        isSelected && localStyles.executiveItemActive,
                      ]}
                      onPress={() => {
                        setSelectedExecutive(item);
                        setDropdownVisible(false);
                        clearMessage();
                      }}
                    >
                      <View style={localStyles.avatarCircle}>
                        <Text style={localStyles.avatarText}>
                          {String(item.name || 'E').charAt(0).toUpperCase()}
                        </Text>
                      </View>

                      <View style={localStyles.executiveTextWrap}>
                        <Text style={localStyles.executiveName} numberOfLines={1}>
                          {item.name}
                        </Text>
                        <Text style={localStyles.executiveMeta} numberOfLines={1}>
                          {item.employeeId || item.id} • {item.role}
                        </Text>
                      </View>

                      {isSelected ? (
                        <Ionicons
                          name="checkmark-circle"
                          size={22}
                          color={COLORS.green}
                        />
                      ) : (
                        <Ionicons
                          name="chevron-forward"
                          size={18}
                          color={COLORS.muted}
                        />
                      )}
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            )}
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </ManagerScreen>
  );
}

function RecentItem({ name, task, priority, status, pdfName, date, isLast }) {
  return (
    <View
      style={[
        localStyles.recentItem,
        !isLast && localStyles.recentDivider,
      ]}
    >
      <View style={[styles.smallIcon, { backgroundColor: COLORS.softRed }]}>
        <Ionicons name="document-text" size={17} color={COLORS.red} />
      </View>

      <View style={localStyles.recentTextWrap}>
        <Text style={localStyles.recentName} numberOfLines={1}>
          {name || 'Executive'}
        </Text>
        <Text style={localStyles.recentTask} numberOfLines={1}>
          {task || 'Assigned PDF Work'}
        </Text>

        {!!pdfName ? (
          <Text style={localStyles.recentPdf} numberOfLines={1}>
            {pdfName}
          </Text>
        ) : null}

        <Text style={localStyles.recentDate}>{formatDate(date)}</Text>
      </View>

      <View style={localStyles.pillWrap}>
        <Pill
          label={priority || 'Medium'}
          type={getPriorityType(priority)}
        />
        <Pill
          label={status || 'Assigned'}
          type={getStatusType(status)}
        />
      </View>
    </View>
  );
}

const localStyles = StyleSheet.create({
  dropdownBox: {
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 15,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    backgroundColor: COLORS.white,
  },

  dropdownTextWrap: {
    flex: 1,
  },

  dropdownLabel: {
    color: COLORS.muted,
    fontSize: 11,
    fontWeight: '800',
    marginBottom: 2,
  },

  dropdownValue: {
    color: COLORS.navy,
    fontSize: 13,
    fontWeight: '900',
  },

  noExecutiveBox: {
    borderWidth: 1,
    borderColor: '#FAD7A0',
    backgroundColor: COLORS.softOrange,
    borderRadius: 14,
    padding: 11,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },

  noExecutiveText: {
    flex: 1,
    color: COLORS.navy,
    fontSize: 12,
    fontWeight: '800',
    marginLeft: 8,
    lineHeight: 17,
  },

  inputGroup: {
    marginTop: 14,
  },

  inputLabel: {
    color: COLORS.navy,
    fontSize: 12,
    fontWeight: '900',
    marginBottom: 8,
  },

  input: {
    minHeight: 46,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 14,
    paddingHorizontal: 12,
    color: COLORS.navy,
    fontSize: 13,
    fontWeight: '800',
    backgroundColor: COLORS.white,
  },

  priorityRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 4,
  },

  priorityChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.line,
    marginRight: 8,
    marginBottom: 8,
    backgroundColor: COLORS.white,
  },

  priorityChipText: {
    color: COLORS.navy,
    fontSize: 12,
    fontWeight: '900',
  },

  uploadBox: {
    minHeight: 132,
    borderWidth: 1.5,
    borderColor: COLORS.line,
    borderStyle: 'dashed',
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    backgroundColor: '#FBFDFF',
  },

  uploadIcon: {
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.softBlue,
    marginBottom: 9,
  },

  uploadTitle: {
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: '900',
  },

  uploadSub: {
    color: COLORS.muted,
    fontSize: 11,
    fontWeight: '700',
    marginTop: 4,
    textAlign: 'center',
  },

  pdfBox: {
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 14,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },

  pdfTextWrap: {
    flex: 1,
  },

  pdfName: {
    color: COLORS.navy,
    fontWeight: '900',
    fontSize: 13,
  },

  pdfSize: {
    color: COLORS.muted,
    fontWeight: '700',
    marginTop: 2,
    fontSize: 11,
  },

  notesInput: {
    minHeight: 92,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 14,
    padding: 12,
    color: COLORS.navy,
    fontSize: 13,
    fontWeight: '700',
    lineHeight: 20,
    backgroundColor: COLORS.white,
  },

  messageBox: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 11,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  successBox: {
    backgroundColor: COLORS.softGreen,
    borderColor: COLORS.green,
  },

  warningBox: {
    backgroundColor: COLORS.softOrange,
    borderColor: COLORS.orange,
  },

  messageText: {
    flex: 1,
    color: COLORS.navy,
    fontSize: 12,
    fontWeight: '800',
    marginLeft: 8,
    lineHeight: 18,
  },

  disabledButton: {
    opacity: 0.65,
  },

  recentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 11,
  },

  recentDivider: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
  },

  recentTextWrap: {
    flex: 1,
  },

  recentName: {
    color: COLORS.navy,
    fontWeight: '900',
    fontSize: 13,
  },

  recentTask: {
    color: COLORS.muted,
    fontWeight: '700',
    fontSize: 12,
    marginTop: 2,
  },

  recentPdf: {
    color: COLORS.blue,
    fontWeight: '800',
    fontSize: 11,
    marginTop: 2,
  },

  recentDate: {
    color: '#9AA6B8',
    fontWeight: '700',
    fontSize: 10.5,
    marginTop: 3,
  },

  pillWrap: {
    alignItems: 'flex-end',
  },

  emptyText: {
    color: COLORS.muted,
    fontSize: 12,
    fontWeight: '800',
    textAlign: 'center',
    paddingVertical: 14,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(8, 43, 95, 0.28)',
    justifyContent: 'flex-end',
  },

  modalCard: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 28,
    maxHeight: '75%',
  },

  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  modalTitle: {
    flex: 1,
    color: COLORS.navy,
    fontSize: 16,
    fontWeight: '900',
  },

  executiveItem: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 16,
    padding: 11,
    marginBottom: 10,
    backgroundColor: COLORS.white,
  },

  executiveItemActive: {
    borderColor: COLORS.green,
    backgroundColor: COLORS.softGreen,
  },

  avatarCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.softBlue,
    marginRight: 10,
  },

  avatarText: {
    color: COLORS.navy,
    fontSize: 15,
    fontWeight: '900',
  },

  executiveTextWrap: {
    flex: 1,
  },

  executiveName: {
    color: COLORS.navy,
    fontSize: 13,
    fontWeight: '900',
  },

  executiveMeta: {
    color: COLORS.muted,
    fontSize: 11,
    fontWeight: '700',
    marginTop: 2,
  },

  emptyExecutiveBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 28,
  },
});