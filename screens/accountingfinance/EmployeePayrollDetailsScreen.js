import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FinanceShell, PageTitle, COLORS, SHADOW } from './FinanceShared';

export default function EmployeePayrollDetailsScreen({ navigation }) {
  const structure = [
    { label: 'Basic Pay', value: '₹30K', icon: 'wallet-outline', color: COLORS.green },
    { label: 'HRA', value: '₹10K', icon: 'home-outline', color: COLORS.blue },
    { label: 'Incentives', value: '₹8K', icon: 'trending-up-outline', color: COLORS.orange },
  ];

  const deductions = [
    { label: 'PF Deduction', value: '- ₹2K', icon: 'cash-outline', color: COLORS.red },
    { label: 'Tax Deduction', value: '- ₹1.2K', icon: 'calculator-outline', color: COLORS.red },
    { label: 'Other Deduction', value: '- ₹800', icon: 'business-outline', color: COLORS.red },
  ];

  const disbursements = [
    { label: 'Payment Date', value: '07 Jun 2025', icon: 'calendar-outline', color: COLORS.blue },
    { label: 'UTR Number', value: 'UTR526843912765', icon: 'pricetag-outline', color: COLORS.purple, copy: true },
    { label: 'Bank Name', value: 'HDFC Bank', icon: 'business-outline', color: COLORS.green },
    { label: 'Payslip Status', value: 'Processed', icon: 'document-text-outline', color: COLORS.orange, isPill: true },
  ];

  const docs = [
    { label: 'Payslip PDF', icon: 'document-text-outline', color: COLORS.red },
    { label: 'Tax Sheet', icon: 'document-outline', color: COLORS.red },
    { label: 'Attendance Summary', icon: 'calendar-outline', color: COLORS.red },
  ];

  return (
    <FinanceShell navigation={navigation} active="Payments">
      <PageTitle 
        title="Employee Payroll Details" 
        subtitle="Payroll Detail - June 2025" 
      />

      <View style={styles.profileCard}>
        <View style={styles.profileRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>PS</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.empName}>Priya Sharma</Text>
            <Text style={styles.empDept}>Marketing</Text>
            <View style={styles.statusPill}>
              <View style={styles.dot} />
              <Text style={styles.statusText}>Processed</Text>
            </View>
          </View>
        </View>
        <View style={styles.empInfoRow}>
          <View style={styles.empInfoCol}>
            <Text style={styles.empInfoLabel}>Employee ID</Text>
            <Text style={styles.empInfoValue}>EMP-1032</Text>
          </View>
          <View style={[styles.empInfoCol, { borderLeftWidth: 1, borderLeftColor: COLORS.line, paddingLeft: 16 }]}>
            <Text style={styles.empInfoLabel}>Bank Account</Text>
            <Text style={styles.empInfoValue}>**** **** **** 4582</Text>
          </View>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Salary Structure</Text>
      <View style={styles.cardBox}>
        {structure.map((item, i) => (
          <View key={i} style={styles.sRow}>
            <View style={[styles.sIconBox, { backgroundColor: item.color + '15' }]}>
              <Ionicons name={item.icon} size={14} color={item.color} />
            </View>
            <Text style={styles.sLabel}>{item.label}</Text>
            <Text style={styles.sValue}>{item.value}</Text>
          </View>
        ))}
        <View style={styles.sTotalRow}>
          <Text style={styles.sTotalLabel}>Gross Salary</Text>
          <Text style={[styles.sTotalValue, { color: COLORS.green }]}>₹48K</Text>
        </View>

        {deductions.map((item, i) => (
          <View key={i} style={[styles.sRow, { marginTop: i===0?16:0 }]}>
            <View style={[styles.sIconBox, { backgroundColor: item.color + '15' }]}>
              <Ionicons name={item.icon} size={14} color={item.color} />
            </View>
            <Text style={styles.sLabel}>{item.label}</Text>
            <Text style={[styles.sValue, { color: COLORS.red }]}>{item.value}</Text>
          </View>
        ))}
        <View style={styles.sTotalRow}>
          <Text style={styles.sTotalLabel}>Net Pay</Text>
          <Text style={[styles.sTotalValue, { color: COLORS.green }]}>₹44K</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Disbursement Details</Text>
      <View style={styles.cardBox}>
        {disbursements.map((item, i) => (
          <View key={i} style={styles.sRow}>
            <View style={[styles.sIconBox, { backgroundColor: item.color + '15' }]}>
              <Ionicons name={item.icon} size={14} color={item.color} />
            </View>
            <Text style={styles.sLabel}>{item.label}</Text>
            {item.isPill ? (
              <View style={[styles.statusPill, { marginTop: 0 }]}>
                 <Ionicons name="checkmark-circle" size={12} color={COLORS.green} style={{ marginRight: 4 }} />
                 <Text style={styles.statusText}>Processed</Text>
              </View>
            ) : (
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                 <Text style={styles.sValue}>{item.value}</Text>
                 {item.copy && <Ionicons name="copy-outline" size={14} color={COLORS.blue} style={{ marginLeft: 6 }} />}
              </View>
            )}
          </View>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Documents</Text>
      <View style={[styles.cardBox, { paddingBottom: 0 }]}>
        {docs.map((doc, i) => (
          <View key={i} style={styles.docRow}>
            <View style={[styles.sIconBox, { backgroundColor: doc.color + '15' }]}>
              <Ionicons name={doc.icon} size={14} color={doc.color} />
            </View>
            <Text style={styles.sLabel}>{doc.label}</Text>
            <Ionicons name="download-outline" size={18} color={COLORS.blue} />
          </View>
        ))}
      </View>

      <View style={styles.actionRow}>
        <TouchableOpacity style={[styles.actionBtn, styles.btnSolid]}>
          <Ionicons name="download-outline" size={18} color={COLORS.white} />
          <Text style={styles.btnSolidText}>Download Payslip</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionBtn, styles.btnOutline]}>
          <Ionicons name="share-social-outline" size={18} color={COLORS.navy} />
          <Text style={styles.btnOutlineText}>Share</Text>
        </TouchableOpacity>
      </View>

    </FinanceShell>
  );
}

const styles = StyleSheet.create({
  profileCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 16,
    marginBottom: 24,
    ...SHADOW,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.purpleSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  avatarText: {
    color: COLORS.purple,
    fontSize: 22,
    fontWeight: '800',
  },
  empName: {
    color: COLORS.navy,
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 4,
  },
  empDept: {
    color: COLORS.text,
    fontSize: 13,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.greenSoft,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginTop: 8,
    borderWidth: 1,
    borderColor: COLORS.green + '40',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.green,
    marginRight: 6,
  },
  statusText: {
    color: COLORS.green,
    fontSize: 10,
    fontWeight: '700',
  },
  empInfoRow: {
    flexDirection: 'row',
    paddingTop: 16,
  },
  empInfoCol: {
    flex: 1,
  },
  empInfoLabel: {
    color: COLORS.text,
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 4,
  },
  empInfoValue: {
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: '800',
  },

  sectionTitle: {
    color: COLORS.navy,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 16,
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
  sRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  sIconBox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  sLabel: {
    flex: 1,
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '500',
  },
  sValue: {
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: '700',
  },
  sTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.line,
  },
  sTotalLabel: {
    color: COLORS.navy,
    fontSize: 15,
    fontWeight: '800',
    marginLeft: 40,
  },
  sTotalValue: {
    fontSize: 16,
    fontWeight: '800',
  },

  docRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 16,
  },

  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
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
    borderColor: COLORS.navy,
    backgroundColor: COLORS.white,
  },
  btnOutlineText: {
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 8,
  },
});
