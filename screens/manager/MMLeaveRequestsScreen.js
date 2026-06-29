// import React from 'react';
// import { View, Text, TouchableOpacity } from 'react-native';
// import { Ionicons } from '@expo/vector-icons';

// import {
//   ManagerScreen,
//   Card,
//   Avatar,
//   Pill,
//   COLORS,
//   styles,
//   leavesSeed,
//   statusColor,
// } from './MMCommon';

// export default function MMLeaveRequestsScreen({ navigation }) {
//   return (
//     <ManagerScreen
//       navigation={navigation}
//       title="Leave Requests"
//       subtitle="Executive leave applications visible to Manager, HR and Admin."
//       active="More"
//     >
//       <View style={{ flexDirection: 'row', marginBottom: 12 }}>
//         {['All (3)', 'Pending (2)', 'Approved (1)', 'Rejected (0)'].map((tab, index) => (
//           <View
//             key={tab}
//             style={{
//               paddingHorizontal: 11,
//               paddingVertical: 7,
//               borderRadius: 999,
//               backgroundColor: index === 0 ? COLORS.green : '#F1F5F9',
//               marginRight: 6,
//             }}
//           >
//             <Text style={{ color: index === 0 ? COLORS.white : COLORS.navy, fontSize: 11, fontWeight: '900' }}>
//               {tab}
//             </Text>
//           </View>
//         ))}
//       </View>

//       {leavesSeed.map(item => (
//         <Card key={item.id}>
//           <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//             <Avatar label={item.executive} size={54} />
//             <View style={{ flex: 1 }}>
//               <Text style={{ color: COLORS.navy, fontWeight: '900', fontSize: 16 }}>{item.executive}</Text>
//               <Text style={{ color: COLORS.purple, fontWeight: '900', marginTop: 5 }}>
//                 <Ionicons name="calendar-outline" size={14} /> {item.type}
//               </Text>
//               <Text style={{ color: COLORS.muted, fontWeight: '700', marginTop: 5 }}>{item.reason}</Text>
//               <Text style={{ color: COLORS.green, fontWeight: '800', marginTop: 7 }}>
//                 <Ionicons name="people" size={14} /> {item.shared}
//               </Text>
//             </View>
//             <View style={{ alignItems: 'flex-end' }}>
//               <Pill label={item.status} type={statusColor(item.status)} />
//               <Text style={{ color: COLORS.navy, fontWeight: '900', marginTop: 10 }}>{item.days}</Text>
//               <Text style={{ color: COLORS.muted, fontWeight: '700', marginTop: 5 }}>{item.period}</Text>
//             </View>
//           </View>

//           <View style={{ height: 1, backgroundColor: COLORS.line, marginVertical: 13 }} />

//           <View style={{ flexDirection: 'row' }}>
//             <LeaveButton label="Approve" icon="checkmark-circle-outline" color={COLORS.green} bg={COLORS.softGreen} />
//             <LeaveButton label="Hold" icon="time-outline" color={COLORS.orange} bg={COLORS.softOrange} />
//             <LeaveButton label="Reject" icon="close-circle-outline" color={COLORS.red} bg={COLORS.softRed} />
//           </View>
//         </Card>
//       ))}

//       <Card>
//         <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//           <SummaryBox icon="hourglass-outline" label="Pending" value="2" color={COLORS.orange} />
//           <View style={{ width: 1, height: 52, backgroundColor: COLORS.line }} />
//           <SummaryBox icon="checkmark-circle" label="Approved" value="1" color={COLORS.green} />
//         </View>
//       </Card>
//     </ManagerScreen>
//   );
// }

// function LeaveButton({ icon, label, color, bg }) {
//   return (
//     <TouchableOpacity
//       activeOpacity={0.85}
//       style={{
//         flex: 1,
//         minHeight: 42,
//         borderRadius: 12,
//         backgroundColor: bg,
//         alignItems: 'center',
//         justifyContent: 'center',
//         flexDirection: 'row',
//         marginHorizontal: 4,
//       }}
//     >
//       <Ionicons name={icon} size={18} color={color} />
//       <Text style={{ color, fontWeight: '900', marginLeft: 6 }}>{label}</Text>
//     </TouchableOpacity>
//   );
// }

// function SummaryBox({ icon, label, value, color }) {
//   return (
//     <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
//       <View style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: `${color}18`, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
//         <Ionicons name={icon} size={24} color={color} />
//       </View>
//       <View>
//         <Text style={{ color: COLORS.navy, fontWeight: '800' }}>{label}</Text>
//         <Text style={{ color, fontWeight: '900', fontSize: 24 }}>{value}</Text>
//       </View>
//     </View>
//   );
// }



