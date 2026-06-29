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
  executivesSeed,
} from './TMCommon';

export default function TMMonthlyReportToAdminScreen({ navigation }) {
  return (
    <ManagerScreen
      navigation={navigation}
      title="Monthly Report to Admin"
      subtitle="Send each executive's monthly performance report to admin."
      active="Reports"
    >
      <Card>
        <Text style={styles.sectionTitle}>Executive Reports</Text>

        <View style={{ flexDirection: 'row', paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: COLORS.line }}>
          <Text style={{ flex: 1.5, color: COLORS.muted, fontWeight: '900' }}>Executive</Text>
          <Text style={{ flex: 1, color: COLORS.muted, fontWeight: '900', textAlign: 'center' }}>Tasks</Text>
          <Text style={{ flex: 1, color: COLORS.muted, fontWeight: '900', textAlign: 'center' }}>Avg Score</Text>
          <Text style={{ flex: 1.2, color: COLORS.muted, fontWeight: '900', textAlign: 'center' }}>Status</Text>
        </View>

        {executivesSeed.map((emp, index) => (
          <View
            key={emp.id}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingVertical: 13,
              borderBottomWidth: 1,
              borderBottomColor: COLORS.line,
            }}
          >
            <View style={{ flex: 1.5, flexDirection: 'row', alignItems: 'center' }}>
              <Avatar label={emp.avatar} size={38} />
              <Text style={{ color: COLORS.navy, fontWeight: '900' }}>{emp.name.split(' ')[0]}</Text>
            </View>

            <Text style={{ flex: 1, textAlign: 'center', color: COLORS.navy, fontWeight: '900', fontSize: 17 }}>
              {emp.tasks}
            </Text>
            <Text style={{ flex: 1, textAlign: 'center', color: COLORS.navy, fontWeight: '900', fontSize: 17 }}>
              {emp.avg}
            </Text>

            <View style={{ flex: 1.2, alignItems: 'center' }}>
              <Pill label={index < 2 ? 'Ready' : 'Sent'} type={index < 2 ? 'green' : 'blue'} />
            </View>
          </View>
        ))}
      </Card>

      <Card>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View style={{ flex: 1 }}>
            <Text style={styles.sectionTitle}>Admin Submission</Text>
            <Text style={{ color: COLORS.muted, fontWeight: '700', lineHeight: 20 }}>
              Compile monthly report and send to admin.
            </Text>

            <TouchableOpacity
              activeOpacity={0.85}
              style={[styles.primaryButton, { marginTop: 14, width: 190, backgroundColor: COLORS.green }]}
            >
              <Ionicons name="paper-plane-outline" size={20} color={COLORS.white} />
              <Text style={styles.primaryButtonText}>Send Report</Text>
            </TouchableOpacity>
          </View>

          <View
            style={{
              width: 96,
              height: 112,
              borderRadius: 18,
              backgroundColor: COLORS.softPurple,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="document-text-outline" size={44} color={COLORS.purple} />
            <View
              style={{
                position: 'absolute',
                right: 8,
                bottom: 8,
                width: 42,
                height: 42,
                borderRadius: 21,
                backgroundColor: COLORS.green,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Ionicons name="arrow-up" size={24} color={COLORS.white} />
            </View>
          </View>
        </View>
      </Card>

      <View
        style={{
          backgroundColor: COLORS.softGreen,
          borderColor: '#BCEBD1',
          borderWidth: 1,
          borderRadius: 14,
          padding: 14,
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: 14,
        }}
      >
        <Ionicons name="checkmark-circle-outline" size={24} color={COLORS.green} />
        <View style={{ marginLeft: 10 }}>
          <Text style={{ color: COLORS.green, fontWeight: '900' }}>Last report sent successfully.</Text>
          <Text style={{ color: COLORS.muted, fontWeight: '700', marginTop: 3 }}>Monthly admin report is up to date.</Text>
        </View>
      </View>
    </ManagerScreen>
  );
}
