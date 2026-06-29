import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FinanceShell, PageTitle, COLORS, SHADOW } from './FinanceShared';

export default function FinanceDashboardScreen({ navigation }) {
  const stats = [
    { label: 'Collections', value: '₹18.4L', icon: 'wallet-outline', color: COLORS.green, bg: COLORS.greenSoft },
    { label: 'Pending Payments', value: '₹4.2L', icon: 'document-text-outline', color: COLORS.orange, bg: COLORS.orangeSoft },
    { label: 'Vendor Dues', value: '₹2.8L', icon: 'person-outline', color: COLORS.purple, bg: COLORS.purpleSoft },
    { label: 'Payroll This Month', value: '₹6.5L', icon: 'people-outline', color: COLORS.blue, bg: COLORS.blueSoft },
  ];

  const quickLinks = [
    { label: 'Customer\nPayments', icon: 'person-circle-outline', route: 'CustomerPayments' },
    { label: 'Vendor\nPayments', icon: 'bus-outline', route: 'VendorPayments' },
    { label: 'Payroll', icon: 'people-circle-outline', route: 'PayrollProcessing' },
    { label: 'Reports', icon: 'document-outline', route: 'FinancialReports' },
  ];

  const summaryItems = [
    { label: 'Customer payments received', value: '₹2.4L', type: 'in', color: COLORS.green },
    { label: 'Pending approvals', value: '12', type: 'warn', color: COLORS.orange },
    { label: 'Vendor payouts due', value: '₹95K', type: 'out', color: COLORS.purple },
    { label: 'Salary processing', value: '38 employees', type: 'info', color: COLORS.blue },
  ];

  const transactions = [
    { title: 'Booking Advance - Rohan Singh', date: '07 Jun 2025 • 10:30 AM', amount: '₹1.5L', status: 'Received', type: 'in' },
    { title: 'Vendor Payment - South Zone Hoarding', date: '07 Jun 2025 • 09:45 AM', amount: '₹28K', status: 'Pending', type: 'out' },
    { title: 'Salary Batch - June Payroll', date: '07 Jun 2025 • 09:15 AM', amount: '₹6.5L', status: 'Processing', type: 'info' },
  ];

  return (
    <FinanceShell navigation={navigation} active="Dashboard" hideBack>
      <PageTitle 
        title="Finance Dashboard" 
        subtitle="Track payments, collections, vendor dues, payroll and budget performance." 
      />

      <View style={styles.statGrid}>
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

      <Text style={styles.sectionTitle}>Quick Access</Text>
      <View style={styles.quickGrid}>
        {quickLinks.map((q, i) => (
          <TouchableOpacity 
            key={i} 
            style={styles.quickCard}
            onPress={() => navigation?.navigate?.(q.route)}
          >
            <View style={styles.quickIconWrap}>
              <Ionicons name={q.icon} size={24} color={COLORS.teal} />
            </View>
            <Text style={styles.quickLabel}>{q.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.cardBox}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Today's Financial Summary</Text>
          <Ionicons name="trending-up" size={18} color={COLORS.green} />
        </View>
        {summaryItems.map((item, i) => (
          <View key={i} style={[styles.summaryRow, i === summaryItems.length - 1 && styles.noBorder]}>
            <View style={[styles.summaryIcon, { borderColor: item.color }]}>
              {item.type === 'in' && <Ionicons name="arrow-down" size={16} color={item.color} />}
              {item.type === 'warn' && <Ionicons name="clipboard-outline" size={16} color={item.color} />}
              {item.type === 'out' && <Ionicons name="document-text-outline" size={16} color={item.color} />}
              {item.type === 'info' && <Ionicons name="people-outline" size={16} color={item.color} />}
            </View>
            <Text style={styles.summaryLabel}>{item.label}</Text>
            <Text style={[styles.summaryValue, { color: item.color }]}>{item.value}</Text>
          </View>
        ))}
      </View>

      <View style={styles.cardBox}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Recent Transactions</Text>
          <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={styles.viewAllText}>View All</Text>
            <Ionicons name="chevron-forward" size={14} color={COLORS.blue} />
          </TouchableOpacity>
        </View>
        {transactions.map((tx, i) => (
          <View key={i} style={[styles.txRow, i === transactions.length - 1 && styles.noBorder]}>
            <View style={[styles.txIcon, 
              tx.type === 'in' && { borderColor: COLORS.green },
              tx.type === 'out' && { borderColor: COLORS.orange },
              tx.type === 'info' && { borderColor: COLORS.purple }
            ]}>
              {tx.type === 'in' && <Ionicons name="arrow-down" size={16} color={COLORS.green} />}
              {tx.type === 'out' && <Ionicons name="arrow-up" size={16} color={COLORS.orange} />}
              {tx.type === 'info' && <Ionicons name="refresh" size={16} color={COLORS.purple} />}
            </View>
            <View style={styles.txInfo}>
              <Text style={styles.txTitle}>{tx.title}</Text>
              <Text style={styles.txDate}>{tx.date}</Text>
            </View>
            <View style={styles.txRight}>
              <Text style={styles.txAmount}>{tx.amount}</Text>
              <View style={[styles.statusPill, 
                tx.status === 'Received' && { backgroundColor: COLORS.greenSoft },
                tx.status === 'Pending' && { backgroundColor: COLORS.orangeSoft },
                tx.status === 'Processing' && { backgroundColor: COLORS.blueSoft },
              ]}>
                <Text style={[styles.statusText, 
                  tx.status === 'Received' && { color: COLORS.green },
                  tx.status === 'Pending' && { color: COLORS.orange },
                  tx.status === 'Processing' && { color: COLORS.blue },
                ]}>{tx.status}</Text>
              </View>
            </View>
          </View>
        ))}
      </View>

    </FinanceShell>
  );
}

const styles = StyleSheet.create({
  statGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
    width: '48%',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.line,
    alignItems: 'center',
    ...SHADOW,
  },
  statIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  statLabel: {
    color: COLORS.navy,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '800',
  },
  sectionTitle: {
    color: COLORS.navy,
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 16,
  },
  quickGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  quickCard: {
    width: '23%',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 4,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.line,
    ...SHADOW,
  },
  quickIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.teal + '15',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  quickLabel: {
    color: COLORS.navy,
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
  },
  cardBox: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 16,
    marginBottom: 24,
    ...SHADOW,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    color: COLORS.navy,
    fontSize: 16,
    fontWeight: '800',
  },
  viewAllText: {
    color: COLORS.blue,
    fontSize: 13,
    fontWeight: '600',
    marginRight: 4,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
  },
  noBorder: {
    borderBottomWidth: 0,
    paddingBottom: 0,
  },
  summaryIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  summaryLabel: {
    flex: 1,
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '500',
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '700',
  },
  txRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
  },
  txIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  txInfo: {
    flex: 1,
  },
  txTitle: {
    color: COLORS.navy,
    fontSize: 13.5,
    fontWeight: '700',
    marginBottom: 4,
  },
  txDate: {
    color: COLORS.text,
    fontSize: 11,
  },
  txRight: {
    alignItems: 'flex-end',
  },
  txAmount: {
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 4,
  },
  statusPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '700',
  },
});