import React, { useCallback, useMemo, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { useApp } from '../../context/AppContext';

import {
  ManagerScreen,
  Card,
  Avatar,
  COLORS,
} from './MMCommon';

const STORAGE_KEYS = {
  EXECUTIVE_LEAVES: 'ME_EXECUTIVE_LEAVE_REQUESTS',
  MANAGER_LEAVES: 'MM_EXECUTIVE_LEAVE_REQUESTS',
  ADMIN_LEAVES: 'ADMIN_EXECUTIVE_LEAVE_REQUESTS',

  MANAGER_LEAVE_REVIEWS: 'MM_EXECUTIVE_LEAVE_REVIEWS',
  ADMIN_LEAVE_REVIEWS: 'ADMIN_EXECUTIVE_LEAVE_REVIEWS',
  EXECUTIVE_LEAVE_REVIEWS: 'ME_EXECUTIVE_LEAVE_REVIEWS',

  MANAGER_NOTIFICATIONS: 'MM_MANAGER_NOTIFICATIONS',
  EXECUTIVE_NOTIFICATIONS: 'MM_EXECUTIVE_NOTIFICATIONS',
  ADMIN_NOTIFICATIONS: 'ADMIN_NOTIFICATIONS',
};

const LEAVE_KEYS = [
  STORAGE_KEYS.MANAGER_LEAVES,
  STORAGE_KEYS.EXECUTIVE_LEAVES,
  STORAGE_KEYS.ADMIN_LEAVES,
  'ME_LEAVE_REQUESTS',
  'EXECUTIVE_LEAVE_REQUESTS',
  'MARKETING_EXECUTIVE_LEAVE_REQUESTS',
  'EMPLOYEE_LEAVE_REQUESTS',
  'OPERATIONS_LEAVE_REQUESTS',
];

const REVIEW_KEYS = [
  STORAGE_KEYS.MANAGER_LEAVE_REVIEWS,
  STORAGE_KEYS.EXECUTIVE_LEAVE_REVIEWS,
  STORAGE_KEYS.ADMIN_LEAVE_REVIEWS,
  'EXECUTIVE_LEAVE_REVIEWS',
  'LEAVE_REQUEST_REVIEWS',
];

const FILTERS = ['All', 'Pending', 'Hold', 'Approved', 'Rejected'];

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
      value.title ||
      value.label ||
      value.status ||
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

function normalizeDateKey(value) {
  const text = String(value || '').trim();

  const direct = text.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (direct) {
    return `${direct[1]}-${pad(direct[2])}-${pad(direct[3])}`;
  }

  const slash = text.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
  if (slash) {
    return `${slash[3]}-${pad(slash[2])}-${pad(slash[1])}`;
  }

  const date = new Date(value);
  if (!Number.isNaN(date.getTime())) {
    return makeDateKey(date);
  }

  return '';
}

function formatDateLabel(value) {
  const dateKey = normalizeDateKey(value);
  if (!dateKey) return cleanText(value, '-');

  const date = new Date(dateKey);
  if (Number.isNaN(date.getTime())) return cleanText(value, '-');

  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function formatDateTime(value) {
  const date = value ? new Date(value) : null;
  if (!date || Number.isNaN(date.getTime())) return '-';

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

function calculateDays(fromDate, toDate) {
  const startKey = normalizeDateKey(fromDate);
  const endKey = normalizeDateKey(toDate);

  if (!startKey || !endKey) return 1;

  const start = new Date(startKey);
  const end = new Date(endKey);

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 1;

  const startTime = new Date(start.getFullYear(), start.getMonth(), start.getDate()).getTime();
  const endTime = new Date(end.getFullYear(), end.getMonth(), end.getDate()).getTime();

  if (endTime < startTime) return 1;

  return Math.floor((endTime - startTime) / 86400000) + 1;
}

function extractArrayPayload(parsed) {
  if (Array.isArray(parsed)) return parsed;
  if (!parsed || typeof parsed !== 'object') return [];

  const arrays = [
    parsed.items,
    parsed.data,
    parsed.records,
    parsed.rows,
    parsed.leaves,
    parsed.leaveRequests,
    parsed.requests,
  ].filter(Array.isArray);

  if (!arrays.length) return [];

  return arrays.sort((a, b) => b.length - a.length)[0];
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

async function writeJsonArray(key, rows) {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(Array.isArray(rows) ? rows : []));
  } catch (error) {
    // Keep UI stable.
  }
}

async function readJsonObject(key) {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (!raw) return {};

    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch (error) {
    return {};
  }
}

async function writeJsonObject(key, value) {
  try {
    await AsyncStorage.setItem(
      key,
      JSON.stringify(value && typeof value === 'object' ? value : {})
    );
  } catch (error) {
    // Keep UI stable.
  }
}

async function addNotification(key, notification) {
  const oldRows = await readJsonArray(key);

  await writeJsonArray(key, [
    {
      ...notification,
      read: false,
      createdAt: notification.createdAt || new Date().toISOString(),
    },
    ...oldRows,
  ]);
}

async function readAllReviewMaps() {
  const maps = await Promise.all(REVIEW_KEYS.map(key => readJsonObject(key)));

  return maps.reduce(
    (acc, item) => ({
      ...acc,
      ...item,
    }),
    {}
  );
}

async function readAllLeaveRows() {
  try {
    const allKeys = await AsyncStorage.getAllKeys();

    const dynamicKeys = allKeys.filter(key => {
      const value = String(key || '').toLowerCase();
      return value.includes('leave');
    });

    const finalKeys = Array.from(new Set([...LEAVE_KEYS, ...dynamicKeys]));
    const entries = await AsyncStorage.multiGet(finalKeys);

    const rows = [];

    entries.forEach(([key, raw]) => {
      if (!raw) return;

      try {
        const parsed = JSON.parse(raw);
        const array = extractArrayPayload(parsed);

        array.forEach((item, index) => {
          if (looksLikeLeave(item)) {
            rows.push({
              ...item,
              sourceKey: item.sourceKey || key,
              sourceIndex: item.sourceIndex ?? index,
            });
          }
        });
      } catch (error) {
        // Ignore broken local row.
      }
    });

    return rows;
  } catch (error) {
    return [];
  }
}

function looksLikeLeave(item = {}) {
  return Boolean(
    item.leaveId ||
      item.leaveKey ||
      item.leaveType ||
      item.type ||
      item.fromDate ||
      item.toDate ||
      item.startDate ||
      item.endDate ||
      item.reason
  );
}

function normalizeStatus(status) {
  const value = String(status || '').toLowerCase();

  if (
    value.includes('approved') ||
    value.includes('accepted') ||
    value.includes('granted')
  ) {
    return 'Approved';
  }

  if (
    value.includes('rejected') ||
    value.includes('declined') ||
    value.includes('denied') ||
    value.includes('cancelled')
  ) {
    return 'Rejected';
  }

  if (
    value.includes('hold') ||
    value.includes('on hold') ||
    value.includes('paused')
  ) {
    return 'Hold';
  }

  return 'Pending';
}

function statusMeta(status) {
  const value = normalizeStatus(status);

  if (value === 'Approved') {
    return {
      bg: UI.softGreen,
      color: UI.green,
      icon: 'checkmark-circle-outline',
    };
  }

  if (value === 'Rejected') {
    return {
      bg: UI.softRed,
      color: UI.red,
      icon: 'close-circle-outline',
    };
  }

  if (value === 'Hold') {
    return {
      bg: UI.softBlue,
      color: UI.blue,
      icon: 'pause-circle-outline',
    };
  }

  return {
    bg: UI.softOrange,
    color: UI.orange,
    icon: 'time-outline',
  };
}

function getEmployeeId(item = {}) {
  return cleanText(
    item.employeeId ||
      item.executiveId ||
      item.staffId ||
      item.userId ||
      item.createdById,
    ''
  );
}

function getEmployeeName(item = {}) {
  return cleanText(
    item.employeeName ||
      item.executiveName ||
      item.reportedBy ||
      item.name ||
      item.userName,
    'Executive'
  );
}

function getLeaveId(item = {}, index = 0) {
  return cleanText(
    item.leaveId ||
      item.id ||
      item.requestId ||
      item.applicationId,
    `LEAVE-${index + 1}`
  );
}

function getLeaveKey(item = {}) {
  return cleanText(
    item.leaveKey ||
      `${item.leaveId || item.id}|${item.employeeId || item.executiveId}`,
    ''
  );
}

function isForManager(item = {}) {
  const target = cleanText(
    item.sendTo ||
      item.sentTo ||
      item.to ||
      item.target ||
      item.approver,
    ''
  ).toLowerCase();

  const sourceKey = cleanText(item.sourceKey, '').toLowerCase();

  if (target.includes('admin')) return false;
  if (target.includes('manager')) return true;
  if (sourceKey.includes('mm_executive_leave_requests')) return true;

  return true;
}

function findReview(item = {}, reviewMap = {}) {
  const leaveId = cleanText(item.leaveId || item.id, '');
  const employeeId = cleanText(item.employeeId || item.executiveId, '');

  const candidates = [
    item.reviewKey,
    item.leaveKey,
    leaveId,
    `${leaveId}|${employeeId}`,
    `${leaveId}|${employeeId}|${item.createdAt}`,
    `${item.sourceKey}|${leaveId}|${employeeId}`,
    `${STORAGE_KEYS.MANAGER_LEAVES}|${leaveId}|${employeeId}`,
    `${STORAGE_KEYS.EXECUTIVE_LEAVES}|${leaveId}|${employeeId}`,
  ]
    .map(value => cleanText(value, ''))
    .filter(Boolean);

  for (const key of candidates) {
    if (reviewMap?.[key]) return reviewMap[key];
  }

  return null;
}

function normalizeLeave(item = {}, index = 0, reviewMap = {}) {
  const createdAt =
    item.createdAt ||
    item.requestedAt ||
    item.submittedAt ||
    item.updatedAt ||
    new Date().toISOString();

  const employeeId = cleanText(getEmployeeId(item), 'EMP-001');
  const employeeName = cleanText(getEmployeeName(item), 'Executive');
  const leaveId = getLeaveId(item, index);

  const fromDate = normalizeDateKey(
    item.fromDate ||
      item.startDate ||
      item.leaveFrom ||
      item.date ||
      getTodayKey()
  );

  const toDate = normalizeDateKey(
    item.toDate ||
      item.endDate ||
      item.leaveTo ||
      fromDate ||
      getTodayKey()
  );

  const totalDays = calculateDays(fromDate, toDate);

  const leave = {
    ...item,
    id: cleanText(item.id || leaveId, leaveId),
    leaveId,
    leaveKey: cleanText(
      item.leaveKey,
      `${item.sourceKey || STORAGE_KEYS.MANAGER_LEAVES}|${leaveId}|${employeeId}`
    ),

    executiveId: employeeId,
    employeeId,
    staffId: cleanText(item.staffId || employeeId, employeeId),

    executiveName: employeeName,
    employeeName,
    reportedBy: employeeName,

    executiveRole: cleanText(
      item.executiveRole ||
        item.employeeRole ||
        item.role ||
        item.designation,
      'Marketing Executive'
    ),

    phone: cleanText(item.phone || item.mobile || item.contact, ''),
    email: cleanText(item.email || item.employeeEmail, ''),

    sendTo: cleanText(item.sendTo || item.sentTo || item.to, 'Manager'),
    sentTo: cleanText(item.sentTo || item.sendTo || item.to, 'Manager'),
    to: cleanText(item.to || item.sendTo || item.sentTo, 'Manager'),

    leaveType: cleanText(
      item.leaveType ||
        item.type ||
        item.requestType,
      'Casual Leave'
    ),

    type: cleanText(
      item.type ||
        item.leaveType ||
        item.requestType,
      'Casual Leave'
    ),

    fromDate: fromDate || getTodayKey(),
    toDate: toDate || fromDate || getTodayKey(),

    days: cleanText(
      item.days,
      `${totalDays} day${totalDays > 1 ? 's' : ''}`
    ),

    daysCount: totalDays,

    reason: cleanText(
      item.reason ||
        item.message ||
        item.description ||
        item.note,
      'No reason provided.'
    ),

    message: cleanText(
      item.message ||
        item.reason ||
        item.description ||
        item.note,
      'No reason provided.'
    ),

    status: normalizeStatus(item.status),
    managerNote: cleanText(item.managerNote || item.managerRemarks || item.note, ''),
    adminNote: cleanText(item.adminNote || ''),
    response: cleanText(item.response || item.reply || item.managerNote || item.managerRemarks || ''),
    createdAt,
    requestedAt: cleanText(item.requestedAt || createdAt, createdAt),
    updatedAt: cleanText(item.updatedAt || item.reviewedAt || ''),
    reviewedAt: cleanText(item.reviewedAt || ''),
    dateKey: cleanText(item.dateKey || normalizeDateKey(createdAt), getTodayKey()),
    sourceKey: item.sourceKey || STORAGE_KEYS.MANAGER_LEAVES,
  };

  const review = findReview(leave, reviewMap);

  if (review) {
    leave.status = normalizeStatus(review.status || leave.status);
    leave.managerNote = cleanText(
      review.managerNote ||
        review.managerRemarks ||
        review.note ||
        review.response ||
        review.remarks,
      leave.managerNote
    );
    leave.response = cleanText(
      review.response ||
        review.managerNote ||
        review.managerRemarks ||
        review.note ||
        review.remarks,
      leave.response
    );
    leave.updatedAt = cleanText(
      review.updatedAt ||
        review.reviewedAt ||
        review.createdAt,
      leave.updatedAt
    );
    leave.reviewedAt = cleanText(review.reviewedAt || review.updatedAt, leave.reviewedAt);
  }

  return leave;
}

function mergeLeaves(list = [], reviewMap = {}) {
  const map = new Map();

  list.filter(Boolean).forEach((item, index) => {
    const normalized = normalizeLeave(item, index, reviewMap);
    const key = `${normalized.leaveId}|${normalized.employeeId}`;

    if (!map.has(key)) {
      map.set(key, normalized);
      return;
    }

    const old = map.get(key);

    map.set(key, {
      ...old,
      ...normalized,
      status:
        normalized.status !== 'Pending'
          ? normalized.status
          : old.status || normalized.status,
      response: normalized.response || old.response,
      managerNote: normalized.managerNote || old.managerNote,
      adminNote: normalized.adminNote || old.adminNote,
      updatedAt: normalized.updatedAt || old.updatedAt,
      reviewedAt: normalized.reviewedAt || old.reviewedAt,
    });
  });

  return Array.from(map.values()).sort((a, b) => {
    const first = new Date(a.createdAt || a.requestedAt || 0).getTime() || 0;
    const second = new Date(b.createdAt || b.requestedAt || 0).getTime() || 0;
    return second - first;
  });
}

function applyFilter(item, filter) {
  if (filter === 'All') return true;
  return normalizeStatus(item.status) === filter;
}

function defaultResponse(status) {
  const value = normalizeStatus(status);

  if (value === 'Approved') return 'Your leave request has been approved by manager.';
  if (value === 'Rejected') return 'Your leave request has been rejected by manager.';
  if (value === 'Hold') return 'Your leave request is kept on hold by manager.';

  return 'Your leave request is pending.';
}

function matchesLeave(item = {}, leave = {}) {
  const itemLeaveId = cleanText(item.leaveId || item.id || item.requestId, '');
  const leaveId = cleanText(leave.leaveId || leave.id || leave.requestId, '');

  const itemEmployeeId = cleanText(item.employeeId || item.executiveId || item.staffId, '');
  const employeeId = cleanText(leave.employeeId || leave.executiveId || leave.staffId, '');

  if (itemLeaveId && leaveId && itemLeaveId === leaveId) return true;
  if (itemLeaveId && leaveId && itemEmployeeId && employeeId) {
    return itemLeaveId === leaveId && itemEmployeeId === employeeId;
  }

  return false;
}

async function updateLeaveRowsInStorage(keys, leave, updates) {
  await Promise.all(
    Array.from(new Set(keys)).map(async key => {
      const oldRows = await readJsonArray(key);

      const exists = oldRows.some(item => matchesLeave(item, leave));
      const updatedLeave = {
        ...leave,
        ...updates,
        sourceKey: key,
      };

      let nextRows = oldRows.map(item =>
        matchesLeave(item, leave)
          ? {
              ...item,
              ...updates,
              status: updates.status,
              response: updates.response,
              managerNote: updates.managerNote,
              managerRemarks: updates.managerNote,
              updatedAt: updates.updatedAt,
              reviewedAt: updates.reviewedAt,
            }
          : item
      );

      if (!exists && key === STORAGE_KEYS.EXECUTIVE_LEAVES) {
        nextRows = [updatedLeave, ...nextRows];
      }

      await writeJsonArray(key, nextRows);
    })
  );
}

async function writeReviewMaps(leave, review) {
  const leaveId = cleanText(leave.leaveId || leave.id, '');
  const employeeId = cleanText(leave.employeeId || leave.executiveId, '');

  const reviewKeys = [
    leave.reviewKey,
    leave.leaveKey,
    leaveId,
    `${leaveId}|${employeeId}`,
    `${leaveId}|${employeeId}|${leave.createdAt}`,
    `${STORAGE_KEYS.MANAGER_LEAVES}|${leaveId}|${employeeId}`,
    `${STORAGE_KEYS.EXECUTIVE_LEAVES}|${leaveId}|${employeeId}`,
  ]
    .map(value => cleanText(value, ''))
    .filter(Boolean);

  await Promise.all(
    REVIEW_KEYS.map(async key => {
      const oldMap = await readJsonObject(key);
      const nextMap = { ...oldMap };

      reviewKeys.forEach(reviewKey => {
        nextMap[reviewKey] = review;
      });

      await writeJsonObject(key, nextMap);
    })
  );
}

export default function MMLeaveRequestsScreen({ navigation }) {
  const app = useApp();

  const [storageLeaves, setStorageLeaves] = useState([]);
  const [reviewMap, setReviewMap] = useState({});
  const [activeFilter, setActiveFilter] = useState('All');
  const [notes, setNotes] = useState({});
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);

    try {
      const [leaveRows, reviews] = await Promise.all([
        readAllLeaveRows(),
        readAllReviewMaps(),
      ]);

      setStorageLeaves(leaveRows);
      setReviewMap(reviews);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [loadData])
  );

  const leaves = useMemo(() => {
    const contextLeaves = [
      ...(Array.isArray(app?.leaveRequests) ? app.leaveRequests : []),
      ...(Array.isArray(app?.leaves) ? app.leaves : []),
      ...(Array.isArray(app?.executiveLeaves) ? app.executiveLeaves : []),
    ].map((item, index) => ({
      ...item,
      sourceKey: item.sourceKey || 'APP_CONTEXT_LEAVES',
      sourceIndex: item.sourceIndex ?? index,
    }));

    return mergeLeaves([...contextLeaves, ...storageLeaves], reviewMap).filter(isForManager);
  }, [
    app?.leaveRequests,
    app?.leaves,
    app?.executiveLeaves,
    reviewMap,
    storageLeaves,
  ]);

  const filteredLeaves = useMemo(() => {
    return leaves.filter(item => applyFilter(item, activeFilter));
  }, [activeFilter, leaves]);

  const summary = useMemo(() => {
    return leaves.reduce(
      (acc, item) => {
        const status = normalizeStatus(item.status);

        acc.total += 1;

        if (status === 'Approved') acc.approved += 1;
        else if (status === 'Rejected') acc.rejected += 1;
        else if (status === 'Hold') acc.hold += 1;
        else acc.pending += 1;

        return acc;
      },
      {
        total: 0,
        pending: 0,
        hold: 0,
        approved: 0,
        rejected: 0,
      }
    );
  }, [leaves]);

  function getFilterCount(filter) {
    return leaves.filter(item => applyFilter(item, filter)).length;
  }

  function noteKey(item) {
    return getLeaveKey(item) || `${item.leaveId}|${item.employeeId}`;
  }

  async function updateLeaveStatus(item, nextStatus) {
    const status = normalizeStatus(nextStatus);
    const key = noteKey(item);
    const note = cleanText(notes[key], defaultResponse(status));
    const now = new Date().toISOString();

    const review = {
      id: item.id,
      leaveId: item.leaveId,
      employeeId: item.employeeId,
      executiveId: item.executiveId,
      employeeName: item.employeeName,
      executiveName: item.executiveName,
      leaveType: item.leaveType,
      status,
      managerNote: note,
      managerRemarks: note,
      response: note,
      reviewedBy: 'Marketing Manager',
      reviewedRole: 'Marketing Manager',
      reviewedAt: now,
      updatedAt: now,
    };

    const updates = {
      status,
      managerNote: note,
      managerRemarks: note,
      response: note,
      reviewedAt: now,
      updatedAt: now,
    };

    try {
      await Promise.all([
        updateLeaveRowsInStorage(
          [
            STORAGE_KEYS.MANAGER_LEAVES,
            STORAGE_KEYS.EXECUTIVE_LEAVES,
            STORAGE_KEYS.ADMIN_LEAVES,
          ],
          item,
          updates
        ),
        writeReviewMaps(item, review),
        addNotification(STORAGE_KEYS.EXECUTIVE_NOTIFICATIONS, {
          id: `ME-LEAVE-${status.toUpperCase()}-${Date.now()}`,
          title: 'Leave Status Updated',
          message: `${item.leaveType} request is ${status}.`,
          category: 'Leave',
          relatedId: item.leaveId || item.id,
          relatedType: 'EXECUTIVE_LEAVE',
          route: 'MELeaveStatus',
          icon:
            status === 'Approved'
              ? 'checkmark-circle-outline'
              : status === 'Rejected'
                ? 'close-circle-outline'
                : 'pause-circle-outline',
        }),
      ]);

      if (app?.updateLeaveStatus) {
        await app.updateLeaveStatus(item.leaveId || item.id, status, note);
      }

      setReviewMap(current => {
        const next = { ...current };
        const leaveId = cleanText(item.leaveId || item.id, '');
        const employeeId = cleanText(item.employeeId || item.executiveId, '');

        [
          item.leaveKey,
          leaveId,
          `${leaveId}|${employeeId}`,
          `${STORAGE_KEYS.MANAGER_LEAVES}|${leaveId}|${employeeId}`,
          `${STORAGE_KEYS.EXECUTIVE_LEAVES}|${leaveId}|${employeeId}`,
        ]
          .map(value => cleanText(value, ''))
          .filter(Boolean)
          .forEach(reviewKey => {
            next[reviewKey] = review;
          });

        return next;
      });

      setStorageLeaves(current =>
        current.map(row =>
          matchesLeave(row, item)
            ? {
                ...row,
                ...updates,
              }
            : row
        )
      );

      setNotes(current => ({
        ...current,
        [key]: '',
      }));

      setMessage(`Leave ${status} successfully. Executive can see this status now.`);
      loadData();
    } catch (error) {
      setMessage('Unable to update leave status. Please try again.');
    }
  }

  return (
    <ManagerScreen
      navigation={navigation}
      title="Leave Requests"
      subtitle="Executive leave applications visible to Manager, HR and Admin."
      active="More"
    >
      {message ? (
        <View style={localStyles.messageBox}>
          <Ionicons name="information-circle-outline" size={18} color={UI.green} />
          <Text style={localStyles.messageText}>{message}</Text>
        </View>
      ) : null}

      <Card>
        <View style={localStyles.headerRow}>
          <View style={{ flex: 1 }}>
            <Text style={localStyles.sectionTitle}>Leave Summary</Text>
            <Text style={localStyles.subTitle}>
              Manager selected executive leaves will appear here.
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
              color={UI.green}
            />
          </TouchableOpacity>
        </View>

        <View style={localStyles.summaryRow}>
          <SummaryBox icon="calendar-outline" label="Total" value={summary.total} color={UI.blue} bg={UI.softBlue} />
          <SummaryBox icon="time-outline" label="Pending" value={summary.pending} color={UI.orange} bg={UI.softOrange} />
          <SummaryBox icon="pause-circle-outline" label="Hold" value={summary.hold} color={UI.blue} bg={UI.softBlue} />
          <SummaryBox icon="checkmark-circle-outline" label="Approved" value={summary.approved} color={UI.green} bg={UI.softGreen} />
          <SummaryBox icon="close-circle-outline" label="Rejected" value={summary.rejected} color={UI.red} bg={UI.softRed} />
        </View>
      </Card>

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

      {filteredLeaves.length === 0 ? (
        <Card>
          <View style={localStyles.emptyBox}>
            <Ionicons name="calendar-clear-outline" size={32} color={UI.muted} />
            <Text style={localStyles.emptyTitle}>No leave requests found</Text>
            <Text style={localStyles.emptyText}>
              Marketing Executive send to Manager select chesi leave apply chesthe ikkada kanipisthundhi.
            </Text>
          </View>
        </Card>
      ) : (
        filteredLeaves.map(item => {
          const key = noteKey(item);

          return (
            <Card key={key || item.id}>
              <View style={localStyles.leaveTopRow}>
                <Avatar label={item.executiveName || item.employeeName} size={54} />

                <View style={localStyles.leaveInfo}>
                  <Text style={localStyles.employeeName}>
                    {item.executiveName || item.employeeName}
                  </Text>

                  <Text style={localStyles.roleText}>
                    {item.executiveRole || item.employeeRole || 'Marketing Executive'}
                  </Text>

                  <Text style={localStyles.leaveType}>
                    <Ionicons name="calendar-outline" size={14} /> {item.leaveType}
                  </Text>

                  <Text style={localStyles.reasonText}>{item.reason}</Text>

                  <Text style={localStyles.appliedText}>
                    Applied: {formatDateTime(item.createdAt || item.requestedAt)}
                  </Text>
                </View>

                <View style={localStyles.rightInfo}>
                  <StatusBadge status={item.status} />
                  <Text style={localStyles.daysText}>{item.days}</Text>
                  <Text style={localStyles.periodText}>
                    {formatDateLabel(item.fromDate)} - {formatDateLabel(item.toDate)}
                  </Text>
                </View>
              </View>

              {item.response || item.managerNote ? (
                <View style={localStyles.responseBox}>
                  <Text style={localStyles.responseLabel}>Manager Response</Text>
                  <Text style={localStyles.responseText}>
                    {item.response || item.managerNote}
                  </Text>
                  {item.updatedAt || item.reviewedAt ? (
                    <Text style={localStyles.updatedText}>
                      Updated: {formatDateTime(item.updatedAt || item.reviewedAt)}
                    </Text>
                  ) : null}
                </View>
              ) : null}

              <TextInput
                value={notes[key] || ''}
                onChangeText={text =>
                  setNotes(current => ({
                    ...current,
                    [key]: text,
                  }))
                }
                placeholder="Manager note optional"
                placeholderTextColor={UI.muted}
                multiline
                textAlignVertical="top"
                style={localStyles.noteInput}
              />

              <View style={localStyles.actionRow}>
                <LeaveButton
                  label="Approve"
                  icon="checkmark-circle-outline"
                  color={UI.green}
                  bg={UI.softGreen}
                  disabled={normalizeStatus(item.status) === 'Approved'}
                  onPress={() => updateLeaveStatus(item, 'Approved')}
                />

                <LeaveButton
                  label="Hold"
                  icon="pause-circle-outline"
                  color={UI.blue}
                  bg={UI.softBlue}
                  disabled={normalizeStatus(item.status) === 'Hold'}
                  onPress={() => updateLeaveStatus(item, 'Hold')}
                />

                <LeaveButton
                  label="Reject"
                  icon="close-circle-outline"
                  color={UI.red}
                  bg={UI.softRed}
                  disabled={normalizeStatus(item.status) === 'Rejected'}
                  onPress={() => updateLeaveStatus(item, 'Rejected')}
                />
              </View>
            </Card>
          );
        })
      )}
    </ManagerScreen>
  );
}

