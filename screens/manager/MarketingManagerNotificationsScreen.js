

import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { useApp } from '../../context/AppContext';
import { ManagerShell, COLORS } from './MarketingManagerShared';

const NOTIFICATION_KEYS = [
  'MM_EXECUTIVE_NOTIFICATIONS',
  'MM_MANAGER_NOTIFICATIONS',
];

const UI = {
  navy: COLORS.navy || '#082B5F',
  teal: COLORS.teal || COLORS.green || '#00A86B',
  green: COLORS.green || '#00A86B',
  white: COLORS.white || '#FFFFFF',
  line: COLORS.line || '#E5EAF2',
  muted: COLORS.muted || '#6B7890',
  bg: COLORS.bg || '#F7FAFC',
  red: COLORS.red || '#EF4444',
};

function toText(value, fallback = '') {
  if (value === null || value === undefined) return fallback;
  if (typeof value === 'string') return value;
  if (typeof value === 'number') return String(value);
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';

  if (typeof value === 'object') {
    return (
      value.title ||
      value.message ||
      value.name ||
      value.label ||
      value.id ||
      fallback
    );
  }

  return String(value);
}

function extractArrayPayload(parsed) {
  if (Array.isArray(parsed)) return parsed;

  if (!parsed || typeof parsed !== 'object') return [];

  const possibleArrays = [
    parsed.notifications,
    parsed.alerts,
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

async function writeJsonArray(key, rows) {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(Array.isArray(rows) ? rows : []));
  } catch (error) {
    // Silent fail to avoid UI crash.
  }
}

function getNotificationKey(item, index = 0) {
  return toText(
    item?.id ||
      item?.notificationId ||
      item?.relatedId ||
      `${item?.title || 'NOTIFICATION'}-${item?.createdAt || index}`,
    `NOTIFICATION-${index}`
  );
}

function normalizeNotification(item = {}, index = 0) {
  const id = getNotificationKey(item, index);

  const title = toText(item.title || item.heading || item.subject, 'Notification');
  const message = toText(
    item.message || item.body || item.description || item.details,
    ''
  );

  const createdAt =
    item.createdAt ||
    item.notifiedAt ||
    item.time ||
    item.date ||
    item.updatedAt ||
    new Date().toISOString();

  return {
    ...item,
    id,
    notificationId: item.notificationId || id,
    title,
    message,
    category: toText(item.category || item.type, 'General'),
    relatedId: toText(item.relatedId || item.taskId || item.issueId || item.leaveId, ''),
    relatedType: toText(item.relatedType, ''),
    route: toText(item.route, ''),
    icon: toText(item.icon, getIconByTitle(title, message)),
    read: item.read === true,
    createdAt,
  };
}

function getIconByTitle(title, message) {
  const text = `${title} ${message}`.toLowerCase();

  if (text.includes('pdf') || text.includes('work') || text.includes('task')) {
    return 'document-text-outline';
  }

  if (text.includes('submit') || text.includes('completed') || text.includes('uploaded')) {
    return 'checkmark-circle-outline';
  }

  if (text.includes('leave')) {
    return 'calendar-outline';
  }

  if (text.includes('issue') || text.includes('problem')) {
    return 'alert-circle-outline';
  }

  if (text.includes('booking')) {
    return 'business-outline';
  }

  if (text.includes('visit')) {
    return 'calendar-number-outline';
  }

  return 'notifications-outline';
}

function mergeUnique(rows) {
  const map = new Map();

  rows.filter(Boolean).forEach((item, index) => {
    const normalized = normalizeNotification(item, index);
    const key = getNotificationKey(normalized, index);

    if (!map.has(key)) {
      map.set(key, normalized);
    } else {
      map.set(key, {
        ...map.get(key),
        ...normalized,
      });
    }
  });

  return Array.from(map.values()).sort((a, b) => {
    const first = new Date(a.createdAt || 0).getTime();
    const second = new Date(b.createdAt || 0).getTime();
    return second - first;
  });
}

