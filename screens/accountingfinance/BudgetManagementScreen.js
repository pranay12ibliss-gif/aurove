import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FinanceShell, PageTitle, COLORS, SHADOW } from './FinanceShared';

export default function BudgetManagementScreen({ navigation }) {
  const stats = [
    { label: 'Budget', value: '₹24.0L', icon: 'wallet-outline', color: COLORS.green, bg: COLORS.greenSoft },
    { label: 'Spent', value: '₹14.8L', icon: 'checkmark-circle-outline', color: COLORS.orange, bg: COLORS.orangeSoft },
    { label: 'Remaining', value: '₹9.2L', icon: 'card-outline', color: COLORS.purple, bg: COLORS.purpleSoft },
    { label: 'Utilization', value: '62%', icon: 'pie-chart-outline', color: COLORS.blue, bg: COLORS.blueSoft },
  ];

  const allocations = [
    { dept: 'Marketing', value: '₹8.0L', percent: 80, color: COLORS.green, icon: 'megaphone-outline' },
    { dept: 'Payroll', value: '₹6.5L', percent: 65, color: COLORS.blue, icon: 'person-outline' },
    { dept: 'Vendor Payouts', value: '₹4.2L', percent: 56, color: COLORS.purple, icon: 'business-outline' },
    { dept: 'Operations', value: '₹3.1L', percent: 52, color: COLORS.orange, icon: 'settings-outline' },
    { dept: 'Misc', value: '₹2.2L', percent: 44, color: COLORS.muted, icon: 'ellipsis-horizontal' },
  ];

  const trends = [
    { week: 'Week 1', spent: 4.2, remaining: 19.8 },
    { week: 'Week 2', spent: 7.8, remaining: 16.2 },
    { week: 'Week 3', spent: 11.2, remaining: 12.8 },
    { week: 'Week 4', spent: 14.8, remaining: 9.2 },
  ];

  const maxTrend = 30; // max Y axis

  const actions = [
    { title: 'Approve Request', subtitle: 'Review and approve\nbudget requests', icon: 'clipboard-outline', color: COLORS.green, bg: COLORS.greenSoft },
    { title: 'Reallocate Budget', subtitle: 'Adjust budget across\ndepartments', icon: 'swap-horizontal', color: COLORS.blue, bg: COLORS.blueSoft },
    { title: 'Freeze Overspend', subtitle: 'Prevent overspending\nand control costs', icon: 'lock-closed-outline', color: COLORS.orange, bg: COLORS.orangeSoft },
  ];

  return (
    <FinanceShell navigation={navigation} active="Budget">
      <PageTitle 
        title="Budget Management" 
        subtitle="Monitor allocation, spending and remaining budget." 
      />

      <View style={styles.statRow}>
        {stats.map((s, i) => (
          <View key={i} style={styles.statCard}>
            <View style={[styles.statIconWrap, { backgroundColor: s.bg }]}>
              <Ionicons name={s.icon} size={22} color={s.color} />
            </View>
            <Text style={styles.statLabel}>{s.label}</Text>
            <Text style={[styles.statValue, { color: s.color }]}>{s.value}</Text>
          </View>
        ))}
      </View>

      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Department Allocation</Text>
        {allocations.map((a, i) => (
          <View key={i} style={styles.allocRow}>
            <View style={styles.allocIcon}>
              <Ionicons name={a.icon} size={16} color={a.color} />
            </View>
            <Text style={styles.allocDept}>{a.dept}</Text>
            <View style={styles.barWrap}>
              <View style={styles.barBg}>
                <View style={[styles.barFill, { width: `${a.percent}%`, backgroundColor: a.color }]} />
              </View>
            </View>
            <Text style={styles.allocPercent}>{a.percent}%</Text>
            <Text style={styles.allocValue}>{a.value}</Text>
          </View>
        ))}
      </View>

      <View style={styles.sectionCard}>
        <View style={styles.trendHeader}>
          <Text style={styles.sectionTitle}>Budget Trend</Text>
          <View style={styles.legendWrap}>
             <View style={styles.legendItem}>
               <View style={[styles.legendDot, { backgroundColor: COLORS.blue }]} />
               <Text style={styles.legendText}>Spent (₹L)</Text>
             </View>
             <View style={styles.legendItem}>
               <View style={[styles.legendDot, { backgroundColor: COLORS.green }]} />
               <Text style={styles.legendText}>Remaining (₹L)</Text>
             </View>
          </View>
        </View>
        
        <View style={styles.chartArea}>
          <View style={styles.yAxis}>
             {[30, 20, 10, 0].map(val => (
               <Text key={val} style={styles.yText}>{val}</Text>
             ))}
          </View>
          
          <View style={styles.chartBars}>
            {[30, 20, 10, 0].map(val => (
               <View key={'line'+val} style={[styles.gridLine, { bottom: (val/maxTrend)*100 + '%' }]} />
            ))}
            
            {trends.map((t, i) => (
              <View key={i} style={styles.barGroup}>
                <View style={styles.barCol}>
                  <Text style={styles.barLabel}>{t.spent}L</Text>
                  <View style={[styles.barRect, { height: (t.spent/maxTrend)*100 + '%', backgroundColor: COLORS.blue }]} />
                </View>
                <View style={styles.barCol}>
                  <Text style={styles.barLabel}>{t.remaining}L</Text>
                  <View style={[styles.barRect, { height: (t.remaining/maxTrend)*100 + '%', backgroundColor: COLORS.green }]} />
                </View>
                <Text style={styles.xLabel}>{t.week}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Budget Actions</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.actionScroll}>
        {actions.map((act, i) => (
          <TouchableOpacity key={i} style={styles.actionCard}>
            <View style={[styles.actionIconWrap, { backgroundColor: act.bg }]}>
              <Ionicons name={act.icon} size={22} color={act.color} />
            </View>
            <Text style={[styles.actionTitle, { color: act.color }]}>{act.title}</Text>
            <Text style={styles.actionSubtitle}>{act.subtitle}</Text>
            <Ionicons name="chevron-forward" size={14} color={act.color} style={styles.actionChevron} />
          </TouchableOpacity>
        ))}
      </ScrollView>

    </FinanceShell>
  );
}

const styles = StyleSheet.create({
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
    width: '23.5%',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 4,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.line,
    ...SHADOW,
  },
  statIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  statLabel: {
    color: COLORS.navy,
    fontSize: 10,
    fontWeight: '600',
    marginBottom: 4,
    textAlign: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '800',
  },

  sectionCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 16,
    marginBottom: 24,
    ...SHADOW,
  },
  sectionTitle: {
    color: COLORS.navy,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 16,
  },

  allocRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  allocIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.bg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  allocDept: {
    width: 80,
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '500',
  },
  barWrap: {
    flex: 1,
    marginHorizontal: 12,
  },
  barBg: {
    height: 10,
    backgroundColor: COLORS.track,
    borderRadius: 5,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 5,
  },
  allocPercent: {
    width: 32,
    color: COLORS.muted,
    fontSize: 11,
    textAlign: 'right',
  },
  allocValue: {
    width: 48,
    color: COLORS.navy,
    fontSize: 12,
    fontWeight: '800',
    textAlign: 'right',
  },

  trendHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  legendWrap: {
    flexDirection: 'row',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 12,
  },
  legendDot: {
    width: 12,
    height: 4,
    borderRadius: 2,
    marginRight: 4,
  },
  legendText: {
    color: COLORS.text,
    fontSize: 11,
  },
  
  chartArea: {
    flexDirection: 'row',
    height: 160,
  },
  yAxis: {
    justifyContent: 'space-between',
    paddingRight: 8,
    paddingBottom: 24,
  },
  yText: {
    color: COLORS.muted,
    fontSize: 10,
  },
  chartBars: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingBottom: 24,
    position: 'relative',
  },
  gridLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: COLORS.line,
    borderStyle: 'dashed',
  },
  barGroup: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    width: 40,
    height: '100%',
    position: 'relative',
  },
  barCol: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: '100%',
  },
  barLabel: {
    fontSize: 9,
    color: COLORS.navy,
    fontWeight: '700',
    marginBottom: 4,
  },
  barRect: {
    width: 14,
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
    marginHorizontal: 2,
  },
  xLabel: {
    position: 'absolute',
    bottom: -20,
    width: '100%',
    textAlign: 'center',
    color: COLORS.muted,
    fontSize: 10,
  },

  actionScroll: {
    marginBottom: 40,
    overflow: 'visible',
  },
  actionCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 16,
    width: 160,
    marginRight: 12,
    ...SHADOW,
    position: 'relative',
  },
  actionIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  actionTitle: {
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 6,
  },
  actionSubtitle: {
    color: COLORS.text,
    fontSize: 10,
    lineHeight: 14,
  },
  actionChevron: {
    position: 'absolute',
    right: 16,
    bottom: 16,
  },
});
