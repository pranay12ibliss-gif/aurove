import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { OperationsShell, PageTitle, SectionTitle, COLORS, SHADOW } from './OperationsShared';

export default function OperationsFinanceMonitorScreen({ navigation }) {
  const stats = [
    { label: 'Total Revenue', value: '₹8.45 Cr', icon: 'cash-outline', color: '#0BA16D', bg: '#E7F8EE' },
    { label: 'Total Collections', value: '₹7.32 Cr', icon: 'wallet-outline', color: '#1A79C6', bg: '#E6F1FA' },
    { label: 'Total Expenses', value: '₹2.18 Cr', icon: 'document-text-outline', color: '#F18F35', bg: '#FEF4EA' },
    { label: 'Profit Margin', value: '25.4%', icon: 'pie-chart-outline', color: '#6E45C1', bg: '#F0EAF9' },
  ];

  const chartData = [
    { label: 'Week 1', rev: 6.20, col: 5.40 },
    { label: 'Week 2', rev: 7.10, col: 6.15 },
    { label: 'Week 3', rev: 8.30, col: 7.05 },
    { label: 'Week 4', rev: 8.45, col: 7.32 },
  ];

  const maxVal = 10;

  const transactions = [
    { title: 'Collection Received', desc: 'Project Emerald Heights', value: '₹1.25 Cr', time: 'Today, 10:30 AM', color: '#0BA16D', bg: '#E7F8EE', icon: 'arrow-down-outline' },
    { title: 'Payment Made', desc: 'Vendor Payment – UltraTech Cement', value: '₹35.60 L', time: 'Today, 09:15 AM', color: '#F18F35', bg: '#FEF4EA', icon: 'arrow-up-outline' },
    { title: 'Salary Processed', desc: 'May 2025 Payroll', value: '₹18.75 L', time: 'Yesterday, 06:45 PM', color: '#6E45C1', bg: '#F0EAF9', icon: 'people-outline' },
  ];

  const reports = [
    { label: 'P&L Statement', icon: 'document-text-outline', color: '#1A79C6', bg: '#E6F1FA' },
    { label: 'Expense Report', icon: 'analytics-outline', color: '#0BA16D', bg: '#E7F8EE' },
    { label: 'Collection Report', icon: 'bar-chart-outline', color: '#6E45C1', bg: '#F0EAF9' },
  ];

  return (
    <OperationsShell navigation={navigation} active="Systems">
      <PageTitle
        title="Finance Monitor"
        subtitle="Financial overview and monitoring."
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

      {/* Revenue vs Collections Chart */}
      <SectionTitle title="Revenue vs Collections" />
      <View style={styles.chartCard}>
        <View style={styles.chartHeader}>
          <View style={styles.legendContainer}>
            <View style={styles.legendItem}>
              <View style={[styles.legendSquare, { backgroundColor: '#1A79C6' }]} />
              <Text style={styles.legendText}>Revenue (₹ Cr)</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendSquare, { backgroundColor: '#0BA16D' }]} />
              <Text style={styles.legendText}>Collections (₹ Cr)</Text>
            </View>
          </View>
        </View>

        <View style={styles.chartArea}>
          <View style={styles.yAxis}>
            <Text style={styles.yText}>10</Text>
            <Text style={styles.yText}>8</Text>
            <Text style={styles.yText}>6</Text>
            <Text style={styles.yText}>4</Text>
            <Text style={styles.yText}>2</Text>
            <Text style={styles.yText}>0</Text>
          </View>

          <View style={styles.chartBars}>
            {[10, 8, 6, 4, 2, 0].map(val => (
              <View key={val} style={[styles.gridLine, { bottom: `${(val / maxVal) * 100}%` }]} />
            ))}

            {chartData.map((d, i) => {
              const revHeight = `${(d.rev / maxVal) * 100}%`;
              const colHeight = `${(d.col / maxVal) * 100}%`;
              return (
                <View key={i} style={styles.barGroup}>
                  <View style={styles.barsContainer}>
                    <View style={styles.barCol}>
                      <Text style={styles.barValueText}>{d.rev.toFixed(2)}</Text>
                      <View style={[styles.barRect, { height: revHeight, backgroundColor: '#1A79C6' }]} />
                    </View>
                    <View style={styles.barCol}>
                      <Text style={styles.barValueText}>{d.col.toFixed(2)}</Text>
                      <View style={[styles.barRect, { height: colHeight, backgroundColor: '#0BA16D' }]} />
                    </View>
                  </View>
                  <Text style={styles.xLabel} numberOfLines={1}>{d.label}</Text>
                </View>
              );
            })}
          </View>
        </View>
      </View>

      {/* Recent Transactions */}
      <SectionTitle title="Recent Transactions" action="View All" onAction={() => {}} />
      <View style={styles.listCard}>
        {transactions.map((tx, i) => (
          <TouchableOpacity
            key={i}
            activeOpacity={0.7}
            style={[styles.listItem, i !== transactions.length - 1 && styles.listDivider]}
          >
            <View style={[styles.listIconWrap, { backgroundColor: tx.bg }]}>
              <Ionicons name={tx.icon} size={18} color={tx.color} />
            </View>
            <View style={styles.txInfo}>
              <Text style={styles.txTitle}>{tx.title}</Text>
              <Text style={styles.txDesc}>{tx.desc}</Text>
            </View>
            <View style={styles.txRight}>
              <Text style={[styles.txValueText, { color: tx.color }]}>{tx.value}</Text>
              <Text style={styles.txTime}>{tx.time}</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={COLORS.muted} style={{ marginLeft: 4 }} />
          </TouchableOpacity>
        ))}
      </View>

      {/* Finance Reports */}
      <SectionTitle title="Finance Reports" />
      <View style={styles.reportsGrid}>
        {reports.map((report, i) => (
          <TouchableOpacity
            key={i}
            activeOpacity={0.8}
            style={styles.reportTile}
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
    justifyContent: 'flex-end',
    marginBottom: 16,
  },
  legendContainer: {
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
    fontSize: 10.5,
    fontWeight: '600',
    color: COLORS.text,
  },
  chartArea: {
    flexDirection: 'row',
    height: 180,
  },
  yAxis: {
    width: 25,
    justifyContent: 'space-between',
    paddingRight: 6,
    paddingBottom: 20,
    alignItems: 'flex-end',
  },
  yText: {
    fontSize: 10,
    color: COLORS.muted,
    fontWeight: '600',
  },
  chartBars: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingBottom: 20,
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
  barGroup: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    width: '22%',
    zIndex: 2,
  },
  barsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
    height: '100%',
    alignItems: 'flex-end',
  },
  barCol: {
    width: '45%',
    height: '100%',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  barValueText: {
    fontSize: 8.5,
    fontWeight: '800',
    color: COLORS.navy,
    marginBottom: 2,
  },
  barRect: {
    width: '100%',
    borderRadius: 3,
  },
  xLabel: {
    fontSize: 9.5,
    fontWeight: '600',
    color: COLORS.muted,
    marginTop: 6,
    position: 'absolute',
    bottom: -18,
    width: 60,
    textAlign: 'center',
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
  txInfo: {
    flex: 1,
  },
  txTitle: {
    fontSize: 12.5,
    fontWeight: '800',
    color: COLORS.navy,
  },
  txDesc: {
    fontSize: 10.5,
    color: COLORS.text,
    marginTop: 2,
  },
  txRight: {
    alignItems: 'flex-end',
    marginRight: 4,
  },
  txValueText: {
    fontSize: 13,
    fontWeight: '950',
  },
  txTime: {
    fontSize: 9.5,
    color: COLORS.muted,
    marginTop: 2,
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
