import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FinanceShell, PageTitle, COLORS, SHADOW } from './FinanceShared';

export default function PayrollProcessingScreen({ navigation }) {
  const stats = [
    { label: 'Employees', value: '38', icon: 'people-outline', color: COLORS.green, bg: COLORS.greenSoft },
    { label: 'Gross Payroll', value: '₹6.5L', icon: 'wallet-outline', color: COLORS.purple, bg: COLORS.purpleSoft },
    { label: 'Deductions', value: '₹72K', icon: 'pie-chart-outline', color: COLORS.orange, bg: COLORS.orangeSoft },
    { label: 'Processed', value: '32', icon: 'checkmark-circle-outline', color: COLORS.blue, bg: COLORS.blueSoft },
  ];

  const batch = [
    { name: 'Priya Sharma', dept: 'Marketing', salary: '₹48K', status: 'Processed', initial: 'PS', color: COLORS.purple },
    { name: 'Rohit Kumar', dept: 'Telecalling', salary: '₹32K', status: 'Processed', initial: 'RK', color: COLORS.blue },
    { name: 'Neha Patil', dept: 'CRM', salary: '₹36K', status: 'Review', initial: 'NP', color: COLORS.orange },
    { name: 'Vikas Mane', dept: 'Operations', salary: '₹41K', status: 'Pending', initial: 'VM', color: COLORS.orange },
  ];

  const summary = [
    { label: 'PF & tax deductions', value: '₹72K', icon: 'shield-checkmark-outline', color: COLORS.green },
    { label: 'Reimbursements', value: '₹18K', icon: 'document-text-outline', color: COLORS.orange },
    { label: 'Net payout', value: '₹5.96L', icon: 'wallet-outline', color: COLORS.purple },
    { label: 'Payslips ready', value: '32', icon: 'document-outline', color: COLORS.blue },
  ];

  return (
    <FinanceShell navigation={navigation} active="Payments">
      <PageTitle 
        title="Payroll Processing" 
        subtitle="Process salaries, deductions and monthly disbursements." 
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
          <Text style={styles.sectionTitle}>Payroll Batch</Text>
          <TouchableOpacity>
            <Ionicons name="download-outline" size={20} color={COLORS.blue} />
          </TouchableOpacity>
        </View>

        <View style={styles.tableHeader}>
          <Text style={[styles.th, { flex: 2.5 }]}>Employee</Text>
          <Text style={[styles.th, { flex: 1.5 }]}>Department</Text>
          <Text style={[styles.th, { flex: 1 }]}>Salary</Text>
          <Text style={[styles.th, { flex: 1, textAlign: 'right' }]}>Status</Text>
        </View>

        {batch.map((emp, i) => (
          <TouchableOpacity 
            key={i} 
            style={[styles.tr, i === batch.length - 1 && styles.noBorder]}
            onPress={() => navigation?.navigate?.('EmployeePayrollDetails')}
          >
            <View style={{ flex: 2.5, flexDirection: 'row', alignItems: 'center', paddingRight: 8 }}>
               <View style={[styles.avatar, { backgroundColor: emp.color + '20' }]}>
                 <Text style={[styles.avatarText, { color: emp.color }]}>{emp.initial}</Text>
               </View>
               <Text style={styles.empName}>{emp.name}</Text>
            </View>
            <Text style={[styles.td, { flex: 1.5 }]}>{emp.dept}</Text>
            <Text style={[styles.td, { flex: 1, fontWeight: '700', color: COLORS.navy }]}>{emp.salary}</Text>
            <View style={{ flex: 1, alignItems: 'flex-end' }}>
              <View style={[styles.statusPill, 
                emp.status === 'Processed' && { backgroundColor: COLORS.greenSoft },
                emp.status === 'Review' && { backgroundColor: COLORS.orangeSoft },
                emp.status === 'Pending' && { backgroundColor: COLORS.redSoft },
              ]}>
                <Text style={[styles.statusText, 
                  emp.status === 'Processed' && { color: COLORS.green },
                  emp.status === 'Review' && { color: COLORS.orange },
                  emp.status === 'Pending' && { color: COLORS.red },
                ]}>{emp.status}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={[styles.sectionCard, { backgroundColor: COLORS.bg }]}>
        <Text style={[styles.sectionTitle, { paddingHorizontal: 16, paddingTop: 16 }]}>Payroll Summary</Text>
        
        <View style={{ padding: 16 }}>
          {summary.map((sum, i) => (
            <View key={i} style={styles.sumRow}>
              <Ionicons name={sum.icon} size={18} color={sum.color} style={{ marginRight: 12 }} />
              <Text style={styles.sumLabel}>{sum.label}</Text>
              <Text style={[styles.sumValue, 
                sum.label === 'Net payout' && { color: COLORS.purple, fontSize: 16, fontWeight: '800' },
                sum.label === 'PF & tax deductions' && { color: COLORS.green }
              ]}>{sum.value}</Text>
            </View>
          ))}
        </View>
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
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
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
    fontSize: 13,
    fontWeight: '800',
  },
  empName: {
    flex: 1,
    color: COLORS.navy,
    fontSize: 13,
    fontWeight: '600',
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

  sumRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  sumLabel: {
    flex: 1,
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '500',
  },
  sumValue: {
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: '700',
  },
});
