import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  COLORS,
  OperationsShell,
  PageTitle,
  SHADOW,
} from './OperationsShared';

const ZONE_DATA = {
  'North': {
    target: '₹5.00 Cr',
    achieved: '₹4.20 Cr',
    leadsCount: 428,
    conversion: '45.2%',
    leadsList: [
      { name: 'Rohan Singh', phone: '+91 98765 33001', source: 'Website', status: 'New', statusBg: COLORS.greenSoft, statusColor: COLORS.green },
      { name: 'Megha Sharma', phone: '+91 98765 33002', source: 'Google Ads', status: 'In Discussion', statusBg: COLORS.blueSoft, statusColor: COLORS.blue },
      { name: 'Vikram Grover', phone: '+91 98765 33003', source: 'Referral', status: 'Converted', statusBg: COLORS.greenSoft, statusColor: COLORS.green },
      { name: 'Amit Joshi', phone: '+91 98765 33004', source: 'Direct Walk-in', status: 'Scheduled', statusBg: COLORS.orangeSoft, statusColor: COLORS.orange },
    ]
  },
  'West': {
    target: '₹4.00 Cr',
    achieved: '₹2.80 Cr',
    leadsCount: 356,
    conversion: '38.6%',
    leadsList: [
      { name: 'Nikhil Deshmukh', phone: '+91 98765 33011', source: 'Meta Ads', status: 'New', statusBg: COLORS.greenSoft, statusColor: COLORS.green },
      { name: 'Prerna Kulkarni', phone: '+91 98765 33012', source: 'Website', status: 'Negotiating', statusBg: COLORS.orangeSoft, statusColor: COLORS.orange },
      { name: 'Abhishek Sawant', phone: '+91 98765 33013', source: 'Google Ads', status: 'Contacted', statusBg: COLORS.blueSoft, statusColor: COLORS.blue },
    ]
  },
  'East': {
    target: '₹3.00 Cr',
    achieved: '₹1.95 Cr',
    leadsCount: 278,
    conversion: '41.5%',
    leadsList: [
      { name: 'Debasish Roy', phone: '+91 98765 33021', source: 'Website', status: 'New', statusBg: COLORS.greenSoft, statusColor: COLORS.green },
      { name: 'Ananya Sen', phone: '+91 98765 33022', source: 'Direct Web', status: 'Proposal Sent', statusBg: COLORS.blueSoft, statusColor: COLORS.blue },
      { name: 'Subhojit Paul', phone: '+91 98765 33023', source: 'Referral', status: 'Negotiating', statusBg: COLORS.orangeSoft, statusColor: COLORS.orange },
      { name: 'Paramita Das', phone: '+91 98765 33024', source: 'Events', status: 'Converted', statusBg: COLORS.greenSoft, statusColor: COLORS.green },
    ]
  },
  'South': {
    target: '₹2.00 Cr',
    achieved: '₹1.50 Cr',
    leadsCount: 186,
    conversion: '48.1%',
    leadsList: [
      { name: 'Srinivasan K.', phone: '+91 98765 33031', source: 'Walk-in', status: 'New', statusBg: COLORS.greenSoft, statusColor: COLORS.green },
      { name: 'Divya Nair', phone: '+91 98765 33032', source: 'Meta Ads', status: 'In Discussion', statusBg: COLORS.blueSoft, statusColor: COLORS.blue },
      { name: 'Venkatesh Rao', phone: '+91 98765 33033', source: 'Referral', status: 'Converted', statusBg: COLORS.greenSoft, statusColor: COLORS.green },
    ]
  }
};

export default function OperationsAllSalesTeamsScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('North');
  const zones = ['North', 'West', 'East', 'South'];
  const activeData = ZONE_DATA[activeTab];

  return (
    <OperationsShell navigation={navigation} active="Systems" hideProfile={true} showBack={true}>
      <PageTitle
        title="All Sales Zones"
        subtitle="Select a zone to monitor metrics and active lead channels."
      />

      <View style={localStyles.container}>
        {/* Horizontal Zone Select Tabs */}
        <View style={localStyles.tabBar}>
          {zones.map((zone) => {
            const isActive = activeTab === zone;
            return (
              <TouchableOpacity
                key={zone}
                activeOpacity={0.8}
                style={[localStyles.tabBtn, isActive && localStyles.activeTabBtn]}
                onPress={() => setActiveTab(zone)}
              >
                <Text style={[localStyles.tabBtnText, isActive && localStyles.activeTabBtnText]}>
                  {zone}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Zone Overview Metrics */}
        <View style={localStyles.statsCard}>
          <Text style={localStyles.cardHeader}>{activeTab} Zone Overview</Text>
          <View style={localStyles.statsRow}>
            <View style={localStyles.statItem}>
              <Text style={localStyles.statValue}>{activeData.leadsCount}</Text>
              <Text style={localStyles.statLabel}>Total Leads</Text>
            </View>
            <View style={localStyles.statItem}>
              <Text style={localStyles.statValue}>{activeData.conversion}</Text>
              <Text style={localStyles.statLabel}>Conversion</Text>
            </View>
            <View style={localStyles.statItem}>
              <Text style={[localStyles.statValue, { color: COLORS.green }]}>{activeData.achieved}</Text>
              <Text style={localStyles.statLabel}>Achieved</Text>
            </View>
          </View>
        </View>

        {/* Active Zone Leads */}
        <Text style={localStyles.sectionTitle}>{activeTab} Zone Active Leads</Text>
        <View style={localStyles.leadsCard}>
          {activeData.leadsList.map((lead, idx) => (
            <View
              key={idx}
              style={[
                localStyles.leadRow,
                idx !== activeData.leadsList.length - 1 && localStyles.divider,
              ]}
            >
              <View style={localStyles.leadIcon}>
                <Ionicons name="person-outline" size={18} color={COLORS.navy} />
              </View>
              <View style={localStyles.leadMeta}>
                <Text style={localStyles.leadName}>{lead.name}</Text>
                <Text style={localStyles.leadSub}>{lead.phone} • {lead.source}</Text>
              </View>
              <View style={[localStyles.tag, { backgroundColor: lead.statusBg }]}>
                <Text style={[localStyles.tagText, { color: lead.statusColor }]}>{lead.status}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </OperationsShell>
  );
}

const localStyles = StyleSheet.create({
  container: {
    marginTop: 10,
    paddingBottom: 20,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.track,
    borderRadius: 12,
    padding: 4,
    marginBottom: 20,
    justifyContent: 'space-between',
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeTabBtn: {
    backgroundColor: COLORS.white,
    ...SHADOW,
  },
  tabBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.text,
  },
  activeTabBtnText: {
    color: COLORS.navy,
  },
  statsCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    ...SHADOW,
  },
  cardHeader: {
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.navy,
    marginBottom: 14,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '900',
    color: COLORS.navy,
  },
  statLabel: {
    fontSize: 11,
    color: COLORS.muted,
    marginTop: 4,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.navy,
    marginTop: 10,
    marginBottom: 12,
  },
  leadsCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 16,
    paddingHorizontal: 16,
    ...SHADOW,
  },
  leadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.track,
  },
  leadIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.track,
    alignItems: 'center',
    justifyContent: 'center',
  },
  leadMeta: {
    flex: 1,
    marginLeft: 12,
  },
  leadName: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.navy,
  },
  leadSub: {
    fontSize: 11.5,
    color: COLORS.muted,
    marginTop: 2,
    fontWeight: '600',
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  tagText: {
    fontSize: 10.5,
    fontWeight: '800',
  },
});
