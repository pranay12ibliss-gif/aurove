import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FinanceShell, PageTitle, COLORS, SHADOW } from './FinanceShared';

export default function VendorPaymentsScreen({ navigation }) {
  const stats = [
    { label: 'Total Vendors', value: '42', icon: 'people-outline', color: COLORS.green, bg: COLORS.greenSoft },
    { label: 'Due Today', value: '₹95K', icon: 'calendar-outline', color: COLORS.orange, bg: COLORS.orangeSoft },
    { label: 'Approved', value: '₹2.1L', icon: 'checkmark-circle-outline', color: COLORS.purple, bg: COLORS.purpleSoft },
    { label: 'Pending Bills', value: '16', icon: 'document-text-outline', color: COLORS.blue, bg: COLORS.blueSoft },
  ];

  const queue = [
    { vendor: 'South Zone Hoarding', category: 'Advertising', amount: '₹28K', due: 'Due Today', status: 'Pending', color: COLORS.blue, initial: 'SZ' },
    { vendor: 'Skyline Printers', category: 'Print Materials', amount: '₹42K', due: '12 Jun', status: 'Approved', color: COLORS.green, initial: 'SP' },
    { vendor: 'EventSpark', category: 'Event Setup', amount: '₹65K', due: '14 Jun', status: 'Review', color: COLORS.purple, initial: 'ES' },
    { vendor: 'GreenScape Media', category: 'Digital Ads', amount: '₹18K', due: '16 Jun', status: 'Paid', color: COLORS.teal, initial: 'GM' },
  ];

  const approvals = [
    { label: 'Pending approvals', value: '16', icon: 'person-outline', color: COLORS.orange },
    { label: 'Average payout cycle', value: '4.2 days', icon: 'timer-outline', color: COLORS.blue },
    { label: 'Upcoming scheduled payouts', value: '₹3.8L', icon: 'calendar-outline', color: COLORS.green },
  ];

  return (
    <FinanceShell navigation={navigation} active="Vendors">
      <PageTitle 
        title="Vendor Payments" 
        subtitle="Manage vendor bills, payout approvals and payment status." 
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
        <View style={styles.sectionHeader}>
          <View style={styles.sectionIconWrap}>
            <Ionicons name="document-text-outline" size={20} color={COLORS.blue} />
          </View>
          <Text style={styles.sectionTitle}>Vendor Payment Queue</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={{ minWidth: 540 }}>
            <View style={styles.tableHeader}>
              <Text style={[styles.th, { width: 160 }]}>Vendor</Text>
              <Text style={[styles.th, { width: 110 }]}>Category</Text>
              <Text style={[styles.th, { width: 100 }]}>Invoice Amount</Text>
              <Text style={[styles.th, { width: 80 }]}>Due Date</Text>
              <Text style={[styles.th, { width: 90, textAlign: 'right' }]}>Status</Text>
            </View>

            {queue.map((q, i) => (
              <TouchableOpacity 
                key={i} 
                style={[styles.tr, i === queue.length - 1 && styles.noBorder]}
                onPress={() => navigation?.navigate?.('VendorPaymentDetails')}
              >
                <View style={{ width: 160, flexDirection: 'row', alignItems: 'center', paddingRight: 8 }}>
                   <View style={[styles.avatar, { backgroundColor: q.color }]} >
                     <Text style={styles.avatarText}>{q.initial}</Text>
                   </View>
                   <Text style={styles.vendorName} numberOfLines={2}>{q.vendor}</Text>
                </View>
                <Text style={[styles.td, { width: 110 }]} numberOfLines={2}>{q.category}</Text>
                <Text style={[styles.td, { width: 100, fontWeight: '700', color: COLORS.navy }]}>{q.amount}</Text>
                <Text style={[styles.td, { width: 80 }, q.due === 'Due Today' && { color: COLORS.orange, fontWeight: '700' }]}>{q.due}</Text>
                <View style={{ width: 90, alignItems: 'flex-end' }}>
                  <View style={[styles.statusPill, 
                    q.status === 'Pending' && { backgroundColor: COLORS.orangeSoft },
                    q.status === 'Approved' && { backgroundColor: COLORS.greenSoft },
                    q.status === 'Review' && { backgroundColor: COLORS.purpleSoft },
                    q.status === 'Paid' && { backgroundColor: COLORS.tealSoft },
                  ]}>
                    <Text style={[styles.statusText, 
                      q.status === 'Pending' && { color: COLORS.orange },
                      q.status === 'Approved' && { color: COLORS.green },
                      q.status === 'Review' && { color: COLORS.purple },
                      q.status === 'Paid' && { color: COLORS.teal },
                    ]}>{q.status}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>

      <View style={styles.sectionCard}>
        <View style={styles.sectionHeader}>
          <View style={[styles.sectionIconWrap, { backgroundColor: COLORS.purpleSoft }]}>
            <Ionicons name="clipboard-outline" size={20} color={COLORS.purple} />
          </View>
          <Text style={styles.sectionTitle}>Approval Details</Text>
        </View>

        {approvals.map((app, i) => (
          <TouchableOpacity key={i} style={[styles.appRow, i === approvals.length - 1 && styles.noBorder]}>
            <View style={[styles.appIconWrap, { borderColor: app.color }]}>
              <Ionicons name={app.icon} size={16} color={app.color} />
            </View>
            <Text style={styles.appLabel}>{app.label}</Text>
            <Text style={[styles.appValue, { color: app.color }]}>{app.value}</Text>
            <Ionicons name="chevron-forward" size={16} color={COLORS.muted} style={{ marginLeft: 8 }} />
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
    marginBottom: 24,
    overflow: 'hidden',
    ...SHADOW,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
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

  tableHeader: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
  },
  th: {
    color: COLORS.text,
    fontSize: 11,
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
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  avatarText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '800',
  },
  vendorName: {
    flex: 1,
    color: COLORS.navy,
    fontSize: 13,
    fontWeight: '800',
  },
  td: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '500',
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

  appRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
  },
  appIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  appLabel: {
    flex: 1,
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '500',
  },
  appValue: {
    fontSize: 15,
    fontWeight: '800',
  },
});