function formatDateTime(value) {
  const date = value ? new Date(value) : null;

  if (!date || Number.isNaN(date.getTime())) {
    return 'Just now';
  }

  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function MarketingManagerNotificationsScreen({ navigation }) {
  const app = useApp();

  const [storageNotifications, setStorageNotifications] = useState([]);

  useFocusEffect(
    useCallback(() => {
      loadNotifications();
    }, [])
  );

  async function loadNotifications() {
    const all = [];

    for (const key of NOTIFICATION_KEYS) {
      const rows = await readJsonArray(key);
      all.push(...rows);
    }

    setStorageNotifications(mergeUnique(all));
  }

  const notifications = useMemo(() => {
    const contextRows = Array.isArray(app?.notifications) ? app.notifications : [];
    return mergeUnique([...contextRows, ...storageNotifications]);
  }, [app?.notifications, storageNotifications]);

  const unreadCount = notifications.filter(item => item.read !== true).length;

  async function markAllRead() {
    const updated = notifications.map(item => ({
      ...item,
      read: true,
    }));

    setStorageNotifications(updated);

    for (const key of NOTIFICATION_KEYS) {
      const oldRows = await readJsonArray(key);

      const merged = mergeUnique(
        oldRows.map(item => ({ ...item, read: true }))
      );

      await writeJsonArray(key, merged);
    }

    if (app?.markAllNotificationsRead) {
      await app.markAllNotificationsRead();
    }
  }

  async function markSingleRead(notification) {
    const id = notification.id || notification.notificationId;

    const updated = notifications.map(item =>
      item.id === id || item.notificationId === id
        ? { ...item, read: true }
        : item
    );

    setStorageNotifications(updated);

    for (const key of NOTIFICATION_KEYS) {
      const oldRows = await readJsonArray(key);

      const nextRows = oldRows.map(item =>
        item.id === id || item.notificationId === id
          ? { ...item, read: true }
          : item
      );

      await writeJsonArray(key, nextRows);
    }

    if (app?.markNotificationRead) {
      await app.markNotificationRead(id);
    }

    if (notification.route && navigation?.navigate) {
      try {
        navigation.navigate(notification.route, {
          notificationId: id,
          relatedId: notification.relatedId,
          relatedType: notification.relatedType,
        });
      } catch (error) {
        // Ignore invalid route.
      }
    }
  }

  function handleBack() {
    if (navigation?.canGoBack?.()) {
      navigation.goBack();
      return;
    }

    navigation?.navigate?.('MarketingManagerProfile');
  }

  return (
    <ManagerShell navigation={navigation} active="More" hideBack>
      <View style={styles.topHeader}>
        <TouchableOpacity
          style={styles.backBtn}
          activeOpacity={0.85}
          onPress={handleBack}
        >
          <Ionicons name="arrow-back" size={22} color={UI.navy} />
        </TouchableOpacity>

        <View style={styles.headerTextWrap}>
          <Text style={styles.headerTitle}>Notifications</Text>
          <Text style={styles.headerSub}>
            {unreadCount} unread {unreadCount === 1 ? 'alert' : 'alerts'}
          </Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.85}
          style={[
            styles.readBtn,
            unreadCount === 0 && styles.readBtnDisabled,
          ]}
          onPress={markAllRead}
          disabled={unreadCount === 0}
        >
          <Text
            style={[
              styles.readBtnText,
              unreadCount === 0 && styles.readBtnTextDisabled,
            ]}
          >
            Read All
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.summaryCard}>
        <View style={styles.summaryIcon}>
          <Ionicons name="notifications-outline" size={26} color={UI.teal} />
        </View>

        <View style={styles.summaryTextWrap}>
          <Text style={styles.summaryTitle}>Marketing Alerts</Text>
          <Text style={styles.summaryText}>
            Track PDF assignments, submitted work, leaves, issues, bookings and site visits.
          </Text>
        </View>
      </View>

      {notifications.length === 0 ? (
        <View style={styles.emptyCard}>
          <View style={styles.emptyIcon}>
            <Ionicons name="notifications-off-outline" size={30} color={UI.muted} />
          </View>

          <Text style={styles.emptyTitle}>No notifications yet</Text>
          <Text style={styles.emptyText}>
            Alerts will appear here when executives submit work, raise issues or apply leave.
          </Text>
        </View>
      ) : (
        notifications.map((item, index) => (
          <TouchableOpacity
            key={`${item.id}-${index}`}
            activeOpacity={0.85}
            style={[
              styles.notificationCard,
              item.read !== true && styles.notificationCardUnread,
            ]}
            onPress={() => markSingleRead(item)}
          >
            <View
              style={[
                styles.iconCircle,
                item.read !== true && styles.iconCircleActive,
              ]}
            >
              <Ionicons
                name={item.icon || 'notifications-outline'}
                size={21}
                color={item.read !== true ? UI.teal : UI.muted}
              />
            </View>

            <View style={styles.notificationTextWrap}>
              <View style={styles.titleRow}>
                <Text style={styles.notificationTitle} numberOfLines={1}>
                  {item.title}
                </Text>

                {item.read !== true ? <View style={styles.unreadDot} /> : null}
              </View>

              <Text style={styles.notificationMessage}>
                {item.message || 'No message details available.'}
              </Text>

              <View style={styles.metaRow}>
                <Text style={styles.notificationTime}>
                  {formatDateTime(item.createdAt)}
                </Text>

                {!!item.category && (
                  <Text style={styles.categoryText}>{item.category}</Text>
                )}
              </View>
            </View>
          </TouchableOpacity>
        ))
      )}
    </ManagerShell>
  );
}

