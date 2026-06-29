import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { OperationsShell, PageTitle, SectionTitle, COLORS, SHADOW } from './OperationsShared';

export default function OperationsCoordinationHubScreen({ navigation }) {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [toast, setToast] = useState('');

  const showToast = text => {
    setToast(text);
    setTimeout(() => setToast(''), 1500);
  };

  const stats = [
    { label: 'Open Items', value: '18', icon: 'git-branch-outline', color: '#1A79C6', bg: '#E6F1FA' },
    { label: 'In Progress', value: '12', icon: 'time-outline', color: '#F18F35', bg: '#FEF4EA' },
    { label: 'Resolved', value: '36', icon: 'checkmark-circle-outline', color: '#0BA16D', bg: '#E7F8EE' },
    { label: 'Escalated', value: '05', icon: 'alert-circle-outline', color: '#E54555', bg: '#FBECEE' },
  ];

  const categories = ['All', 'Sales', 'CRM', 'Operations', 'Marketing'];

  const allTasks = [
    { id: 1, title: 'Sales–CRM Lead Handoff', dept: 'Sales -> CRM', due: 'Due May 17, 2025', status: 'In Progress', statusColor: '#1A79C6', statusBg: '#E6F1FA', priority: 'High', priorityColor: '#E54555', priorityIcon: 'arrow-up', filterDept: 'Sales' },
    { id: 2, title: 'Operations Site Visit Support', dept: 'Operations -> Sales', due: 'Due May 16, 2025', status: 'Open', statusColor: '#0BA16D', statusBg: '#E7F8EE', priority: 'Medium', priorityColor: '#F18F35', priorityIcon: 'remove', filterDept: 'Operations' },
    { id: 3, title: 'Marketing Material Request', dept: 'Marketing -> Operations', due: 'Due May 18, 2025', status: 'In Progress', statusColor: '#1A79C6', statusBg: '#E6F1FA', priority: 'High', priorityColor: '#E54555', priorityIcon: 'arrow-up', filterDept: 'Marketing' },
    { id: 4, title: 'Telecaller Follow-up Sync', dept: 'CRM -> Sales', due: 'Due May 15, 2025', status: 'Open', statusColor: '#0BA16D', statusBg: '#E7F8EE', priority: 'Low', priorityColor: '#0BA16D', priorityIcon: 'arrow-down', filterDept: 'CRM' },
    { id: 5, title: 'Customer Visit Scheduling', dept: 'Sales -> Operations', due: 'Due May 17, 2025', status: 'In Progress', statusColor: '#1A79C6', statusBg: '#E6F1FA', priority: 'Medium', priorityColor: '#F18F35', priorityIcon: 'remove', filterDept: 'Sales' },
  ];

  const filteredTasks = selectedFilter === 'All'
    ? allTasks
    : allTasks.filter(t => t.filterDept === selectedFilter);

  return (
    <OperationsShell navigation={navigation} active="More">
      <PageTitle
        title="Coordination Hub"
        subtitle="Cross-department coordination and task handoffs."
      />

      {/* Stats Cards */}
      <View style={styles.statsRow}>
        {stats.map((stat, i) => (
          <View key={i} style={styles.statCard}>
            <View style={[styles.statIconContainer, { backgroundColor: stat.bg }]}>
              {stat.icon === 'git-branch-outline' ? (
                <Ionicons name="git-merge-outline" size={22} color={stat.color} />
              ) : (
                <Ionicons name={stat.icon} size={22} color={stat.color} />
              )}
            </View>
            <Text style={styles.statLabel} numberOfLines={1}>{stat.label}</Text>
            <Text style={[styles.statValue, { color: COLORS.navy }]}>{stat.value}</Text>
          </View>
        ))}
      </View>

      {/* Filters Horizontal list */}
      <View style={styles.filterWrapper}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
          {categories.map(cat => {
            const isActive = selectedFilter === cat;
            return (
              <TouchableOpacity
                key={cat}
                activeOpacity={0.8}
                style={[styles.filterChip, isActive && styles.filterChipActive]}
                onPress={() => setSelectedFilter(cat)}
              >
                <Text style={[styles.filterChipText, isActive && styles.filterChipTextActive]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Coordination list */}
      <View style={styles.listCard}>
        {filteredTasks.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="documents-outline" size={40} color={COLORS.muted} />
            <Text style={styles.emptyText}>No tasks found for {selectedFilter}</Text>
          </View>
        ) : (
          filteredTasks.map((task, i) => (
            <TouchableOpacity
              key={task.id}
              activeOpacity={0.75}
              style={[styles.listItem, i !== filteredTasks.length - 1 && styles.listDivider]}
              onPress={() => showToast(`Opening Handoff details for ${task.title}...`)}
            >
              <View style={[styles.listIconWrap, { backgroundColor: task.statusBg }]}>
                <Ionicons
                  name={task.filterDept === 'Sales' ? 'cart-outline' :
                        task.filterDept === 'CRM' ? 'person-outline' :
                        task.filterDept === 'Marketing' ? 'megaphone-outline' : 'settings-outline'}
                  size={18}
                  color={task.statusColor}
                />
              </View>
              <View style={styles.taskInfo}>
                <Text style={styles.taskTitle}>{task.title}</Text>
                <Text style={styles.taskDept}>{task.dept}</Text>
                <View style={styles.dueRow}>
                  <Ionicons name="calendar-outline" size={12} color={COLORS.muted} style={{ marginRight: 4 }} />
                  <Text style={styles.taskDue}>{task.due}</Text>
                </View>
              </View>
              <View style={styles.taskRight}>
                <View style={[styles.tag, { backgroundColor: task.statusBg }]}>
                  <Text style={[styles.tagText, { color: task.statusColor }]}>{task.status}</Text>
                </View>
                <View style={styles.priorityRow}>
                  <Ionicons name={task.priorityIcon} size={12} color={task.priorityColor} style={{ marginRight: 2 }} />
                  <Text style={[styles.priorityText, { color: task.priorityColor }]}>{task.priority}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={16} color={COLORS.muted} style={{ marginLeft: 6 }} />
            </TouchableOpacity>
          ))
        )}
      </View>

      {toast ? (
        <View style={styles.toast}>
          <Text style={styles.toastText}>{toast}</Text>
        </View>
      ) : null}
    </OperationsShell>
  );
}

const styles = StyleSheet.create({
  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  statCard: {
    width: '23%',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 10,
    alignItems: 'center',
    ...SHADOW,
  },
  statIconContainer: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  statLabel: {
    fontSize: 9.5,
    fontWeight: '600',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 15.5,
    fontWeight: '900',
  },
  filterWrapper: {
    marginTop: 18,
    marginBottom: 12,
  },
  filterScroll: {
    alignItems: 'center',
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    marginRight: 10,
  },
  filterChipActive: {
    backgroundColor: COLORS.navy,
    borderColor: COLORS.navy,
  },
  filterChipText: {
    fontSize: 12.5,
    fontWeight: '800',
    color: COLORS.text,
  },
  filterChipTextActive: {
    color: COLORS.white,
  },
  listCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 14,
    ...SHADOW,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  listDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#F0F3F8',
  },
  listIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  taskInfo: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.navy,
  },
  taskDept: {
    fontSize: 11,
    color: COLORS.text,
    marginTop: 2,
  },
  dueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  taskDue: {
    fontSize: 10,
    color: COLORS.muted,
  },
  taskRight: {
    alignItems: 'flex-end',
    marginRight: 4,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 4,
  },
  tagText: {
    fontSize: 10,
    fontWeight: '800',
  },
  priorityRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  priorityText: {
    fontSize: 10,
    fontWeight: '700',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 13,
    color: COLORS.muted,
    marginTop: 10,
    fontWeight: '600',
  },
  toast: {
    position: 'absolute',
    left: 18,
    right: 18,
    bottom: 20,
    backgroundColor: COLORS.navy,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 50,
  },
  toastText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '800',
  },
});