function StatusBadge({ status }) {
  const meta = statusMeta(status);

  return (
    <View style={[localStyles.statusBadge, { backgroundColor: meta.bg }]}>
      <Ionicons name={meta.icon} size={14} color={meta.color} />
      <Text style={[localStyles.statusBadgeText, { color: meta.color }]}>
        {normalizeStatus(status)}
      </Text>
    </View>
  );
}

function LeaveButton({
  icon,
  label,
  color,
  bg,
  onPress,
  disabled,
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      disabled={disabled}
      onPress={onPress}
      style={[
        localStyles.leaveButton,
        {
          backgroundColor: bg,
          opacity: disabled ? 0.45 : 1,
        },
      ]}
    >
      <Ionicons name={icon} size={18} color={color} />
      <Text style={[localStyles.leaveButtonText, { color }]}>{label}</Text>
    </TouchableOpacity>
  );
}

function SummaryBox({
  icon,
  label,
  value,
  color,
  bg,
}) {
  return (
    <View style={localStyles.summaryBox}>
      <View style={[localStyles.summaryIcon, { backgroundColor: bg }]}>
        <Ionicons name={icon} size={20} color={color} />
      </View>

      <Text style={localStyles.summaryLabel} numberOfLines={1}>
        {label}
      </Text>

      <Text style={[localStyles.summaryValue, { color }]}>
        {cleanText(value, '0')}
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

  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  sectionTitle: {
    color: UI.navy,
    fontSize: 15,
    fontWeight: '900',
  },

  subTitle: {
    color: UI.muted,
    fontSize: 11,
    fontWeight: '700',
    marginTop: 3,
  },

  refreshButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: UI.softGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },

  summaryRow: {
    flexDirection: 'row',
    marginTop: 15,
  },

  summaryBox: {
    flex: 1,
    alignItems: 'center',
  },

  summaryIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },

  summaryLabel: {
    color: UI.muted,
    fontSize: 9.5,
    fontWeight: '800',
    textAlign: 'center',
  },

  summaryValue: {
    fontWeight: '900',
    fontSize: 17,
    marginTop: 3,
  },

  filterScroll: {
    paddingBottom: 12,
  },

  filterChip: {
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: '#F1F5F9',
    marginRight: 7,
    borderWidth: 1,
    borderColor: UI.line,
  },

  filterChipActive: {
    backgroundColor: UI.green,
    borderColor: UI.green,
  },

  filterText: {
    color: UI.navy,
    fontSize: 11,
    fontWeight: '900',
  },

  filterTextActive: {
    color: UI.white,
  },

  leaveTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  leaveInfo: {
    flex: 1,
    paddingHorizontal: 10,
  },

  employeeName: {
    color: UI.navy,
    fontWeight: '900',
    fontSize: 16,
  },

  roleText: {
    color: UI.muted,
    fontWeight: '800',
    fontSize: 11,
    marginTop: 3,
  },

  leaveType: {
    color: UI.purple,
    fontWeight: '900',
    marginTop: 6,
  },

  reasonText: {
    color: UI.text,
    fontWeight: '700',
    fontSize: 12,
    lineHeight: 18,
    marginTop: 5,
  },

  appliedText: {
    color: UI.green,
    fontWeight: '900',
    fontSize: 10.5,
    marginTop: 6,
  },

  rightInfo: {
    alignItems: 'flex-end',
    maxWidth: 110,
  },

  statusBadge: {
    minHeight: 28,
    borderRadius: 14,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },

  statusBadgeText: {
    fontSize: 10,
    fontWeight: '900',
    marginLeft: 4,
  },

  daysText: {
    color: UI.navy,
    fontWeight: '900',
    marginTop: 10,
  },

  periodText: {
    color: UI.muted,
    fontWeight: '700',
    fontSize: 10,
    marginTop: 5,
    textAlign: 'right',
  },

  responseBox: {
    borderWidth: 1,
    borderColor: UI.line,
    backgroundColor: '#F8FAFC',
    borderRadius: 14,
    padding: 10,
    marginTop: 13,
  },

  responseLabel: {
    color: UI.navy,
    fontSize: 11,
    fontWeight: '900',
  },

  responseText: {
    color: UI.text,
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 17,
    marginTop: 4,
  },

  updatedText: {
    color: UI.orange,
    fontSize: 10,
    fontWeight: '900',
    marginTop: 5,
  },

  noteInput: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: UI.line,
    borderRadius: 14,
    paddingHorizontal: 11,
    paddingVertical: 8,
    color: UI.navy,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 13,
    backgroundColor: UI.white,
  },

  actionRow: {
    flexDirection: 'row',
    marginTop: 12,
  },

  leaveButton: {
    flex: 1,
    minHeight: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginHorizontal: 4,
  },

  leaveButtonText: {
    fontWeight: '900',
    marginLeft: 5,
    fontSize: 12,
  },

  emptyBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 25,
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
    marginTop: 5,
    lineHeight: 18,
  },
});