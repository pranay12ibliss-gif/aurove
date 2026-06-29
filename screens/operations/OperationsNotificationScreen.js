import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { OperationsShell, PageTitle, COLORS } from './OperationsShared';
import { useApp } from '../../context/AppContext';
import notificationApi from '../../src/api/notificationApi';

function normalizeNotification(item = {}) {
  return {
    id: String(item.id || item.notificationId || Date.now()),
    title: item.title || 'Notification',
    message: item.message || item.description || '',
    category: item.category || item.type || 'General',
    read: item.read === true || item.readStatus === true,
    createdAt: item.createdAt || new Date().toISOString(),
  };
}

export default function OperationsNotificationScreen({ navigation }) {
  const app = useApp();
  const [backendRows, setBackendRows] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      const userId = app?.auth?.user?.userId || app?.auth?.user?.id || app?.currentUser?.userId || app?.currentUser?.id;
      if (!userId) return;
      setLoading(true);
      try {
        const rows = await notificationApi.getUserNotifications(userId);
        if (active && Array.isArray(rows)) setBackendRows(rows.map(normalizeNotification));
      } catch (error) {
        // AppContext notifications remain visible if backend is not available.
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, [app?.auth?.user?.userId, app?.currentUser?.id]);

  const rows = useMemo(() => {
    const localRows = typeof app?.getNotifications === 'function'
      ? app.getNotifications('Operations Head')
      : Array.isArray(app?.notifications)
        ? app.notifications.filter(item => String(item.role || item.targetRole || '').includes('Operations'))
        : [];
    const map = new Map();
    [...backendRows, ...localRows.map(normalizeNotification)].forEach(item => map.set(item.id, item));
    return Array.from(map.values()).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [backendRows, app?.notifications]);

  return (
    <OperationsShell navigation={navigation} active="More" showBack={true}>
      <PageTitle title="Notifications" subtitle="Bookings, leaves, issues, payments and system alerts" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {loading ? <Text style={styles.emptyText}>Loading notifications...</Text> : null}
        {rows.length === 0 && !loading ? (
          <View style={styles.emptyCard}>
            <Ionicons name="notifications-outline" size={42} color={COLORS.muted} />
            <Text style={styles.emptyTitle}>No notifications yet</Text>
            <Text style={styles.emptyText}>New backend and app alerts will appear here.</Text>
          </View>
        ) : rows.map(item => (
          <TouchableOpacity key={item.id} activeOpacity={0.85} style={[styles.card, !item.read && styles.unreadCard]}>
            <View style={styles.iconWrap}>
              <Ionicons name="notifications-outline" size={22} color={COLORS.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.message}>{item.message}</Text>
              <Text style={styles.date}>{new Date(item.createdAt).toLocaleString()}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </OperationsShell>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 110 },
  emptyCard: { backgroundColor: '#FFFFFF', borderRadius: 22, padding: 24, alignItems: 'center', borderWidth: 1, borderColor: '#E5EAF2' },
  emptyTitle: { marginTop: 12, fontSize: 17, fontWeight: '800', color: COLORS.primary },
  emptyText: { marginTop: 6, fontSize: 13, color: COLORS.muted, textAlign: 'center' },
  card: { flexDirection: 'row', backgroundColor: '#FFFFFF', borderRadius: 18, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: '#E5EAF2' },
  unreadCard: { borderColor: '#0C65A8' },
  iconWrap: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#EEF7FF', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  title: { fontSize: 15, fontWeight: '800', color: COLORS.primary },
  message: { marginTop: 4, fontSize: 13, lineHeight: 18, color: COLORS.muted },
  date: { marginTop: 8, fontSize: 11.5, color: '#8A94A8', fontWeight: '600' },
});
