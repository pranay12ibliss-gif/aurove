import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { OperationsShell, PageTitle, SectionTitle, COLORS, SHADOW } from './OperationsShared';

export default function OperationsPerformanceScreen({ navigation }) {
  const stats = [
    { label: 'Productivity', value: '87%', icon: 'trending-up-outline', color: '#1A79C6', bg: '#E6F1FA' },
    { label: 'Team Efficiency', value: '80%', icon: 'people-outline', color: '#0BA16D', bg: '#E7F8EE' },
    { label: 'Issue Closure', value: '82%', icon: 'alert-circle-outline', color: '#F18F35', bg: '#FEF4EA' },
    { label: 'Compliance', value: '89%', icon: 'shield-checkmark-outline', color: '#6E45C1', bg: '#F0EAF9' },
  ];

  const trends = [
    { day: 'Mon', value: 72 },
    { day: 'Tue', value: 78 },
    { day: 'Wed', value: 83 },
    { day: 'Thu', value: 85 },
    { day: 'Fri', value: 81 },
  ];

  const maxVal = 100;
  const minVal = 60;
  const range = maxVal - minVal; // 40

  const depts = [
    { name: 'Sales', val: 88, growth: '6%', icon: 'cart-outline', color: '#1A79C6', bg: '#E6F1FA' },
    { name: 'CRM', val: 85, growth: '5%', icon: 'person-outline', color: '#0BA16D', bg: '#E7F8EE' },
    { name: 'Marketing', val: 83, growth: '4%', icon: 'megaphone-outline', color: '#6E45C1', bg: '#F0EAF9' },
    { name: 'Operations', val: 90, growth: '7%', icon: 'settings-outline', color: '#051945', bg: '#EDEFF4' },
  ];

  return (
    <OperationsShell navigation={navigation} active="Reports">
      <PageTitle
        title="Performance Overview"
        subtitle="Overall performance analytics."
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

      {/* Performance Trend Chart */}
      <SectionTitle title="Performance Trend" />
      <View style={styles.chartCard}>
        <View style={styles.chartHeader}>
          <Text style={styles.chartTitle}></Text>
          <View style={styles.dropdownBtn}>
            <Text style={styles.dropdownText}>This Week</Text>
            <Ionicons name="chevron-down" size={14} color={COLORS.navy} style={{ marginLeft: 4 }} />
          </View>
        </View>

        <View style={styles.chartContainer}>
          <View style={styles.yAxis}>
            <Text style={styles.yText}>100%</Text>
            <Text style={styles.yText}>90%</Text>
            <Text style={styles.yText}>80%</Text>
            <Text style={styles.yText}>70%</Text>
            <Text style={styles.yText}>60%</Text>
          </View>

          <View style={styles.chartGrid}>
            {[100, 90, 80, 70, 60].map(val => (
              <View key={val} style={[styles.gridLine, { bottom: `${((val - minVal) / range) * 100}%` }]} />
            ))}

            {/* Custom line chart overlay */}
            <View style={styles.lineOverlay}>
              {trends.map((item, idx) => {
                const bottomPct = `${((item.value - minVal) / range) * 100}%`;
                const leftPct = `${10 + idx * 20}%`;
                return (
                  <View key={idx} style={[styles.chartPoint, { left: leftPct, bottom: bottomPct }]}>
                    <View style={styles.pointDot} />
                    <Text style={styles.pointVal}>{item.value}%</Text>
                  </View>
                );
              })}

              {/* Connecting line segments */}
              <View style={[styles.lineSegment, { left: '10%', bottom: '30%', width: '20%', height: '15%', borderTopWidth: 2, borderColor: '#1A79C6', transform: [{ rotate: '27deg' }], transformOrigin: 'left bottom' }]} />
              <View style={[styles.lineSegment, { left: '30%', bottom: '45%', width: '20%', height: '12%', borderTopWidth: 2, borderColor: '#1A79C6', transform: [{ rotate: '20deg' }], transformOrigin: 'left bottom' }]} />
              <View style={[styles.lineSegment, { left: '50%', bottom: '57.5%', width: '20%', height: '5%', borderTopWidth: 2, borderColor: '#1A79C6', transform: [{ rotate: '8deg' }], transformOrigin: 'left bottom' }]} />
              <View style={[styles.lineSegment, { left: '70%', bottom: '62.5%', width: '20%', height: '10%', borderTopWidth: 2, borderColor: '#1A79C6', transform: [{ rotate: '-18deg' }], transformOrigin: 'left bottom' }]} />
            </View>
          </View>
        </View>

        <View style={styles.xAxis}>
          {trends.map((item, i) => (
            <Text key={i} style={styles.xAxisText}>{item.day}</Text>
          ))}
        </View>
      </View>

      {/* Department Performance */}
      <SectionTitle title="Department Performance" />
      <View style={styles.deptsCard}>
        {depts.map((dept, i) => (
          <View key={i} style={[styles.deptItem, i !== depts.length - 1 && styles.divider]}>
            <View style={[styles.deptIconWrap, { backgroundColor: dept.bg }]}>
              <Ionicons name={dept.icon} size={18} color={dept.color} />
            </View>
            <View style={styles.deptInfo}>
              <View style={styles.deptHeaderRow}>
                <Text style={styles.deptName}>{dept.name}</Text>
                <View style={styles.deptMetrics}>
                  <Text style={styles.deptVal}>{dept.val}%</Text>
                  <View style={styles.growthContainer}>
                    <Ionicons name="arrow-up" size={10} color="#0BA16D" />
                    <Text style={styles.growthText}>{dept.growth}</Text>
                  </View>
                </View>
              </View>

              {/* Progress bar */}
              <View style={styles.progressBarBg}>
                <View style={[styles.progressBarFill, { width: `${dept.val}%`, backgroundColor: dept.color }]} />
              </View>
            </View>
          </View>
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
  chartCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 16,
    ...SHADOW,
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  chartTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.text,
  },
  dropdownBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F3F8',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  dropdownText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.navy,
  },
  chartContainer: {
    flexDirection: 'row',
    height: 160,
  },
  yAxis: {
    width: 35,
    justifyContent: 'space-between',
    paddingRight: 6,
    paddingBottom: 4,
    alignItems: 'flex-end',
  },
  yText: {
    fontSize: 10,
    color: COLORS.muted,
    fontWeight: '600',
  },
  chartGrid: {
    flex: 1,
    position: 'relative',
    borderLeftWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.line,
  },
  gridLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: '#F0F3F8',
  },
  lineOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  chartPoint: {
    position: 'absolute',
    alignItems: 'center',
    zIndex: 10,
    transform: [{ translateX: -4 }, { translateY: -4 }],
  },
  pointDot: {
    width: 9,
    height: 9,
    borderRadius: 4.5,
    backgroundColor: '#1A79C6',
    borderWidth: 1.5,
    borderColor: COLORS.white,
  },
  pointVal: {
    fontSize: 9.5,
    fontWeight: '850',
    color: COLORS.navy,
    position: 'absolute',
    top: -15,
  },
  lineSegment: {
    position: 'absolute',
    zIndex: 1,
  },
  xAxis: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginLeft: 35,
    marginTop: 6,
    paddingHorizontal: '4%',
  },
  xAxisText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.muted,
  },
  deptsCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 14,
    ...SHADOW,
  },
  deptItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: '#F0F3F8',
  },
  deptIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  deptInfo: {
    flex: 1,
  },
  deptHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  deptName: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.navy,
  },
  deptMetrics: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deptVal: {
    fontSize: 13,
    fontWeight: '850',
    color: COLORS.navy,
    marginRight: 6,
  },
  growthContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E7F8EE',
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4,
  },
  growthText: {
    fontSize: 9.5,
    color: '#0BA16D',
    fontWeight: '800',
    marginLeft: 1,
  },
  progressBarBg: {
    height: 6,
    backgroundColor: '#EDEFF4',
    borderRadius: 3,
    width: '100%',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 3,
  },
});
