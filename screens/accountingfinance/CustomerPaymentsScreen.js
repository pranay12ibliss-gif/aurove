import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FinanceShell, PageTitle, COLORS, SHADOW } from './FinanceShared';

export default function CustomerPaymentsScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('All');

  const stats = [
    { label: 'Today Received', value: '₹2.4L', icon: 'arrow-down', color: COLORS.green, bg: COLORS.greenSoft },
    { label: 'Pending Dues', value: '₹4.2L', icon: 'time-outline', color: COLORS.orange, bg: COLORS.orangeSoft },
    { label: 'Overdue', value: '₹86K', icon: 'alert-circle-outline', color: COLORS.red, bg: COLORS.redSoft },
    { label: 'Verified', value: '28', icon: 'shield-checkmark-outline', color: COLORS.purple, bg: COLORS.purpleSoft },
  ];

  const tabs = ['All', 'Received', 'Pending', 'Overdue'];

  const collections = [
    { name: 'Rohan Singh', ref: 'Booking Advance', amount: '₹1.5L', mode: 'UPI', status: 'Received', color: COLORS.green, initial: 'RS' },
    { name: 'Priya Reddy', ref: 'Installment 2', amount: '₹85K', mode: 'Bank Transfer', status: 'Pending', color: COLORS.orange, initial: 'PR' },
    { name: 'Ahmed Khan', ref: 'Site Visit Token', amount: '₹25K', mode: 'Cash', status: 'Verified', color: COLORS.purple, initial: 'AK' },
    { name: 'Sandeep Rao', ref: 'Final Adjustment', amount: '₹61K', mode: 'Bank Transfer', status: 'Overdue', color: COLORS.red, initial: 'SR' },
  ];

  const insights = [
    { text: 'Today\'s collections are ₹1.2L higher than yesterday.', color: COLORS.green },
    { text: '₹86K is overdue from 4 customers.', color: COLORS.orange },
    { text: '28 payments verified this week.', color: COLORS.purple },
  ];

  return (
    <FinanceShell navigation={navigation} active="Payments">
      <PageTitle 
        title="Customer Payments" 
        subtitle="Track booking advances, collections and pending dues." 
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

      <View style={styles.tabRow}>
        {tabs.map(tab => (
          <TouchableOpacity 
            key={tab} 
            style={[styles.tabBtn, activeTab === tab && styles.tabBtnActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.sectionHeader}>
        <View style={styles.sectionIconWrap}>
          <Ionicons name="document-text-outline" size={20} color={COLORS.navy} />
        </View>
        <Text style={styles.sectionTitle}>Payment Collections</Text>
      </View>

      <View style={styles.tableBox}>
        <View style={styles.tableHeader}>
          <Text style={[styles.th, { flex: 2 }]}>Customer / Reference</Text>
          <Text style={[styles.th, { flex: 1 }]}>Amount</Text>
          <Text style={[styles.th, { flex: 1.2 }]}>Mode</Text>
          <Text style={[styles.th, { flex: 1, textAlign: 'right' }]}>Status</Text>
        </View>
        
        {collections.map((c, i) => (
          <TouchableOpacity 
            key={i} 
            style={[styles.tr, i === collections.length - 1 && styles.noBorder]}
            onPress={() => navigation?.navigate?.('PaymentDetails')}
          >
            <View style={{ flex: 2, flexDirection: 'row', alignItems: 'center', paddingRight: 8 }}>
              <View style={[styles.avatar, { backgroundColor: c.color + '15' }]}>
                <Text style={[styles.avatarText, { color: c.color }]}>{c.initial}</Text>
              </View>
              <View>
                <Text style={styles.cName}>{c.name}</Text>
                <Text style={styles.cRef}>{c.ref}</Text>
              </View>
            </View>
            <Text style={[styles.td, { flex: 1, fontWeight: '700', color: COLORS.navy }]}>{c.amount}</Text>
            <Text style={[styles.td, { flex: 1.2 }]}>{c.mode}</Text>
            <View style={{ flex: 1, alignItems: 'flex-end' }}>
              <View style={[styles.statusPill, { backgroundColor: c.color + '15' }]}>
                <Text style={[styles.statusText, { color: c.color }]}>{c.status}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.sectionHeader}>
        <View style={styles.sectionIconWrap}>
          <Ionicons name="bar-chart-outline" size={20} color={COLORS.navy} />
        </View>
        <Text style={styles.sectionTitle}>Collection Insights</Text>
      </View>

      <View style={styles.insightsBox}>
        {insights.map((ins, i) => (
          <View key={i} style={styles.insightRow}>
            <View style={[styles.dot, { backgroundColor: ins.color }]} />
            <Text style={styles.insightText}>{ins.text}</Text>
          </View>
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

  tabRow: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 4,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: COLORS.line,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 20,
  },
  tabBtnActive: {
    backgroundColor: COLORS.navy,
  },
  tabText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
  },
  tabTextActive: {
    color: COLORS.white,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: COLORS.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  sectionTitle: {
    color: COLORS.navy,
    fontSize: 18,
    fontWeight: '800',
  },

  tableBox: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
    marginBottom: 28,
    overflow: 'hidden',
    ...SHADOW,
  },
  tableHeader: {
    flexDirection: 'row',
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: COLORS.bg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
  },
  th: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '600',
  },
  tr: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
  },
  noBorder: {
    borderBottomWidth: 0,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 14,
    fontWeight: '700',
  },
  cName: {
    color: COLORS.navy,
    fontSize: 13.5,
    fontWeight: '700',
    marginBottom: 2,
  },
  cRef: {
    color: COLORS.text,
    fontSize: 11,
  },
  td: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '500',
  },
  statusPill: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },

  insightsBox: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 16,
    ...SHADOW,
  },
  insightRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 6,
    marginRight: 10,
  },
  insightText: {
    flex: 1,
    color: COLORS.navy,
    fontSize: 13.5,
    lineHeight: 20,
    fontWeight: '500',
  },
});
