import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  ExecutiveScreen,
  Card,
  COLORS,
} from './SECommon';

const STORAGE_KEYS = {
  EXECUTIVE_ISSUES: 'ME_EXECUTIVE_ISSUES',
  MANAGER_ISSUES: 'MM_EXECUTIVE_ISSUES',
  ADMIN_ISSUES: 'ADMIN_EXECUTIVE_ISSUES',

  MANAGER_ISSUE_REVIEWS: 'MM_EXECUTIVE_ISSUE_REVIEWS',
  ADMIN_ISSUE_REVIEWS: 'ADMIN_EXECUTIVE_ISSUE_REVIEWS',
};

const USER_KEYS = [
  'ME_CURRENT_USER',
  'CURRENT_USER',
  'LOGGED_IN_EMPLOYEE',
  'AUTH_EMPLOYEE',
  'MM_LOGGED_EMPLOYEE',
  'STAFF_USER',
  'EMPLOYEE_PROFILE',
];

const FILTERS = ['All', 'Manager', 'Admin', 'Open', 'Resolved'];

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
      value.fileName ||
      value.title ||
      value.subject ||
      value.label ||
      value.status ||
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

function formatDateTime(value) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return '-';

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

function extractArrayPayload(parsed) {
  if (Array.isArray(parsed)) return parsed;

  if (!parsed || typeof parsed !== 'object') return [];

  const possibleArrays = [
    parsed.issues,
    parsed.requests,
    parsed.tickets,
    parsed.items,
    parsed.data,
    parsed.records,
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

async function readCurrentUser() {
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
        // ignore invalid user json
      }
    }

    return null;
  } catch (error) {
    return null;
  }
}

function normalizeStatus(status) {
  const value = String(status || '').toLowerCase();

  if (
    value.includes('resolved') ||
    value.includes('closed') ||
    value.includes('approved') ||
    value.includes('completed')
  ) {
    return 'Resolved';
  }

  if (
    value.includes('progress') ||
    value.includes('working') ||
    value.includes('review')
  ) {
    return 'In Progress';
  }

  if (
    value.includes('rejected') ||
    value.includes('declined')
  ) {
    return 'Rejected';
  }

  return 'Open';
}

function normalizePriority(priority) {
  const value = String(priority || '').toLowerCase();

  if (value.includes('high') || value.includes('urgent')) return 'High';
  if (value.includes('low')) return 'Low';

  return 'Medium';
}

function getIssueKey(item) {
  return toText(
    item.issueKey ||
      `${item.id || item.issueId}|${item.employeeId || item.executiveId}|${
        item.createdAt || item.dateKey
      }`
  );
}

