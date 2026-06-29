

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { OperationsShell, PageTitle, SectionTitle, COLORS, SHADOW } from './OperationsShared';

export default function OperationsHRMSScreen({ navigation }) {
  const stats = [
    { label: 'Total Employees', value: '156', icon: 'people-outline', color: '#1A79C6', bg: '#E6F1FA' },
    { label: 'Present Today', value: '132', icon: 'checkmark-circle-outline', color: '#0BA16D', bg: '#E7F8EE' },
    { label: 'Leave Requests', value: '12', icon: 'calendar-outline', color: '#F18F35', bg: '#FEF4EA' },
    { label: 'Open Positions', value: '08', icon: 'briefcase-outline', color: '#6E45C1', bg: '#F0EAF9' },
  ];

  const legends = [
    { label: 'Present', val: '84.6%', count: '132', color: '#0BA16D' },
    { label: 'Absent', val: '9.6%', count: '15', color: '#F18F35' },
    { label: 'Leave', val: '5.8%', count: '9', color: '#6E45C1' },
  ];

  const activities = [
    { title: 'New Employee Joined', desc: 'Amit Verma joined as Marketing Executive', time: '10:30 AM', icon: 'person-add-outline', bg: '#E7F8EE', color: '#0BA16D' },
    { title: 'Leave Request', desc: 'Rahul Singh requested leave on May 16, 2025', time: 'Yesterday', icon: 'calendar-outline', bg: '#FEF4EA', color: '#F18F35' },
    { title: 'Performance Review Due', desc: '5 reviews are pending this week', time: 'May 15, 2025', icon: 'ribbon-outline', bg: '#F0EAF9', color: '#6E45C1' },
  ];

  const reports = [
    { label: 'Attendance Report', icon: 'calendar-outline', color: '#1A79C6', bg: '#E6F1FA' },
    { label: 'Leave Report', icon: 'mail-open-outline', color: '#0BA16D', bg: '#E7F8EE' },
    { label: 'Payroll Summary', icon: 'wallet-outline', color: '#6E45C1', bg: '#F0EAF9' },
  ];

  return (
    <OperationsShell navigation={navigation} active="Systems">
      <PageTitle
        title="HRMS"
        subtitle="Human resource management system."
      />

      {/* Stats Cards */}
      <View style={styles.statsRow}>
        {stats.map((stat, i) => (
          <View key={i} style={styles.statCard}>
            <View style={[styles.statIconContainer, { backgroundColor: stat.bg }]}>
              <Ionicons name={stat.icon} size={22} color={stat.color} />
            </View>
            <Text style={styles.statLabel} numberOfLines={1}>{stat.label}</Text>
            <Text style={[styles.statValue, { color: COLORS.navy }]}>{stat.value}</Text>
          </View>
        ))}
      </View>

      {/* Attendance Overview (Donut Chart) */}
      <SectionTitle title="Attendance Overview" />
      <View style={styles.donutCard}>
        <View style={styles.donutContainer}>
          {/* Left: Donut Visual Representation */}
          <View style={styles.donutVisual}>
            <View style={styles.donutRing}>
              {/* Absent segment slice representation */}
              <View style={styles.absentSlice} />
              {/* Leave segment slice representation */}
              <View style={styles.leaveSlice} />
              {/* Center hole mask */}
              <View style={styles.donutHole}>
                <Text style={styles.donutValueText}>84.6%</Text>
                <Text style={styles.donutLabelText}>Present</Text>
              </View>
            </View>
          </View>

          {/* Right: Legend */}
          <View style={styles.donutLegend}>
            {legends.map((item, i) => (
              <View key={i} style={styles.legendRow}>
                <View style={[styles.legendBullet, { backgroundColor: item.color }]} />
                <Text style={styles.legendLabelText}>{item.label}</Text>
                <Text style={styles.legendValueText}>
                  <Text style={styles.boldVal}>{item.val}</Text>
                  <Text style={styles.countText}> ({item.count})</Text>
                </Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* Recent HR Activities */}
      <SectionTitle title="Recent HR Activities" action="View All" onAction={() => { }} />
      <View style={styles.listCard}>
        {activities.map((item, i) => (
          <TouchableOpacity
            key={i}
            activeOpacity={0.7}
            style={[styles.listItem, i !== activities.length - 1 && styles.listDivider]}
          >
            <View style={[styles.listIconWrap, { backgroundColor: item.bg }]}>
              <Ionicons name={item.icon} size={18} color={item.color} />
            </View>
            <View style={styles.activityInfo}>
              <Text style={styles.activityTitle}>{item.title}</Text>
              <Text style={styles.activityDesc}>{item.desc}</Text>
            </View>
            <View style={styles.activityMeta}>
              <Text style={styles.activityTime}>{item.time}</Text>
              <Ionicons name="chevron-forward" size={16} color={COLORS.muted} />
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* HR Reports */}
      <SectionTitle title="HR Reports" />
      <View style={styles.reportsGrid}>
        {reports.map((report, i) => (
          <TouchableOpacity
            key={i}
            activeOpacity={0.8}
            style={styles.reportTile}
            onPress={() => navigation?.navigate?.('OperationsHRReportDetails', { report })}
          >
            <View style={[styles.reportIconContainer, { backgroundColor: report.bg }]}>
              <Ionicons name={report.icon} size={20} color={report.color} />
            </View>
            <Text style={styles.reportLabel} numberOfLines={2}>{report.label}</Text>
            <Ionicons name="chevron-forward" size={16} color={COLORS.muted} style={styles.tileChevron} />
          </TouchableOpacity>
        ))}
      </View>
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
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 15.5,
    fontWeight: '900',
  },
  donutCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 20,
    ...SHADOW,
  },
  donutContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  donutVisual: {
    width: '50%',
    alignItems: 'center',
  },
  donutRing: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#0BA16D', // Green for Present (majority)
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  absentSlice: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 60,
    height: 60,
    backgroundColor: '#F18F35', // Orange absent segment
    transform: [{ rotate: '120deg' }],
  },
  leaveSlice: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 60,
    height: 60,
    backgroundColor: '#6E45C1', // Purple leave segment
    transform: [{ rotate: '45deg' }],
  },
  donutHole: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  donutValueText: {
    fontSize: 18,
    fontWeight: '900',
    color: COLORS.navy,
  },
  donutLabelText: {
    fontSize: 11,
    color: COLORS.text,
    fontWeight: '600',
    marginTop: 2,
  },
  donutLegend: {
    width: '45%',
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 6,
  },
  legendBullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  legendLabelText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: COLORS.text,
    width: 50,
  },
  legendValueText: {
    fontSize: 12,
    color: COLORS.navy,
  },
  boldVal: {
    fontWeight: '800',
  },
  countText: {
    color: COLORS.text,
    fontSize: 11,
    fontWeight: '500',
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
    paddingVertical: 12,
  },
  listDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#F0F3F8',
  },
  listIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  activityInfo: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.navy,
  },
  activityDesc: {
    fontSize: 10.5,
    color: COLORS.text,
    marginTop: 2,
  },
  activityMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  activityTime: {
    fontSize: 10,
    color: COLORS.muted,
    marginRight: 4,
  },
  reportsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  reportTile: {
    width: '31.5%',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 12,
    ...SHADOW,
    minHeight: 110,
    position: 'relative',
  },
  reportIconContainer: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  reportLabel: {
    fontSize: 10.5,
    fontWeight: '800',
    color: COLORS.navy,
    lineHeight: 14,
    paddingRight: 10,
  },
  tileChevron: {
    position: 'absolute',
    right: 8,
    bottom: 8,
  },
});
