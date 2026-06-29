import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FinanceShell, PageTitle, COLORS, SHADOW } from './FinanceShared';

export default function FinancialReportsScreen({ navigation }) {
  const stats = [
    { label: 'Monthly Revenue', value: '₹18.4L', icon: 'logo-usd', color: COLORS.green, bg: COLORS.greenSoft },
    { label: 'Expenses', value: '₹9.3L', icon: 'arrow-down-outline', color: COLORS.red, bg: COLORS.redSoft },
    { label: 'Net Margin', value: '₹9.1L', icon: 'trending-up-outline', color: COLORS.purple, bg: COLORS.purpleSoft },
    { label: 'ROI', value: '2.0x', icon: 'pie-chart-outline', color: COLORS.blue, bg: COLORS.blueSoft },
  ];

  const snapshotData = [
    { month: 'Jan', rev: 14.6, exp: 7.6 },
    { month: 'Feb', rev: 16.2, exp: 8.1 },
    { month: 'Mar', rev: 17.8, exp: 9.2 },
    { month: 'Apr', rev: 18.4, exp: 9.3 },
  ];
  const maxAxis = 20;

  const highlights = [
    { title: 'Collections growth', value: '+12%', icon: 'trending-up', color: COLORS.green, bg: COLORS.greenSoft },
    { title: 'Vendor cost', value: 'Stable', icon: 'shield-checkmark-outline', color: COLORS.orange, bg: COLORS.orangeSoft },
    { title: 'Payroll variance', value: '-3%', icon: 'trending-down', color: COLORS.purple, bg: COLORS.purpleSoft },
    { title: 'Top payment mode', value: 'UPI', icon: 'flash-outline', color: COLORS.blue, bg: COLORS.blueSoft },
  ];

  const exportOptions = [
    { title: 'PDF', icon: 'document-text-outline', color: COLORS.red },
    { title: 'Excel', icon: 'grid-outline', color: COLORS.green },
    { title: 'Share', icon: 'share-social-outline', color: COLORS.blue },
  ];

  return (
    <FinanceShell navigation={navigation} active="Reports">
      <PageTitle 
        title="Financial Reports" 
        subtitle="Review collections, payouts, payroll and monthly performance." 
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
        <View style={styles.snapHeader}>
          <Text style={styles.sectionTitle}>Monthly Report Snapshot</Text>
          <View style={styles.legendWrap}>
             <View style={styles.legendItem}>
               <View style={[styles.legendSquare, { backgroundColor: COLORS.green }]} />
               <Text style={styles.legendText}>Revenue</Text>
             </View>
             <View style={styles.legendItem}>
               <View style={[styles.legendSquare, { backgroundColor: COLORS.orange }]} />
               <Text style={styles.legendText}>Expenses</Text>
             </View>
          </View>
        </View>

        <View style={styles.chartArea}>
          <View style={styles.yAxis}>
             {[20, 15, 10, 5, 0].map(val => (
               <Text key={val} style={styles.yText}>{val > 0 ? `₹${val}L` : '₹0'}</Text>
             ))}
          </View>
          
          <View style={styles.chartBars}>
            {[20, 15, 10, 5, 0].map(val => (
               <View key={'line'+val} style={[styles.gridLine, { bottom: (val/maxAxis)*100 + '%' }]} />
            ))}
            
            {snapshotData.map((d, i) => (
              <View key={i} style={styles.barGroup}>
                <View style={styles.barCol}>
                  <Text style={[styles.barLabel, { color: COLORS.green }]}>₹{d.rev}L</Text>
                  <View style={[styles.barRect, { height: (d.rev/maxAxis)*100 + '%', backgroundColor: COLORS.green }]} />
                </View>
                <View style={styles.barCol}>
                  <Text style={[styles.barLabel, { color: COLORS.orange }]}>₹{d.exp}L</Text>
                  <View style={[styles.barRect, { height: (d.exp/maxAxis)*100 + '%', backgroundColor: COLORS.orange }]} />
                </View>
                <Text style={styles.xLabel}>{d.month}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      <Text style={[styles.sectionTitle, { marginBottom: 16 }]}>Report Highlights</Text>
      <View style={styles.highlightsGrid}>
        {highlights.map((h, i) => (
          <View key={i} style={styles.hlCard}>
            <View style={[styles.hlIconWrap, { backgroundColor: h.bg }]}>
              <Ionicons name={h.icon} size={18} color={h.color} />
            </View>
            <Text style={styles.hlTitle}>{h.title}</Text>
            <Text style={[styles.hlValue, { color: h.color }]}>{h.value}</Text>
          </View>
        ))}
      </View>

      <Text style={[styles.sectionTitle, { marginBottom: 16 }]}>Export Options</Text>
      <View style={styles.exportRow}>
        {exportOptions.map((e, i) => (
          <TouchableOpacity key={i} style={styles.exportCard}>
            <Ionicons name={e.icon} size={20} color={e.color} />
            <Text style={styles.exportTitle}>{e.title}</Text>
          </TouchableOpacity>
        ))}
      </View>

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
  },

  snapHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  legendWrap: {
    flexDirection: 'row',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 12,
  },
  legendSquare: {
    width: 8,
    height: 8,
    borderRadius: 2,
    marginRight: 4,
  },
  legendText: {
    color: COLORS.text,
    fontSize: 11,
  },
  
  chartArea: {
    flexDirection: 'row',
    height: 180,
  },
  yAxis: {
    justifyContent: 'space-between',
    paddingRight: 8,
    paddingBottom: 24,
  },
  yText: {
    color: COLORS.muted,
    fontSize: 11,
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
    width: 50,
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
    fontSize: 10,
    fontWeight: '800',
    marginBottom: 4,
  },
  barRect: {
    width: 18,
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
    fontSize: 11,
  },

  highlightsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  hlCard: {
    width: '48%',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 16,
    marginBottom: 16,
    alignItems: 'center',
    ...SHADOW,
  },
  hlIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  hlTitle: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
    textAlign: 'center',
  },
  hlValue: {
    fontSize: 16,
    fontWeight: '800',
  },

  exportRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  exportCard: {
    width: '31.5%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingVertical: 14,
    ...SHADOW,
  },
  exportTitle: {
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 8,
  },
});