function normalizeIssue(item, index, reviewMap = {}) {
  const createdAt =
    item?.createdAt ||
    item?.reportedAt ||
    item?.submittedAt ||
    item?.updatedAt ||
    new Date().toISOString();

  const employeeId = toText(
    item?.employeeId || item?.executiveId || item?.staffId || 'EMP-001',
    'EMP-001'
  );

  const employeeName = toText(
    item?.employeeName || item?.executiveName || item?.name || 'Executive',
    'Executive'
  );

  const issue = {
    id: toText(item?.id || item?.issueId || `ISSUE-${index}`),
    issueId: toText(item?.issueId || item?.id || `ISSUE-${index}`),
    issueKey: '',
    executiveId: employeeId,
    employeeId,
    executiveName: employeeName,
    employeeName,
    executiveRole: toText(
      item?.executiveRole || item?.employeeRole || item?.role,
      'Marketing Executive'
    ),
    phone: toText(item?.phone || item?.mobile || ''),
    email: toText(item?.email || ''),
    sendTo: toText(item?.sendTo || item?.sentTo || item?.to || 'Manager'),
    sentTo: toText(item?.sentTo || item?.sendTo || item?.to || 'Manager'),
    title: toText(item?.title || item?.subject || 'Reported Issue'),
    subject: toText(item?.subject || item?.title || 'Reported Issue'),
    category: toText(item?.category || item?.type || 'Work Issue'),
    priority: normalizePriority(item?.priority),
    message: toText(item?.message || item?.description || ''),
    description: toText(item?.description || item?.message || ''),
    response: toText(item?.response || item?.managerNote || item?.adminNote || ''),
    createdAt,
    updatedAt: toText(item?.updatedAt || ''),
    dateKey: toText(item?.dateKey || getTodayKey()),
    status: normalizeStatus(item?.status),
    managerNote: toText(item?.managerNote || ''),
    adminNote: toText(item?.adminNote || ''),
    source: toText(item?.source || 'executive_issue'),
  };

  issue.issueKey = getIssueKey(issue);

  const review =
    reviewMap[issue.issueKey] ||
    reviewMap[issue.issueId] ||
    reviewMap[issue.id] ||
    reviewMap[getIssueKey(item)] ||
    null;

  if (review) {
    issue.status = normalizeStatus(review.status || issue.status);
    issue.managerNote = toText(
      review.managerNote ||
        review.note ||
        review.response ||
        review.remarks ||
        issue.managerNote
    );
    issue.adminNote = toText(review.adminNote || issue.adminNote);
    issue.response = toText(
      review.response ||
        review.managerNote ||
        review.adminNote ||
        review.note ||
        issue.response ||
        'Your issue has been reviewed.'
    );
    issue.updatedAt = toText(review.updatedAt || review.reviewedAt || issue.updatedAt);
  }

  if (!issue.response) {
    if (issue.status === 'Resolved') {
      issue.response = 'Resolved by manager/admin.';
    } else if (issue.status === 'In Progress') {
      issue.response = 'Your issue is under review.';
    } else if (issue.status === 'Rejected') {
      issue.response = 'Issue was rejected or closed.';
    } else {
      issue.response = 'Waiting for manager/admin response.';
    }
  }

  return issue;
}

function mergeIssues(list, reviewMap = {}) {
  const map = new Map();

  list.forEach((item, index) => {
    const normalized = normalizeIssue(item, index, reviewMap);
    const key = normalized.issueKey || normalized.id;

    if (!map.has(key)) {
      map.set(key, normalized);
      return;
    }

    const old = map.get(key);

    map.set(key, {
      ...old,
      ...normalized,
      status:
        normalized.status !== 'Open'
          ? normalized.status
          : old.status || normalized.status,
      response: normalized.response || old.response,
      managerNote: normalized.managerNote || old.managerNote,
      adminNote: normalized.adminNote || old.adminNote,
      updatedAt: normalized.updatedAt || old.updatedAt,
    });
  });

  return Array.from(map.values()).sort((a, b) => {
    const first = new Date(a.createdAt).getTime() || 0;
    const second = new Date(b.createdAt).getTime() || 0;

    return second - first;
  });
}

function matchCurrentUser(item, currentUser) {
  if (!currentUser) return true;

  const userId = toText(
    currentUser.employeeId ||
      currentUser.executiveId ||
      currentUser.staffId ||
      currentUser.id ||
      currentUser.userId
  );

  const userEmail = toText(currentUser.email).toLowerCase();

  const userName = toText(
    currentUser.name ||
      currentUser.employeeName ||
      currentUser.executiveName
  ).toLowerCase();

  if (!userId && !userEmail && !userName) return true;

  const itemEmployeeId = toText(item.employeeId || item.executiveId);
  const itemEmail = toText(item.email).toLowerCase();
  const itemName = toText(item.employeeName || item.executiveName).toLowerCase();

  if (userId && itemEmployeeId && userId === itemEmployeeId) return true;
  if (userEmail && itemEmail && userEmail === itemEmail) return true;
  if (userName && itemName && userName === itemName) return true;

  return false;
}

