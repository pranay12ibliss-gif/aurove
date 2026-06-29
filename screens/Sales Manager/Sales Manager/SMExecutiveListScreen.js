import React, { useMemo } from 'react';
import { View, Text, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../../../context/AppContext';

import {
  ManagerScreen,
  Card,
  Avatar,
  Pill,
  ProgressBar,
  COLORS,
  styles,
  executivesSeed,
  statusColor,
} from './SMCommon';

export default function SMExecutiveListScreen({ navigation, route }) {
  const app = useApp();
  const highlightEmployeeId = route?.params?.highlightEmployeeId;

  const executiveRows = useMemo(() => {
    const live = Array.isArray(app?.employees) ? app.employees : [];
    const merged = [...live, ...executivesSeed];
    const seen = new Set();

    return merged.filter(item => {
      const key = item.employeeId || item.id;
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, [app?.employees]);

  return (
    <ManagerScreen
      navigation={navigation}
      title="Team Management"
      subtitle="Manage and monitor your executives."
      active="Team"
    >
      <View
        style={{
          height: 46,
          borderRadius: 14,
          borderWidth: 1,
          borderColor: COLORS.line,
          paddingHorizontal: 12,
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: 12,
          backgroundColor: COLORS.white,
        }}
      >
        <Ionicons name="search-outline" size={19} color={COLORS.muted} />
        <TextInput
          placeholder="Search executives..."
          placeholderTextColor="#9AA6B8"
          style={{ flex: 1, marginLeft: 8, color: COLORS.navy, fontWeight: '700' }}
        />
        <Ionicons name="options-outline" size={20} color={COLORS.navy} />
      </View>

      <View style={{ flexDirection: 'row', marginBottom: 12 }}>
        {['All', 'Active', 'Inactive'].map((tab, index) => (
          <View
            key={tab}
            style={{
              paddingHorizontal: 13,
              paddingVertical: 8,
              borderRadius: 999,
              backgroundColor: index === 0 ? COLORS.green : '#F1F5F9',
              marginRight: 8,
            }}
          >
            <Text style={{ color: index === 0 ? COLORS.white : COLORS.navy, fontWeight: '900', fontSize: 12 }}>
              {tab}
            </Text>
          </View>
        ))}
      </View>

      <Card>
        {executiveRows.map((emp, index) => {
          const id = emp.employeeId || emp.id;
          const isHighlighted = highlightEmployeeId && highlightEmployeeId === id;
          const score = typeof emp.score === 'number' ? emp.score : 0;

          return (
            <TouchableOpacity
              key={id}
              activeOpacity={0.85}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: 12,
                borderBottomWidth: index === executiveRows.length - 1 ? 0 : 1,
                borderBottomColor: COLORS.line,
                backgroundColor: isHighlighted ? COLORS.softGreen : 'transparent',
                borderRadius: isHighlighted ? 12 : 0,
                paddingHorizontal: isHighlighted ? 10 : 0,
                marginHorizontal: isHighlighted ? -10 : 0,
              }}
              onPress={() => navigation.navigate('MMExecutivePerformance', { executiveId: id })}
            >
              <Avatar label={emp.avatar || emp.name} size={46} />
              <View style={{ flex: 1 }}>
                <Text style={{ color: COLORS.navy, fontWeight: '900', fontSize: 15 }}>{emp.name}</Text>
                <Text style={{ color: COLORS.muted, fontWeight: '700', fontSize: 11 }}>
                  {id} - {score}%
                </Text>
                <View style={{ marginTop: 7, width: '90%' }}>
                  <ProgressBar value={score} color={COLORS.green} />
                </View>
              </View>
              <Pill label={emp.status || 'Active'} type={statusColor(emp.status || 'Active')} />
              <Ionicons name="chevron-forward" size={20} color={COLORS.muted} />
            </TouchableOpacity>
          );
        })}
      </Card>

      <TouchableOpacity
        activeOpacity={0.85}
        style={[styles.primaryButton, { backgroundColor: COLORS.green }]}
        onPress={() => navigation.navigate('MMAddExecutive')}
      >
        <Ionicons name="add-circle-outline" size={21} color={COLORS.white} />
        <Text style={styles.primaryButtonText}>Add New Executive</Text>
      </TouchableOpacity>
    </ManagerScreen>
  );
}
