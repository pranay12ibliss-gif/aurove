import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import {
  ExecutiveScreen,
  Card,
  Avatar,
  Pill,
  ActionTile,
  COLORS,
  styles,
} from './SECommon';

export default function SEProfileScreen({ navigation }) {
  return (
    <ExecutiveScreen
      navigation={navigation}
      title="Executive Profile"
      subtitle="View profile, work stats and quick links."
      active="Profile"
    >
      <Card>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Avatar label="K" size={68} />
          <View style={{ flex: 1 }}>
            <Text style={{ color: COLORS.navy, fontSize: 19, fontWeight: '900' }}>
              Kavya Nair
            </Text>
            <Text style={{ color: COLORS.muted, fontWeight: '700', marginTop: 4 }}>
              Marketing Executive
            </Text>
            <Text style={{ color: COLORS.muted, fontWeight: '700', marginTop: 4 }}>
              MRK-2045
            </Text>
          </View>
          <Pill label="Active" type="green" />
        </View>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Basic Information</Text>
        <ProfileRow icon="id-card-outline" label="Employee ID" value="MRK-2045" />
        <ProfileRow icon="mail-outline" label="Email" value="kavya.nair@aurov.com" />
        <ProfileRow icon="call-outline" label="Phone" value="9876543210" />
        <ProfileRow icon="briefcase-outline" label="Role" value="Marketing Executive" />
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Work Stats</Text>
        <View style={{ flexDirection: 'row' }}>
          <StatMini label="Tasks Completed" value="38" />
          <StatMini label="Avg Score" value="4.4" />
          <StatMini label="On-Time Rate" value="89%" />
        </View>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Quick Links</Text>
        <View style={{ flexDirection: 'row' }}>
          <ActionTile
            icon="document-text-outline"
            label="My Tasks"
            bg={COLORS.softBlue}
            color={COLORS.blue}
            onPress={() => navigation.navigate('MEAssignedTasks')}
          />
          <ActionTile
            icon="cloud-upload-outline"
            label="My Submissions"
            bg={COLORS.softGreen}
            color={COLORS.green}
            onPress={() => navigation.navigate('MESubmissionHistory')}
          />
        </View>
        <View style={{ flexDirection: 'row' }}>
          <ActionTile
            icon="calendar-outline"
            label="Leave History"
            bg={COLORS.softPurple}
            color={COLORS.purple}
            onPress={() => navigation.navigate('MELeaveStatus')}
          />
          <ActionTile
            icon="alert-circle-outline"
            label="My Issues"
            bg={COLORS.softOrange}
            color={COLORS.orange}
            onPress={() => navigation.navigate('SEIssueStatus')}
          />
        </View>
      </Card>

      <TouchableOpacity
        activeOpacity={0.85}
        style={[styles.primaryButton, { backgroundColor: COLORS.red }]}
        onPress={() => navigation.navigate('Login')}
      >
        <Ionicons name="log-out-outline" size={20} color={COLORS.white} />
        <Text style={styles.primaryButtonText}>Logout</Text>
      </TouchableOpacity>
    </ExecutiveScreen>
  );
}

function ProfileRow({ icon, label, value }) {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 11,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.line,
      }}
    >
      <View style={[styles.smallIcon, { backgroundColor: COLORS.softBlue }]}>
        <Ionicons name={icon} size={18} color={COLORS.blue} />
      </View>
      <Text style={{ flex: 1, color: COLORS.muted, fontWeight: '800' }}>{label}</Text>
      <Text style={{ color: COLORS.navy, fontWeight: '900', flex: 1.4, textAlign: 'right' }}>
        {value}
      </Text>
    </View>
  );
}

function StatMini({ label, value }) {
  return (
    <View
      style={{
        flex: 1,
        borderWidth: 1,
        borderColor: COLORS.line,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 15,
        marginHorizontal: 4,
      }}
    >
      <Text style={{ color: COLORS.muted, fontWeight: '800', fontSize: 11, textAlign: 'center' }}>
        {label}
      </Text>
      <Text style={{ color: COLORS.navy, fontWeight: '900', fontSize: 22, marginTop: 5 }}>
        {value}
      </Text>
    </View>
  );
}