function applyFilter(item, filter) {
  const sendTo = String(item.sendTo || item.sentTo || '').toLowerCase();
  const status = normalizeStatus(item.status);

  if (filter === 'All') return true;
  if (filter === 'Manager') return sendTo.includes('manager');
  if (filter === 'Admin') return sendTo.includes('admin');
  if (filter === 'Open') return status === 'Open' || status === 'In Progress';
  if (filter === 'Resolved') return status === 'Resolved';

  return true;
}

function statusColors(status) {
  const value = normalizeStatus(status);

  if (value === 'Resolved') {
    return {
      bg: UI.softGreen,
      color: UI.green,
      icon: 'checkmark-circle-outline',
    };
  }

  if (value === 'In Progress') {
    return {
      bg: UI.softBlue,
      color: UI.blue,
      icon: 'sync-circle-outline',
    };
  }

  if (value === 'Rejected') {
    return {
      bg: UI.softRed,
      color: UI.red,
      icon: 'close-circle-outline',
    };
  }

  return {
    bg: UI.softOrange,
    color: UI.orange,
    icon: 'alert-circle-outline',
  };
}

function priorityColors(priority) {
  const value = normalizePriority(priority);

  if (value === 'High') {
    return {
      bg: UI.softRed,
      color: UI.red,
    };
  }

  if (value === 'Low') {
    return {
      bg: UI.softGreen,
      color: UI.green,
    };
  }

  return {
    bg: UI.softBlue,
    color: UI.blue,
  };
}

export default function SEIssueStatusScreen({ navigation }) {
  const [issues, setIssues] = useState([]);
  const [activeFilter, setActiveFilter] = useState('All');
  const [message, setMessage] = useState('');

  React.useEffect(() => {
    const unsubscribe = navigation?.addListener?.('focus', loadData);
    loadData();

    return unsubscribe;
  }, [navigation]);

  async function loadData() {
    setMessage('');

    const [
      executiveIssues,
      managerIssues,
      adminIssues,
      managerReviewMap,
      adminReviewMap,
      currentUser,
    ] = await Promise.all([
      readJsonArray(STORAGE_KEYS.EXECUTIVE_ISSUES),
      readJsonArray(STORAGE_KEYS.MANAGER_ISSUES),
      readJsonArray(STORAGE_KEYS.ADMIN_ISSUES),
      readJsonObject(STORAGE_KEYS.MANAGER_ISSUE_REVIEWS),
      readJsonObject(STORAGE_KEYS.ADMIN_ISSUE_REVIEWS),
      readCurrentUser(),
    ]);

    const reviewMap = {
      ...managerReviewMap,
      ...adminReviewMap,
    };

    const merged = mergeIssues(
      [...executiveIssues, ...managerIssues, ...adminIssues],
      reviewMap
    );

    const onlyCurrentUser = merged.filter(item =>
      matchCurrentUser(item, currentUser)
    );

    setIssues(onlyCurrentUser);
  }

  const filteredIssues = issues.filter(item => applyFilter(item, activeFilter));

  const summary = issues.reduce(
    (acc, item) => {
      const status = normalizeStatus(item.status);

      acc.total += 1;

      if (String(item.sendTo || item.sentTo || '').toLowerCase().includes('admin')) {
        acc.admin += 1;
      } else {
        acc.manager += 1;
      }

      if (status === 'Resolved') acc.resolved += 1;
      else acc.open += 1;

      return acc;
    },
    {
      total: 0,
      manager: 0,
      admin: 0,
      open: 0,
      resolved: 0,
    }
  );

  function getFilterCount(filter) {
    return issues.filter(item => applyFilter(item, filter)).length;
  }

  return (
    <ExecutiveScreen
      navigation={navigation}
      title="My Issues"
      subtitle="Track your issue messages and resolution status."
      active="Requests"
    >
      {message ? (
        <View style={localStyles.messageBox}>
          <Ionicons
            name="information-circle-outline"
            size={18}
            color={UI.green}
          />
          <Text style={localStyles.messageText}>{message}</Text>
        </View>
      ) : null}

      <Card>
        <View style={localStyles.headerRow}>
          <View>
            <Text style={localStyles.sectionTitle}>Issue Summary</Text>
            <Text style={localStyles.subTitle}>
              Status updates from manager or admin.
            </Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.85}
            style={localStyles.refreshButton}
            onPress={loadData}
          >
            <Ionicons name="refresh-outline" size={20} color={UI.green} />
          </TouchableOpacity>
        </View>

        <View style={localStyles.summaryRow}>
          <SummaryItem
            icon="chatbubble-ellipses-outline"
            label="Total"
            value={summary.total}
            color={UI.purple}
            bg={UI.softPurple}
          />

          <SummaryItem
            icon="person-outline"
            label="Manager"
            value={summary.manager}
            color={UI.blue}
            bg={UI.softBlue}
          />

          <SummaryItem
            icon="shield-checkmark-outline"
            label="Admin"
            value={summary.admin}
            color={UI.orange}
            bg={UI.softOrange}
          />

          <SummaryItem
            icon="checkmark-circle-outline"
            label="Resolved"
            value={summary.resolved}
            color={UI.green}
            bg={UI.softGreen}
          />
        </View>
      </Card>

      <View style={localStyles.filterRow}>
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
      </View>

      <Card>
        <View style={localStyles.headerRow}>
          <View>
            <Text style={localStyles.sectionTitle}>Issue History</Text>
            <Text style={localStyles.subTitle}>
              Only your submitted issues are shown.
            </Text>
          </View>
        </View>

        {filteredIssues.length === 0 ? (
          <EmptyState
            icon="chatbubble-ellipses-outline"
            title="No issues found"
            text="Raise an issue from Requests screen. Sent issues will appear here."
          />
        ) : (
          filteredIssues.map(issue => (
            <IssueCard key={issue.issueKey || issue.id} issue={issue} />
          ))
        )}
      </Card>
    </ExecutiveScreen>
  );
}

