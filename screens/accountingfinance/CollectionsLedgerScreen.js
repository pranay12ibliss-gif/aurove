import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FinanceShell, PageTitle, COLORS, SHADOW } from './FinanceShared';

export default function CollectionsLedgerScreen({ navigation }) {
  const [filter, setFilter] = useState('This Month');
  const filters = ['Today', 'This Week', 'This Month', 'Custom'];

  const stats = [
    { label: 'Received', value: '₹18.4L', icon: 'arrow-down', color: COLORS.green, bg: COLORS.greenSoft },
    { label: 'Pending', value: '₹4.2L', icon: 'time-outline', color: COLORS.orange, bg: COLORS.orangeSoft },
    { label: 'Overdue', value: '₹86K', icon: 'alert-circle-outline', color: COLORS.red, bg: COLORS.redSoft },
  ];

  const entries = [
    { name: 'Rohan Singh', type: 'Booking Advance', date: '07 Jun 2025', amount: '₹1.5L', status: 'Received', initial: 'RS', color: COLORS.green },
    { name: 'South Zone Hoarding', type: 'Vendor Payment', date: '07 Jun 2025', amount: '₹28K', status: 'Pending', initial: 'SZ', color: COLORS.blue },
    { name: 'Alpha Constructions', type: 'Site Material Collection', date: '06 Jun 2025', amount: '₹75K', status: 'Overdue', initial: 'AC', color: COLORS.red },
    { name: 'Blueprint Consultants', type: 'Consulting Fee', date: '05 Jun 2025', amount: '₹1.2L', status: 'Received', initial: 'BC', color: COLORS.purple },
    { name: 'Kumar Group', type: 'Advance Received', date: '04 Jun 2025', amount: '₹2.8L', status: 'Verified', initial: 'KG', color: COLORS.orange },
    { name: 'Vertex Enterprises', type: 'Equipment Rental', date: '03 Jun 2025', amount: '₹65K', status: 'Overdue', initial: 'VE', color: COLORS.teal },
  ];

  return (
    <FinanceShell navigation={navigation} active="Payments">
      <PageTitle 
        title="Collections Ledger" 
        subtitle="View all received, pending and overdue collections." 
      />

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
        {filters.map(f => (
          <TouchableOpacity 
            key={f} 
            style={[styles.filterPill, filter === f && styles.filterPillActive]}
            onPress={() => setFilter(f)}
          >
            <Ionicons name="calendar-outline" size={14} color={filter === f ? COLORS.white : COLORS.text} />
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.searchRow}>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={20} color={COLORS.muted} />
          <TextInput 
            style={styles.searchInput}
            placeholder="Search by customer, invoice or reference"
            placeholderTextColor={COLORS.muted}
          />
        </View>
        <TouchableOpacity style={styles.filterIconBtn}>
          <Ionicons name="funnel-outline" size={20} color={COLORS.navy} />
        </TouchableOpacity>
      </View>

      <View style={styles.statRow}>
        {stats.map((s, i) => (
          <View key={i} style={styles.statCard}>
            <View style={[styles.statIconWrap, { backgroundColor: s.bg }]}>
              <Ionicons name={s.icon} size={22} color={s.color} />
            </View>
            <View>
              <Text style={styles.statLabel}>{s.label}</Text>
              <Text style={[styles.statValue, { color: s.color }]}>{s.value}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.tableCard}>
        <Text style={styles.tableTitle}>All Collection Entries</Text>
        {entries.map((item, i) => (
          <TouchableOpacity key={i} style={styles.itemRow}>
            <View style={[styles.avatar, { backgroundColor: item.color + '15' }]}>
              <Text style={[styles.avatarText, { color: item.color }]}>{item.initial}</Text>
            </View>
            <View style={styles.itemMid}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemType}>{item.type}</Text>
              <Text style={styles.itemDate}>{item.date}</Text>
            </View>
            <View style={styles.itemRight}>
              <Text style={styles.itemAmount}>{item.amount}</Text>
              <View style={[styles.statusPill, 
                item.status === 'Received' && { backgroundColor: COLORS.greenSoft },
                item.status === 'Pending' && { backgroundColor: COLORS.orangeSoft },
                item.status === 'Overdue' && { backgroundColor: COLORS.redSoft },
                item.status === 'Verified' && { backgroundColor: COLORS.purpleSoft },
              ]}>
                <Text style={[styles.statusText, 
                  item.status === 'Received' && { color: COLORS.green },
                  item.status === 'Pending' && { color: COLORS.orange },
                  item.status === 'Overdue' && { color: COLORS.red },
                  item.status === 'Verified' && { color: COLORS.purple },
                ]}>{item.status}</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={16} color={COLORS.muted} style={{ marginLeft: 8 }} />
          </TouchableOpacity>
        ))}
        
        <View style={styles.footerRow}>
          <Text style={styles.footerText}>Showing 1-6 of 48 entries</Text>
          <View style={styles.dots}>
            <View style={[styles.dot, styles.dotActive]} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>
          <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={styles.viewAllBtn}>View All</Text>
            <Ionicons name="chevron-forward" size={14} color={COLORS.blue} />
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity style={styles.fab}>
        <Ionicons name="download-outline" size={24} color={COLORS.white} />
        <Text style={styles.fabText}>Export</Text>
      </TouchableOpacity>

    </FinanceShell>
  );
}

const styles = StyleSheet.create({
  filterScroll: {
    marginBottom: 16,
    overflow: 'visible',
  },
  filterPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: COLORS.white,
    marginRight: 10,
  },
  filterPillActive: {
    backgroundColor: COLORS.navy,
    borderColor: COLORS.navy,
  },
  filterText: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 6,
  },
  filterTextActive: {
    color: COLORS.white,
  },

  searchRow: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 10,
    paddingHorizontal: 12,
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    height: 44,
    marginLeft: 8,
    color: COLORS.navy,
    fontSize: 14,
  },
  filterIconBtn: {
    width: 44,
    height: 44,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 12,
    marginRight: 8,
    borderWidth: 1,
    borderColor: COLORS.line,
    ...SHADOW,
  },
  statIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  statLabel: {
    color: COLORS.navy,
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 2,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '800',
  },

  tableCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
    marginBottom: 40,
    ...SHADOW,
  },
  tableTitle: {
    color: COLORS.navy,
    fontSize: 16,
    fontWeight: '800',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 15,
    fontWeight: '800',
  },
  itemMid: {
    flex: 1,
  },
  itemName: {
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 2,
  },
  itemType: {
    color: COLORS.text,
    fontSize: 12,
    marginBottom: 2,
  },
  itemDate: {
    color: COLORS.muted,
    fontSize: 11,
  },
  itemRight: {
    alignItems: 'flex-end',
  },
  itemAmount: {
    color: COLORS.navy,
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 6,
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
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  footerText: {
    color: COLORS.text,
    fontSize: 12,
  },
  dots: {
    flexDirection: 'row',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.line,
    marginHorizontal: 3,
  },
  dotActive: {
    backgroundColor: COLORS.navy,
  },
  viewAllBtn: {
    color: COLORS.blue,
    fontSize: 13,
    fontWeight: '700',
    marginRight: 4,
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    backgroundColor: COLORS.navy,
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: COLORS.navy,
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
  },
  fabText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '700',
    marginTop: 2,
  },
});
