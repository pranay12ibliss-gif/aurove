import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  COLORS,
  OperationsShell,
  PageTitle,
} from './OperationsShared';

const ACTIVITY_EXTRA_DETAILS = {
  'Site Visit Review': {
    updatedBy: 'Amit Verma',
    department: 'Sales & Field',
    date: 'Today, 10:30 AM',
    category: 'Field Operations',
    description: 'Conducted a thorough site visit at Greenwood Residences. Reviewed construction progress and verified safety compliance. All major checkpoints have been verified.',
    actionItems: [
      'Approve contractor invoice for Phase 2',
      'Schedule next inspection in 14 days',
      'Follow up on material delivery'
    ],
    history: [
      { action: 'Review Completed', time: 'Today, 10:30 AM' },
      { action: 'Visit Started', time: 'Today, 09:00 AM' }
    ]
  },
  'CRM Weekly Summary': {
    updatedBy: 'Rahul Singh',
    department: 'Customer Relations',
    date: 'Yesterday, 06:15 PM',
    category: 'Reporting',
    description: 'Weekly summary of CRM activities, including lead conversions, active follow-ups, and customer feedback resolution rates for the past 7 days.',
    actionItems: [
      'Review pending high-priority escalations',
      'Approve new lead assignment workflow'
    ],
    history: [
      { action: 'Report Submitted', time: 'Yesterday, 06:15 PM' },
      { action: 'Data Collated', time: 'Yesterday, 04:30 PM' }
    ]
  },
  'Operations Update': {
    updatedBy: 'Neha Sharma',
    department: 'Core Operations',
    date: 'May 15, 2025',
    category: 'General',
    description: 'Routine update on inter-departmental workflows, budget realignments, and general administrative resource allocations for the upcoming month.',
    actionItems: [
      'Approve updated resource allocation sheet',
      'Review inter-department communications policy'
    ],
    history: [
      { action: 'Update Drafted', time: 'May 15, 2025, 11:20 AM' }
    ]
  }
};

export default function OperationsActivityDetailsScreen({ navigation, route }) {
  const activity = route?.params?.activity || {
    title: 'Activity Detail',
    desc: 'General update',
    status: 'Pending',
    statusColor: COLORS.orange,
    statusBg: COLORS.orangeSoft,
    icon: 'document-text-outline',
    iconColor: COLORS.navy,
    iconBg: COLORS.bg
  };

  const details = ACTIVITY_EXTRA_DETAILS[activity.title] || {
    updatedBy: 'System',
    department: 'Operations',
    date: 'Recently',
    category: 'General',
    description: 'Standard activity log and system update.',
    actionItems: ['No pending actions'],
    history: [{ action: 'Activity Logged', time: 'Recently' }]
  };

  return (
    <OperationsShell navigation={navigation} active="Dashboard" hideProfile={true} showBack={true}>
      <PageTitle 
        title="Activity Details"
        subtitle="Review recent operational activities and updates."
      />

      <View style={localStyles.container}>
        <View style={localStyles.headerCard}>
          <View style={[localStyles.iconWrap, { backgroundColor: activity.iconBg }]}>
            <Ionicons name={activity.icon} size={32} color={activity.iconColor} />
          </View>
          <View style={localStyles.headerMeta}>
            <Text style={localStyles.title}>{activity.title}</Text>
            <Text style={localStyles.subtitle}>{details.category}</Text>
          </View>
          <View style={[localStyles.statusPill, { backgroundColor: activity.statusBg }]}>
            <Text style={[localStyles.statusText, { color: activity.statusColor }]}>{activity.status}</Text>
          </View>
        </View>

        <Text style={localStyles.sectionTitle}>Activity Information</Text>
        <View style={localStyles.infoList}>
          <InfoRow label="Updated By" value={details.updatedBy} />
          <InfoRow label="Department" value={details.department} />
          <InfoRow label="Date & Time" value={details.date} />
          
          <View style={localStyles.descWrap}>
            <Text style={localStyles.descLabel}>Description</Text>
            <Text style={localStyles.descText}>{details.description}</Text>
          </View>
        </View>

        <Text style={localStyles.sectionTitle}>Action Items</Text>
        <View style={localStyles.actionList}>
          {details.actionItems.map((item, idx) => (
            <View key={idx} style={[localStyles.actionItem, idx === details.actionItems.length - 1 && { borderBottomWidth: 0 }]}>
              <Ionicons name="checkmark-circle-outline" size={20} color={COLORS.teal} />
              <Text style={localStyles.actionText}>{item}</Text>
            </View>
          ))}
        </View>

        <Text style={localStyles.sectionTitle}>Activity History</Text>
        <View style={localStyles.historyList}>
          {details.history.map((hist, idx) => (
            <View key={idx} style={localStyles.historyItem}>
              <View style={localStyles.historyDot} />
              {idx !== details.history.length - 1 && <View style={localStyles.historyLine} />}
              <View style={localStyles.historyContent}>
                <Text style={localStyles.historyAction}>{hist.action}</Text>
                <Text style={localStyles.historyTime}>{hist.time}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </OperationsShell>
  );
}

function InfoRow({ label, value }) {
  return (
    <View style={localStyles.infoRow}>
      <Text style={localStyles.infoLabel}>{label}</Text>
      <Text style={localStyles.infoValue}>{value}</Text>
    </View>
  );
}

const localStyles = StyleSheet.create({
  container: {
    marginTop: 10,
    paddingBottom: 20,
  },
  headerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E8EF',
  },
  iconWrap: {
    width: 54,
    height: 54,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerMeta: {
    flex: 1,
    marginLeft: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: '#051945',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6A768F',
  },
  statusPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginLeft: 10,
  },
  statusText: {
    fontSize: 12.5,
    fontWeight: '800',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#051945',
    marginTop: 10,
    marginBottom: 12,
  },
  infoList: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E8EF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F3F8',
  },
  infoLabel: {
    fontSize: 14,
    color: '#6A768F',
    fontWeight: '600',
  },
  infoValue: {
    fontSize: 14,
    color: '#051945',
    fontWeight: '700',
  },
  descWrap: {
    marginTop: 12,
    paddingTop: 12,
  },
  descLabel: {
    fontSize: 14,
    color: '#6A768F',
    fontWeight: '600',
    marginBottom: 6,
  },
  descText: {
    fontSize: 14,
    color: '#051945',
    lineHeight: 20,
  },
  actionList: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E8EF',
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E8EF',
  },
  actionText: {
    flex: 1,
    fontSize: 14,
    color: '#051945',
    fontWeight: '600',
    marginLeft: 12,
  },
  historyList: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E8EF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 30,
  },
  historyItem: {
    flexDirection: 'row',
    marginBottom: 16,
    position: 'relative',
  },
  historyDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#0BA16D',
    marginTop: 4,
    zIndex: 2,
  },
  historyLine: {
    position: 'absolute',
    left: 5,
    top: 16,
    bottom: -16,
    width: 2,
    backgroundColor: '#E7F8EE',
    zIndex: 1,
  },
  historyContent: {
    marginLeft: 16,
    flex: 1,
  },
  historyAction: {
    fontSize: 14,
    fontWeight: '700',
    color: '#051945',
  },
  historyTime: {
    fontSize: 12,
    color: '#6A768F',
    marginTop: 4,
  },
});