function IssueCard({ issue }) {
  const statusColor = statusColors(issue.status);
  const priorityColor = priorityColors(issue.priority);

  return (
    <View style={localStyles.issueCard}>
      <View style={localStyles.issueTopRow}>
        <View style={[localStyles.statusIcon, { backgroundColor: statusColor.bg }]}>
          <Ionicons name={statusColor.icon} size={21} color={statusColor.color} />
        </View>

        <View style={localStyles.issueInfo}>
          <Text style={localStyles.issueTitle} numberOfLines={1}>
            {issue.title}
          </Text>

          <Text style={localStyles.issueMeta} numberOfLines={1}>
            {issue.category} • Sent to {issue.sendTo || issue.sentTo}
          </Text>

          <Text style={localStyles.issueDate}>
            Sent: {formatDateTime(issue.createdAt)}
          </Text>
        </View>

        <StatusPill status={issue.status} />
      </View>

      <View style={localStyles.issueBody}>
        <Text style={localStyles.blockLabel}>Message</Text>
        <Text style={localStyles.issueMessage}>
          {issue.message || 'No issue message available.'}
        </Text>
      </View>

      <View style={localStyles.responseBox}>
        <View style={localStyles.responseHeader}>
          <Text style={localStyles.blockLabel}>Latest Response</Text>

          <PriorityPill priority={issue.priority} color={priorityColor} />
        </View>

        <Text style={localStyles.responseText}>
          {issue.response || issue.managerNote || issue.adminNote || 'Waiting for response.'}
        </Text>

        {issue.updatedAt ? (
          <Text style={localStyles.updatedText}>
            Updated: {formatDateTime(issue.updatedAt)}
          </Text>
        ) : null}
      </View>
    </View>
  );
}

