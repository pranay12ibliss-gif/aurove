import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FinanceShell, PageTitle, COLORS, SHADOW } from './FinanceShared';

export default function PaymentDetailsScreen({ navigation }) {
  const details = [
    { icon: 'business-outline', label: 'Venture', value: 'Green Valley Venture' },
    { icon: 'map-outline', label: 'Unit', value: 'Plot A-12' },
    { icon: 'logo-usd', label: 'Amount', value: '₹1.5L', color: COLORS.green },
    { icon: 'card-outline', label: 'Payment Mode', value: 'UPI' },
    { icon: 'pricetag-outline', label: 'Reference ID', value: 'TXN-458721' },
    { icon: 'calendar-outline', label: 'Paid On', value: '07 Jun 2025,\n10:30 AM' },
  ];

  const breakdown = [
    { label: 'Booking Advance', value: '₹1,35,000', icon: 'person-outline', color: COLORS.teal },
    { label: 'GST (18%)', value: '₹24,300', icon: 'receipt-outline', color: COLORS.purple },
    { label: 'Convenience Fee', value: '₹900', icon: 'flash-outline', color: COLORS.orange },
  ];

  const documents = [
    { name: 'Receipt.pdf', size: 'PDF • 124 KB', icon: 'document-text', color: COLORS.red },
    { name: 'Booking Form', size: 'PDF • 198 KB', icon: 'document-text', color: COLORS.green },
    { name: 'Customer ID', size: 'JPG • 98 KB', icon: 'person', color: COLORS.blue },
  ];

  const timeline = [
    { title: 'Payment Submitted', date: '07 Jun 2025, 10:30 AM', status: 'Completed', user: 'Rohan Singh', color: COLORS.green },
    { title: 'Verified by Accounts', date: '07 Jun 2025, 10:35 AM', status: 'Completed', user: 'Priya Sharma', color: COLORS.green },
    { title: 'Receipt Shared', date: '07 Jun 2025, 10:40 AM', status: 'Completed', user: 'Priya Sharma', color: COLORS.green },
    { title: 'Booking Updated', date: 'Pending', status: 'In Progress', user: 'System', color: COLORS.muted, active: true },
  ];

  return (
    <FinanceShell navigation={navigation} active="Payments">
      <PageTitle 
        title="Payment Details" 
        subtitle="Booking Advance Payment" 
      />

      <View style={styles.card}>
        <View style={styles.customerRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>RS</Text>
          </View>
          <View>
            <Text style={styles.customerName}>Rohan Singh</Text>
            <Text style={styles.customerType}>Customer</Text>
          </View>
        </View>

        <View style={styles.grid}>
          {details.map((d, i) => (
            <View key={i} style={styles.gridItem}>
              <View style={styles.gridIcon}>
                <Ionicons name={d.icon} size={18} color={COLORS.navy} />
              </View>
              <View>
                <Text style={styles.gridLabel}>{d.label}</Text>
                <Text style={[styles.gridValue, d.color && { color: d.color }]}>{d.value}</Text>
              </View>
            </View>
          ))}
          
          <View style={[styles.gridItem, { width: '100%', marginTop: 8 }]}>
             <View style={styles.gridIcon}>
                <Ionicons name="checkmark-circle-outline" size={18} color={COLORS.green} />
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={[styles.gridLabel, { marginRight: 8, marginTop: 0 }]}>Status</Text>
                <View style={styles.statusPill}>
                  <Text style={styles.statusText}>Received</Text>
                </View>
              </View>
          </View>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Payment Breakdown</Text>
      <View style={styles.breakdownCard}>
        {breakdown.map((b, i) => (
          <View key={i} style={styles.breakdownRow}>
            <View style={styles.bdIconWrap}>
              <Ionicons name={b.icon} size={16} color={b.color} />
            </View>
            <Text style={styles.bdLabel}>{b.label}</Text>
            <Text style={styles.bdValue}>{b.value}</Text>
          </View>
        ))}
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total Received</Text>
          <Text style={styles.totalValue}>₹1,60,200</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Documents</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.docScroll}>
        {documents.map((doc, i) => (
          <View key={i} style={styles.docCard}>
            <View style={styles.docIconBox}>
              <Ionicons name={doc.icon} size={24} color={doc.color} />
            </View>
            <View style={styles.docInfo}>
              <Text style={styles.docName}>{doc.name}</Text>
              <Text style={styles.docSize}>{doc.size}</Text>
            </View>
            <Ionicons name="ellipsis-vertical" size={16} color={COLORS.muted} style={{ marginLeft: 'auto' }} />
          </View>
        ))}
      </ScrollView>

      <Text style={styles.sectionTitle}>Approval Timeline</Text>
      <View style={styles.timelineCard}>
        {timeline.map((item, i) => (
          <View key={i} style={styles.tlRow}>
            <View style={styles.tlLeft}>
              <View style={[styles.tlDot, { backgroundColor: item.color }, item.active && styles.tlDotActive]}>
                {item.color === COLORS.green && <Ionicons name="checkmark" size={12} color={COLORS.white} />}
              </View>
              {i < timeline.length - 1 && <View style={[styles.tlLine, { backgroundColor: item.color }]} />}
            </View>
            <View style={styles.tlMid}>
              <Text style={[styles.tlTitle, item.active && { color: COLORS.navy }]}>{item.title}</Text>
              <Text style={styles.tlDate}>{item.date}</Text>
            </View>
            <View style={styles.tlRight}>
               <View style={[styles.tlPill, item.active ? styles.tlPillActive : styles.tlPillDone]}>
                  <Text style={[styles.tlPillText, item.active ? styles.tlPillTextActive : styles.tlPillTextDone]}>{item.status}</Text>
               </View>
               <Text style={styles.tlUser}>{item.user}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.actionRow}>
        <TouchableOpacity style={[styles.actionBtn, styles.btnOutline]}>
          <Ionicons name="download-outline" size={18} color={COLORS.navy} />
          <Text style={styles.btnOutlineText}>Download Receipt</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionBtn, styles.btnSolid]}>
          <Ionicons name="share-social-outline" size={18} color={COLORS.white} />
          <Text style={styles.btnSolidText}>Share</Text>
        </TouchableOpacity>
      </View>

    </FinanceShell>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 16,
    marginBottom: 24,
    ...SHADOW,
  },
  customerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.greenSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: COLORS.green,
    fontSize: 18,
    fontWeight: '800',
  },
  customerName: {
    color: COLORS.navy,
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 4,
  },
  customerType: {
    color: COLORS.text,
    fontSize: 13,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  gridIcon: {
    width: 28,
    height: 28,
    borderRadius: 6,
    backgroundColor: COLORS.bg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  gridLabel: {
    color: COLORS.text,
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 4,
  },
  gridValue: {
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: '700',
  },
  statusPill: {
    backgroundColor: COLORS.greenSoft,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  statusText: {
    color: COLORS.green,
    fontSize: 12,
    fontWeight: '700',
  },

  sectionTitle: {
    color: COLORS.navy,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 12,
  },
  breakdownCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 16,
    marginBottom: 24,
    ...SHADOW,
  },
  breakdownRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  bdIconWrap: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.bg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  bdLabel: {
    flex: 1,
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '500',
  },
  bdValue: {
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: '600',
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.line,
  },
  totalLabel: {
    color: COLORS.navy,
    fontSize: 15,
    fontWeight: '800',
  },
  totalValue: {
    color: COLORS.green,
    fontSize: 18,
    fontWeight: '800',
  },

  docScroll: {
    marginBottom: 24,
    overflow: 'visible',
  },
  docCard: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    width: 170,
    marginRight: 12,
    ...SHADOW,
  },
  docIconBox: {
    marginRight: 10,
  },
  docInfo: {
    flex: 1,
  },
  docName: {
    color: COLORS.navy,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 2,
  },
  docSize: {
    color: COLORS.text,
    fontSize: 10,
  },

  timelineCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 16,
    marginBottom: 24,
    ...SHADOW,
  },
  tlRow: {
    flexDirection: 'row',
    marginBottom: 0,
    minHeight: 60,
  },
  tlLeft: {
    width: 24,
    alignItems: 'center',
    marginRight: 12,
  },
  tlDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  tlDotActive: {
    backgroundColor: COLORS.white,
    borderWidth: 2,
    borderColor: COLORS.muted,
  },
  tlLine: {
    width: 2,
    flex: 1,
    marginTop: -4,
    marginBottom: -4,
    zIndex: 1,
  },
  tlMid: {
    flex: 1,
    paddingBottom: 24,
  },
  tlTitle: {
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 4,
  },
  tlDate: {
    color: COLORS.text,
    fontSize: 12,
  },
  tlRight: {
    alignItems: 'flex-end',
  },
  tlPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    marginBottom: 6,
  },
  tlPillDone: {
    backgroundColor: COLORS.greenSoft,
  },
  tlPillActive: {
    backgroundColor: COLORS.blueSoft,
  },
  tlPillText: {
    fontSize: 10,
    fontWeight: '700',
  },
  tlPillTextDone: {
    color: COLORS.green,
  },
  tlPillTextActive: {
    color: COLORS.blue,
  },
  tlUser: {
    color: COLORS.text,
    fontSize: 11,
  },

  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 8,
  },
  btnOutline: {
    borderWidth: 1.5,
    borderColor: COLORS.navy,
    marginRight: 12,
    backgroundColor: COLORS.white,
  },
  btnOutlineText: {
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 8,
  },
  btnSolid: {
    backgroundColor: COLORS.navy,
  },
  btnSolidText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 8,
  },
});
