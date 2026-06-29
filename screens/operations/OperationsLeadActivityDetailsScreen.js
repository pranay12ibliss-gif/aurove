import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  COLORS,
  OperationsShell,
  PageTitle,
  SHADOW,
} from './OperationsShared';

const LEAD_ACTIVITY_DETAILS = {
  'New lead added: Priya Sharma': {
    leadId: 'LD-10245',
    source: 'Website Landing Page',
    assignedAgent: 'Amit Verma',
    contact: '+91 98765 11001',
    email: 'priya.sharma@example.com',
    notes: 'Interested in 3BHK premium apartments in Greenwood Residences. Requested a callback regarding downpayment schemes.',
    timeline: [
      { action: 'Lead Assigned to Amit Verma', time: '10:32 AM' },
      { action: 'Lead Created via Web Form', time: '10:30 AM' },
    ],
  },
  'Follow-up completed: Rajesh Verma': {
    leadId: 'LD-10234',
    source: 'Google Search Ads',
    assignedAgent: 'Sonia Gupta',
    contact: '+91 98765 11002',
    email: 'rajesh.verma@example.com',
    notes: 'Completed secondary callback. Lead requested site visit scheduling options for next weekend.',
    timeline: [
      { action: 'Follow-up marked Completed', time: 'Yesterday, 04:30 PM' },
      { action: 'Call initiated by Agent', time: 'Yesterday, 04:15 PM' },
    ],
  },
  'Meeting scheduled: Ankit Patel': {
    leadId: 'LD-10198',
    source: 'Direct Walk-in',
    assignedAgent: 'Rohan Mehta',
    contact: '+91 98765 11003',
    email: 'ankit.patel@example.com',
    notes: 'Face-to-face meeting scheduled at corporate office to discuss plot pricing and customized payment structures.',
    timeline: [
      { action: 'Meeting Confirmation Sent', time: 'May 15, 2025, 02:00 PM' },
      { action: 'Meeting scheduled by Agent', time: 'May 15, 2025, 01:45 PM' },
    ],
  },
};

export default function OperationsLeadActivityDetailsScreen({ navigation, route }) {
  const activity = route?.params?.activity || {
    title: 'Lead Activity',
    desc: 'Activity description',
    time: 'Recently',
    tag: 'Update',
    tagColor: COLORS.navy,
    tagBg: COLORS.track,
    icon: 'person-outline',
    iconColor: COLORS.navy,
    iconBg: COLORS.track,
  };

  const details = LEAD_ACTIVITY_DETAILS[activity.title] || {
    leadId: 'LD-10000',
    source: 'Direct Referral',
    assignedAgent: 'Unassigned',
    contact: 'N/A',
    email: 'N/A',
    notes: 'General lead interaction update logged.',
    timeline: [{ action: 'Log Created', time: 'Recently' }],
  };

  return (
    <OperationsShell navigation={navigation} active="Systems" hideProfile={true} showBack={true}>
      <PageTitle
        title="Lead Activity Detail"
        subtitle="Detailed log of lead changes and progression."
      />

      <View style={localStyles.container}>
        {/* Header Card */}
        <View style={localStyles.headerCard}>
          <View style={[localStyles.iconWrap, { backgroundColor: activity.iconBg }]}>
            <Ionicons name={activity.icon} size={28} color={activity.iconColor} />
          </View>
          <View style={localStyles.headerMeta}>
            <Text style={localStyles.title} numberOfLines={1}>{activity.title.split(': ').pop() || activity.title}</Text>
            <Text style={localStyles.subtitle}>{details.leadId}</Text>
          </View>
          <View style={[localStyles.statusTag, { backgroundColor: activity.tagBg }]}>
            <Text style={[localStyles.statusText, { color: activity.tagColor }]}>{activity.tag}</Text>
          </View>
        </View>

        {/* Lead Details */}
        <Text style={localStyles.sectionTitle}>Lead Information</Text>
        <View style={localStyles.infoCard}>
          <InfoRow label="Source" value={details.source} />
          <InfoRow label="Assigned Executive" value={details.assignedAgent} />
          <InfoRow label="Contact Number" value={details.contact} />
          <InfoRow label="Email Address" value={details.email} />
          <View style={localStyles.notesContainer}>
            <Text style={localStyles.notesLabel}>Notes / Action Description</Text>
            <Text style={localStyles.notesText}>{details.notes}</Text>
          </View>
        </View>

        {/* History Timeline */}
        <Text style={localStyles.sectionTitle}>Timeline History</Text>
        <View style={localStyles.historyCard}>
          {details.timeline.map((item, idx) => (
            <View key={idx} style={localStyles.historyItem}>
              <View style={localStyles.historyDot} />
              {idx !== details.timeline.length - 1 && <View style={localStyles.historyLine} />}
              <View style={localStyles.historyContent}>
                <Text style={localStyles.historyAction}>{item.action}</Text>
                <Text style={localStyles.historyTime}>{item.time}</Text>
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
    marginBottom: 20,
    backgroundColor: COLORS.white,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.line,
    ...SHADOW,
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerMeta: {
    flex: 1,
    marginLeft: 14,
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.navy,
  },
  subtitle: {
    fontSize: 12.5,
    fontWeight: '600',
    color: COLORS.muted,
    marginTop: 2,
  },
  statusTag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '800',
  },
  sectionTitle: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.navy,
    marginTop: 10,
    marginBottom: 12,
  },
  infoCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 16,
    marginBottom: 20,
    ...SHADOW,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.track,
  },
  infoLabel: {
    fontSize: 13,
    color: COLORS.text,
    fontWeight: '600',
  },
  infoValue: {
    fontSize: 13,
    color: COLORS.navy,
    fontWeight: '700',
  },
  notesContainer: {
    marginTop: 12,
  },
  notesLabel: {
    fontSize: 12,
    color: COLORS.text,
    fontWeight: '600',
    marginBottom: 6,
  },
  notesText: {
    fontSize: 13,
    color: COLORS.navy,
    lineHeight: 18,
    fontWeight: '500',
  },
  historyCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 16,
    ...SHADOW,
  },
  historyItem: {
    flexDirection: 'row',
    marginBottom: 16,
    position: 'relative',
  },
  historyDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.teal,
    marginTop: 4,
    zIndex: 2,
  },
  historyLine: {
    position: 'absolute',
    left: 4,
    top: 14,
    bottom: -16,
    width: 2,
    backgroundColor: COLORS.track,
    zIndex: 1,
  },
  historyContent: {
    marginLeft: 16,
    flex: 1,
  },
  historyAction: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.navy,
  },
  historyTime: {
    fontSize: 11.5,
    color: COLORS.muted,
    marginTop: 2,
    fontWeight: '600',
  },
});