function StatusPill({ status }) {
  const color = statusColors(status);

  return (
    <View style={[localStyles.statusPill, { backgroundColor: color.bg }]}>
      <Text style={[localStyles.statusText, { color: color.color }]}>
        {normalizeStatus(status)}
      </Text>
    </View>
  );
}

function PriorityPill({ priority, color }) {
  return (
    <View style={[localStyles.priorityPill, { backgroundColor: color.bg }]}>
      <Text style={[localStyles.priorityText, { color: color.color }]}>
        {normalizePriority(priority)}
      </Text>
    </View>
  );
}

function SummaryItem({ icon, label, value, color, bg }) {
  return (
    <View style={localStyles.summaryItem}>
      <View style={[localStyles.summaryIcon, { backgroundColor: bg }]}>
        <Ionicons name={icon} size={21} color={color} />
      </View>

      <Text style={localStyles.summaryLabel} numberOfLines={1}>
        {label}
      </Text>

      <Text style={localStyles.summaryValue}>
        {toText(value, '0')}
      </Text>
    </View>
  );
}

function EmptyState({ icon, title, text }) {
  return (
    <View style={localStyles.emptyBox}>
      <Ionicons name={icon} size={30} color={UI.muted} />

      <Text style={localStyles.emptyTitle}>{title}</Text>

      <Text style={localStyles.emptyText}>{text}</Text>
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
    justifyContent: 'space-between',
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
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: UI.softGreen,
  },

  summaryRow: {
    flexDirection: 'row',
    marginTop: 15,
  },

  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },

  summaryIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 7,
  },

  summaryLabel: {
    color: UI.muted,
    fontSize: 10.5,
    fontWeight: '800',
    textAlign: 'center',
  },

  summaryValue: {
    color: UI.navy,
    fontWeight: '900',
    fontSize: 18,
    marginTop: 4,
  },

  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },

  filterChip: {
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: '#F1F5F9',
    marginRight: 7,
    marginBottom: 8,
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

  issueCard: {
    borderWidth: 1,
    borderColor: UI.line,
    borderRadius: 18,
    padding: 12,
    backgroundColor: UI.white,
    marginTop: 10,
  },

  issueTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  statusIcon: {
    width: 46,
    height: 46,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  issueInfo: {
    flex: 1,
    paddingRight: 8,
  },

  issueTitle: {
    color: UI.navy,
    fontSize: 13,
    fontWeight: '900',
  },

  issueMeta: {
    color: UI.muted,
    fontSize: 11,
    fontWeight: '800',
    marginTop: 3,
  },

  issueDate: {
    color: UI.green,
    fontSize: 10,
    fontWeight: '900',
    marginTop: 5,
  },

  issueBody: {
    marginTop: 12,
    borderRadius: 14,
    padding: 11,
    backgroundColor: '#F8FAFC',
  },

  blockLabel: {
    color: UI.muted,
    fontWeight: '900',
    fontSize: 11,
    marginBottom: 4,
  },

  issueMessage: {
    color: UI.text,
    fontWeight: '700',
    fontSize: 12,
    lineHeight: 18,
  },

  responseBox: {
    marginTop: 10,
    backgroundColor: UI.softBlue,
    borderRadius: 14,
    padding: 11,
    borderWidth: 1,
    borderColor: '#D7EAFE',
  },

  responseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  responseText: {
    color: UI.text,
    fontWeight: '700',
    marginTop: 4,
    lineHeight: 19,
    fontSize: 12,
  },

  updatedText: {
    color: UI.blue,
    fontSize: 10,
    fontWeight: '900',
    marginTop: 6,
  },

  statusPill: {
    minHeight: 27,
    borderRadius: 14,
    paddingHorizontal: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },

  statusText: {
    fontSize: 10,
    fontWeight: '900',
  },

  priorityPill: {
    minHeight: 24,
    borderRadius: 12,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },

  priorityText: {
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
});
