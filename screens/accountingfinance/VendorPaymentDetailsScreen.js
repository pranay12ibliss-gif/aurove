import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FinanceShell, PageTitle, COLORS, SHADOW } from './FinanceShared';

export default function VendorPaymentDetailsScreen({ navigation }) {
  const details = [
    { label: 'Invoice No.', value: 'INV-2025-112' },
    { label: 'Invoice Amount', value: '₹28K', color: COLORS.purple },
    { label: 'Due Date', value: '07 Jun 2025', color: COLORS.navy },
    { label: 'Payment Mode', value: 'Bank Transfer' },
  ];

  const breakdown = [
    { label: 'Base Amount', value: '₹25,000', icon: 'document-text-outline', color: COLORS.green },
    { label: 'GST (18%)', value: '₹4,500', icon: 'pie-chart-outline', color: COLORS.blue },
    { label: 'TDS (1%)', value: '-₹280', icon: 'arrow-down-circle-outline', color: COLORS.orange },
  ];

  const steps = [
    { title: 'Invoice Uploaded', date: '07 Jun 2025 • 09:15 AM', status: '', color: COLORS.green, active: false, done: true },
    { title: 'Accounts Review', date: '', status: 'In Progress', color: COLORS.orange, active: true, done: false },
    { title: 'Finance Approval', date: '', status: 'Pending', color: COLORS.muted, active: false, done: false },
    { title: 'Payment Release', date: '', status: 'Pending', color: COLORS.muted, active: false, done: false },
  ];

  const documents = [
    { name: 'Invoice PDF', desc: 'INV-2025-112.pdf', icon: 'document-text', color: COLORS.red },
    { name: 'Work Order', desc: 'WO-2025-089.pdf', icon: 'document', color: COLORS.blue },
    { name: 'Tax Details', desc: 'GST-Details.pdf', icon: 'document', color: COLORS.green },
    { name: 'Bank Details', desc: 'Bank-Info.pdf', icon: 'business', color: COLORS.purple },
  ];

  return (
    <FinanceShell navigation={navigation} active="Vendors">
      <PageTitle 
        title="Vendor Payment Details" 
        subtitle="Invoice Approval & Payout" 
      />

      <View style={styles.card}>
        <View style={styles.vendorHeader}>
          <View style={styles.vendorIconWrap}>
            <Ionicons name="storefront-outline" size={24} color={COLORS.purple} />
          </View>
          <View>
            <Text style={styles.vendorTitle}>South Zone Hoarding</Text>
            <Text style={styles.vendorSubtitle}>Advertising</Text>
          </View>
        </View>

        <View style={styles.detailsGrid}>
          {details.map((d, i) => (
            <View key={i} style={[styles.detailItem, i % 2 !== 0 && { borderLeftWidth: 1, borderLeftColor: COLORS.line, paddingLeft: 16 }]}>
              <Text style={styles.dLabel}>{d.label}</Text>
              <Text style={[styles.dValue, d.color && { color: d.color }]}>{d.value}</Text>
            </View>
          ))}
          <View style={[styles.detailItem, { borderLeftWidth: 1, borderLeftColor: COLORS.line, paddingLeft: 16 }]}>
            <Text style={styles.dLabel}>Status</Text>
            <View style={styles.statusPill}>
              <Text style={styles.statusText}>Pending Approval</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 }}>
        
        {/* Bill Breakdown */}
        <View style={[styles.card, { width: '48%', marginBottom: 0 }]}>
          <Text style={styles.sectionTitle}>Bill Breakdown</Text>
          {breakdown.map((b, i) => (
            <View key={i} style={styles.bdRow}>
              <View style={[styles.bdIconBox, { backgroundColor: b.color + '15' }]}>
                <Ionicons name={b.icon} size={14} color={b.color} />
              </View>
              <Text style={styles.bdLabel}>{b.label}</Text>
              <Text style={styles.bdValue}>{b.value}</Text>
            </View>
          ))}
          <View style={styles.bdTotalRow}>
            <View style={[styles.bdIconBox, { backgroundColor: COLORS.greenSoft }]}>
              <Ionicons name="wallet-outline" size={14} color={COLORS.green} />
            </View>
            <Text style={styles.bdTotalLabel}>Net Payout</Text>
            <Text style={styles.bdTotalValue}>₹28,000</Text>
          </View>
        </View>

        {/* Approval Steps */}
        <View style={[styles.card, { width: '48%', marginBottom: 0 }]}>
          <Text style={styles.sectionTitle}>Approval Steps</Text>
          {steps.map((step, i) => (
            <View key={i} style={styles.stepRow}>
              <View style={styles.stepLeft}>
                <View style={[styles.stepDot, { borderColor: step.color }, step.done && { backgroundColor: step.color }]}>
                  {step.done && <Ionicons name="checkmark" size={10} color={COLORS.white} />}
                </View>
                {i < steps.length - 1 && <View style={styles.stepLine} />}
              </View>
              <View style={styles.stepRight}>
                <Text style={[styles.stepTitle, step.active && { color: COLORS.navy, fontWeight: '700' }]}>{step.title}</Text>
                {!!step.date && <Text style={styles.stepDate}>{step.date}</Text>}
                {!!step.status && (
                   <View style={[styles.stepPill, 
                     step.status === 'In Progress' && { backgroundColor: COLORS.orangeSoft },
                     step.status === 'Pending' && { backgroundColor: COLORS.track },
                   ]}>
                     <Text style={[styles.stepStatus, 
                       step.status === 'In Progress' && { color: COLORS.orange },
                       step.status === 'Pending' && { color: COLORS.muted },
                     ]}>{step.status}</Text>
                   </View>
                )}
              </View>
            </View>
          ))}
        </View>
        
      </View>

      <Text style={[styles.sectionTitle, { marginBottom: 12 }]}>Supporting Documents</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.docScroll}>
        {documents.map((doc, i) => (
          <View key={i} style={styles.docCard}>
            <Ionicons name={doc.icon} size={28} color={doc.color} style={{ marginBottom: 12 }} />
            <Text style={styles.docName}>{doc.name}</Text>
            <Text style={styles.docDesc}>{doc.desc}</Text>
            <Ionicons name="download-outline" size={16} color={COLORS.muted} style={{ marginTop: 12 }} />
          </View>
        ))}
      </ScrollView>

      <View style={styles.actionRow}>
        <TouchableOpacity style={[styles.actionBtn, styles.btnSolid]}>
          <Ionicons name="checkmark-circle-outline" size={18} color={COLORS.white} />
          <Text style={styles.btnSolidText}>Approve Payment</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionBtn, styles.btnOutline]}>
          <Ionicons name="alert-circle-outline" size={18} color={COLORS.orange} />
          <Text style={[styles.btnOutlineText, { color: COLORS.orange }]}>Hold / Query</Text>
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
  vendorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
  },
  vendorIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.purpleSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  vendorTitle: {
    color: COLORS.navy,
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 4,
  },
  vendorSubtitle: {
    color: COLORS.text,
    fontSize: 13,
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  detailItem: {
    width: '50%',
    marginBottom: 16,
  },
  dLabel: {
    color: COLORS.text,
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 4,
  },
  dValue: {
    color: COLORS.navy,
    fontSize: 15,
    fontWeight: '700',
  },
  statusPill: {
    backgroundColor: COLORS.orangeSoft,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginTop: 2,
  },
  statusText: {
    color: COLORS.orange,
    fontSize: 11,
    fontWeight: '700',
  },

  sectionTitle: {
    color: COLORS.navy,
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 16,
  },
  bdRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  bdIconBox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  bdLabel: {
    flex: 1,
    color: COLORS.text,
    fontSize: 12,
  },
  bdValue: {
    color: COLORS.navy,
    fontSize: 12,
    fontWeight: '600',
  },
  bdTotalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: COLORS.line,
    backgroundColor: COLORS.greenSoft + '40',
    marginHorizontal: -16,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    paddingBottom: 16,
    marginBottom: -16,
  },
  bdTotalLabel: {
    flex: 1,
    color: COLORS.navy,
    fontSize: 12,
    fontWeight: '800',
  },
  bdTotalValue: {
    color: COLORS.green,
    fontSize: 14,
    fontWeight: '800',
  },

  stepRow: {
    flexDirection: 'row',
    marginBottom: 0,
    minHeight: 50,
  },
  stepLeft: {
    width: 18,
    alignItems: 'center',
    marginRight: 12,
  },
  stepDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  stepLine: {
    width: 2,
    flex: 1,
    backgroundColor: COLORS.line,
    marginTop: -4,
    marginBottom: -4,
    zIndex: 1,
  },
  stepRight: {
    flex: 1,
    paddingBottom: 16,
  },
  stepTitle: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 2,
  },
  stepDate: {
    color: COLORS.muted,
    fontSize: 10,
  },
  stepPill: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  stepStatus: {
    fontSize: 10,
    fontWeight: '600',
  },

  docScroll: {
    marginBottom: 24,
    overflow: 'visible',
  },
  docCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 16,
    alignItems: 'center',
    width: 110,
    marginRight: 12,
    ...SHADOW,
  },
  docName: {
    color: COLORS.navy,
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 4,
  },
  docDesc: {
    color: COLORS.muted,
    fontSize: 9,
    textAlign: 'center',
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
  btnSolid: {
    backgroundColor: COLORS.navy,
    marginRight: 12,
  },
  btnSolidText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 8,
  },
  btnOutline: {
    borderWidth: 1.5,
    borderColor: COLORS.orange,
    backgroundColor: COLORS.white,
  },
  btnOutlineText: {
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 8,
  },
});
