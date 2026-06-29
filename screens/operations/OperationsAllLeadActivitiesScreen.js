import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  COLORS,
  OperationsShell,
  PageTitle,
  SHADOW,
} from './OperationsShared';

const ALL_ACTIVITIES = [
  { title: 'New lead added: Priya Sharma', desc: 'Source: Website', time: '10:30 AM', tag: 'New', tagColor: '#0BA16D', tagBg: '#E7F8EE', icon: 'person-add-outline', iconBg: '#E7F8EE', iconColor: '#0BA16D' },
  { title: 'Follow-up completed: Rajesh Verma', desc: 'Lead ID: LD-10234', time: 'Yesterday', tag: 'Contacted', tagColor: '#1A79C6', tagBg: '#E6F1FA', icon: 'call-outline', iconBg: '#E6F1FA', iconColor: '#1A79C6' },
  { title: 'Meeting scheduled: Ankit Patel', desc: 'Lead ID: LD-10198', time: 'May 15, 2025', tag: 'Scheduled', tagColor: '#F18F35', tagBg: '#FEF4EA', icon: 'calendar-outline', iconBg: '#FEF4EA', iconColor: '#F18F35' },
  { title: 'Assigned new representative: Divya Sen', desc: 'Representative: Joydeep Paul', time: 'May 14, 2025', tag: 'Assigned', tagColor: '#6E45C1', tagBg: '#F0EAF9', icon: 'people-outline', iconBg: '#F0EAF9', iconColor: '#6E45C1' },
];

export default function OperationsAllLeadActivitiesScreen({ navigation }) {
  return (
    <OperationsShell navigation={navigation} active="Systems" hideProfile={true} showBack={true}>
      <PageTitle
        title="All Lead Activities"
        subtitle="Complete sequence log of customer updates and assignments."
      />

      <View style={localStyles.container}>
        <View style={localStyles.listCard}>
          {ALL_ACTIVITIES.map((act, i) => (
            <TouchableOpacity
              key={i}
              activeOpacity={0.7}
              style={[localStyles.listItem, i !== ALL_ACTIVITIES.length - 1 && localStyles.listDivider]}
              onPress={() => navigation?.navigate?.('OperationsLeadActivityDetails', { activity: act })}
            >
              <View style={[localStyles.listIconWrap, { backgroundColor: act.iconBg }]}>
                <Ionicons name={act.icon} size={18} color={act.iconColor} />
              </View>
              <View style={localStyles.listInfo}>
                <Text style={localStyles.listTitle}>{act.title}</Text>
                <Text style={localStyles.listDesc}>{act.desc}</Text>
              </View>
              <View style={localStyles.listMeta}>
                <Text style={localStyles.listTime}>{act.time}</Text>
                <View style={[localStyles.tag, { backgroundColor: act.tagBg }]}>
                  <Text style={[localStyles.tagText, { color: act.tagColor }]}>{act.tag}</Text>
                </View>
              </View>
            </TouchableOpacity>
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
  listCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 16,
    ...SHADOW,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  listDivider: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.track,
  },
  listIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  listInfo: {
    flex: 1,
  },
  listTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.navy,
  },
  listDesc: {
    fontSize: 11,
    color: COLORS.text,
    marginTop: 2,
  },
  listMeta: {
    alignItems: 'flex-end',
  },
  listTime: {
    fontSize: 10.5,
    color: COLORS.muted,
    marginBottom: 4,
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
