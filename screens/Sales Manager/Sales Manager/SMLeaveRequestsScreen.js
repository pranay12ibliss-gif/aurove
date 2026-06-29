import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import {
  ManagerScreen,
  Card,
  Avatar,
  Pill,
  COLORS,
  styles,
  leavesSeed,
  statusColor,
} from './SMCommon';

export default function SMLeaveRequestsScreen({ navigation }) {
  return (
    <ManagerScreen
      navigation={navigation}
      title="Leave Requests"
      subtitle="Executive leave applications visible to Manager, HR and Admin."
      active="More"
    >
      <View style={{ flexDirection: 'row', marginBottom: 12 }}>
        {['All (3)', 'Pending (2)', 'Approved (1)', 'Rejected (0)'].map((tab, index) => (
          <View
            key={tab}
            style={{
              paddingHorizontal: 11,
              paddingVertical: 7,
              borderRadius: 999,
              backgroundColor: index === 0 ? COLORS.green : '#F1F5F9',
              marginRight: 6,
            }}
          >
            <Text style={{ color: index === 0 ? COLORS.white : COLORS.navy, fontSize: 11, fontWeight: '900' }}>
              {tab}
            </Text>
          </View>
        ))}
      </View>

      {leavesSeed.map(item => (
        <Card key={item.id}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Avatar label={item.executive} size={54} />
            <View style={{ flex: 1 }}>
              <Text style={{ color: COLORS.navy, fontWeight: '900', fontSize: 16 }}>{item.executive}</Text>
              <Text style={{ color: COLORS.purple, fontWeight: '900', marginTop: 5 }}>
                <Ionicons name="calendar-outline" size={14} /> {item.type}
              </Text>
              <Text style={{ color: COLORS.muted, fontWeight: '700', marginTop: 5 }}>{item.reason}</Text>
              <Text style={{ color: COLORS.green, fontWeight: '800', marginTop: 7 }}>
                <Ionicons name="people" size={14} /> {item.shared}
              </Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Pill label={item.status} type={statusColor(item.status)} />
              <Text style={{ color: COLORS.navy, fontWeight: '900', marginTop: 10 }}>{item.days}</Text>
              <Text style={{ color: COLORS.muted, fontWeight: '700', marginTop: 5 }}>{item.period}</Text>
            </View>
          </View>

          <View style={{ height: 1, backgroundColor: COLORS.line, marginVertical: 13 }} />

          <View style={{ flexDirection: 'row' }}>
            <LeaveButton label="Approve" icon="checkmark-circle-outline" color={COLORS.green} bg={COLORS.softGreen} />
            <LeaveButton label="Hold" icon="time-outline" color={COLORS.orange} bg={COLORS.softOrange} />
            <LeaveButton label="Reject" icon="close-circle-outline" color={COLORS.red} bg={COLORS.softRed} />
          </View>
        </Card>
      ))}

      <Card>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <SummaryBox icon="hourglass-outline" label="Pending" value="2" color={COLORS.orange} />
          <View style={{ width: 1, height: 52, backgroundColor: COLORS.line }} />
          <SummaryBox icon="checkmark-circle" label="Approved" value="1" color={COLORS.green} />
        </View>
      </Card>
    </ManagerScreen>
  );
}

function LeaveButton({ icon, label, color, bg }) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      style={{
        flex: 1,
        minHeight: 42,
        borderRadius: 12,
        backgroundColor: bg,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        marginHorizontal: 4,
      }}
    >
      <Ionicons name={icon} size={18} color={color} />
      <Text style={{ color, fontWeight: '900', marginLeft: 6 }}>{label}</Text>
    </TouchableOpacity>
  );
}

function SummaryBox({ icon, label, value, color }) {
  return (
    <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: `${color}18`, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
        <Ionicons name={icon} size={24} color={color} />
      </View>
      <View>
        <Text style={{ color: COLORS.navy, fontWeight: '800' }}>{label}</Text>
        <Text style={{ color, fontWeight: '900', fontSize: 24 }}>{value}</Text>
      </View>
    </View>
  );
}