const styles = StyleSheet.create({
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 14,
  },
  backBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: UI.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: UI.line,
  },
  headerTextWrap: {
    flex: 1,
  },
  headerTitle: {
    color: UI.navy,
    fontSize: 22,
    fontWeight: '900',
  },
  headerSub: {
    color: UI.muted,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 2,
  },
  readBtn: {
    backgroundColor: '#EAF9F8',
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 14,
  },
  readBtnDisabled: {
    backgroundColor: '#F2F5F9',
  },
  readBtnText: {
    color: UI.teal,
    fontSize: 11,
    fontWeight: '900',
  },
  readBtnTextDisabled: {
    color: UI.muted,
  },
  summaryCard: {
    backgroundColor: '#EAF9F8',
    borderRadius: 22,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#CDEFEA',
  },
  summaryIcon: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: UI.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },
  summaryTextWrap: {
    flex: 1,
  },
  summaryTitle: {
    color: UI.navy,
    fontSize: 16,
    fontWeight: '900',
  },
  summaryText: {
    color: UI.muted,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 3,
    lineHeight: 18,
  },
  notificationCard: {
    backgroundColor: UI.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: UI.line,
    padding: 14,
    flexDirection: 'row',
    marginBottom: 12,
  },
  notificationCardUnread: {
    borderColor: '#CDEFEA',
    backgroundColor: '#FFFFFF',
  },
  iconCircle: {
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: '#F2F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  iconCircleActive: {
    backgroundColor: '#EAF9F8',
  },
  notificationTextWrap: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  notificationTitle: {
    flex: 1,
    color: UI.navy,
    fontSize: 14.5,
    fontWeight: '900',
  },
  unreadDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: UI.teal,
    marginLeft: 8,
  },
  notificationMessage: {
    color: UI.muted,
    fontSize: 12.5,
    fontWeight: '700',
    marginTop: 4,
    lineHeight: 18,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 7,
  },
  notificationTime: {
    flex: 1,
    color: '#9AA6B8',
    fontSize: 11,
    fontWeight: '700',
  },
  categoryText: {
    color: UI.teal,
    fontSize: 10.5,
    fontWeight: '900',
    backgroundColor: '#EAF9F8',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    overflow: 'hidden',
  },
  emptyCard: {
    backgroundColor: UI.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: UI.line,
    padding: 22,
    alignItems: 'center',
  },
  emptyIcon: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#F2F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  emptyTitle: {
    color: UI.navy,
    fontSize: 16,
    fontWeight: '900',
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