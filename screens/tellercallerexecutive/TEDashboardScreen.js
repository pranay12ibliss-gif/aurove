


import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import {
  ExecutiveScreen,
  Card,
  StatCard,
  ActionTile,
  Avatar,
  ProgressBar,
  SectionTitle,
  COLORS,
  styles,
} from './TECommon';

export default function TEDashboardScreen({ navigation }) {
  return (
    <ExecutiveScreen
      navigation={navigation}
      title="Telecaller Executive Dashboard"
      subtitle="Open assigned PDF work and track daily submission status."
      active="Dashboard"
    >
      {/* ── Profile Card ── */}
      <Card>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Avatar label="T" size={58} />
          <View style={{ flex: 1 }}>
            <Text style={{ color: COLORS.navy, fontSize: 18, fontWeight: '900' }}>
              Hello, Telecaller Executive
            </Text>
            <Text style={{ color: COLORS.muted, fontWeight: '700', marginTop: 3 }}>
              CRM Executive
            </Text>
          </View>
        </View>
      </Card>

      {/* ── Stats Row ── */}
      <View style={{ flexDirection: 'row', marginBottom: 14 }}>
        <StatCard
          icon="clipboard-outline"
          label="Assigned Today"
          value="3"
          bg={COLORS.softBlue}
          color={COLORS.blue}
        />
        <StatCard
          icon="document-text-outline"
          label="Open PDFs"
          value="2"
          bg={COLORS.softPurple}
          color={COLORS.purple}
        />
        <StatCard
          icon="checkmark-circle-outline"
          label="Submitted"
          value="1"
          bg={COLORS.softGreen}
          color={COLORS.green}
        />
        <StatCard
          icon="time-outline"
          label="Pending"
          value="2"
          bg={COLORS.softOrange}
          color={COLORS.orange}
        />
      </View>

      {/* ── Current Tasks ── */}
      <Card>
        <SectionTitle title="Current Tasks" />
        <TaskRow
          icon="document-text"
          title="Campaign Analysis"
          sub="Open PDF"
          priority="High Priority"
          color={COLORS.red}
          // ✅ FIXED: was 'METaskDetails'
          onPress={() => navigation.navigate('TETaskDetails')}
        />
        <TaskRow
          icon="document-text-outline"
          title="Lead Source Summary"
          sub="Open PDF"
          priority="Medium Priority"
          color={COLORS.orange}
          // ✅ FIXED: was 'METaskDetails'
          onPress={() => navigation.navigate('TETaskDetails')}
        />
      </Card>

      {/* ── Today's Status ── */}
      <Card>
        <SectionTitle title="Today's Status" />
        <StatusRow
          icon="refresh-outline"
          label="In Progress"
          value="2"
          percent={70}
          color={COLORS.blue}
        />
        <StatusRow
          icon="checkmark-circle-outline"
          label="Completed"
          value="1"
          percent={35}
          color={COLORS.green}
        />
      </Card>

      {/* ── Quick Actions ── */}
      <Card>
        <SectionTitle title="Quick Actions" />
        <View style={{ flexDirection: 'row' }}>
          <ActionTile
            icon="document-text-outline"
            label="Open Assigned PDF"
            bg={COLORS.softBlue}
            color={COLORS.blue}
            // ✅ FIXED: was 'MEAssignedTasks'
            onPress={() => navigation.navigate('TEAssignedTasks')}
          />
          <ActionTile
            icon="cloud-upload-outline"
            label="Submit Work"
            bg={COLORS.softGreen}
            color={COLORS.green}
            // ✅ FIXED: was 'MESubmitCompletedWork'
            onPress={() => navigation.navigate('TESubmitCompletedWork')}
          />
        </View>
        <View style={{ flexDirection: 'row' }}>
          <ActionTile
            icon="calendar-outline"
            label="Apply Leave"
            bg={COLORS.softPurple}
            color={COLORS.purple}
            // ✅ FIXED: was 'MELeaveIssue'
            onPress={() => navigation.navigate('TELeaveIssue')}
          />
          <ActionTile
            icon="alert-circle-outline"
            label="Raise Issue"
            bg={COLORS.softOrange}
            color={COLORS.orange}
            // ✅ FIXED: was 'MELeaveIssue'
            onPress={() => navigation.navigate('TELeaveIssue')}
          />
        </View>
      </Card>
    </ExecutiveScreen>
  );
}

function TaskRow({ icon, title, sub, priority, color, onPress }) {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.line,
        borderRadius: 14,
        padding: 12,
        marginBottom: 10,
      }}
    >
      <View style={[styles.smallIcon, { backgroundColor: `${color}18` }]}>
        <Ionicons name={icon} size={18} color={color} />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={{ color: COLORS.navy, fontWeight: '900', fontSize: 15 }}>
          {title}
        </Text>
        <Text style={{ color: COLORS.blue, fontWeight: '900', marginTop: 4 }}>
          <Ionicons name="document-outline" size={13} /> {sub}
        </Text>
      </View>

      <View
        style={{
          backgroundColor: `${color}15`,
          borderRadius: 999,
          paddingHorizontal: 10,
          paddingVertical: 6,
        }}
      >
        <Text style={{ color, fontWeight: '900', fontSize: 11 }}>{priority}</Text>
      </View>

      <Ionicons name="chevron-forward" size={20} color={COLORS.muted} />
    </View>
  );
}

function StatusRow({ icon, label, value, percent, color }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 14 }}>
      <View style={[styles.smallIcon, { backgroundColor: `${color}18` }]}>
        <Ionicons name={icon} size={18} color={color} />
      </View>
      <Text style={{ width: 100, color: COLORS.navy, fontWeight: '900' }}>
        {label}
      </Text>
      <ProgressBar value={percent} color={color} />
      <Text
        style={{
          color: COLORS.navy,
          fontWeight: '900',
          fontSize: 18,
          marginLeft: 12,
        }}
      >
        {value}
      </Text>
    </View>
  );
}