import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import {
  ExecutiveScreen,
  Card,
  Pill,
  FileRow,
  InfoLine,
  COLORS,
  styles,
  assignedTasksSeed,
  priorityType,
  statusType,
} from './SECommon';

export default function SETaskDetailsScreen({ navigation, route }) {
  const taskId = route?.params?.taskId;
  const task = assignedTasksSeed.find(item => item.id === taskId) || assignedTasksSeed[0];

  return (
    <ExecutiveScreen
      navigation={navigation}
      title="Task Details"
      subtitle="Open assigned PDF, complete the work and submit before end of day."
      active="Tasks"
    >
      <Card>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View style={[styles.iconCircle, { backgroundColor: COLORS.softPurple }]}>
            <Ionicons name="document-text" size={24} color={COLORS.purple} />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={{ color: COLORS.navy, fontWeight: '900', fontSize: 17 }}>
              {task.title}
            </Text>
            <Text style={{ color: COLORS.red, fontWeight: '900', marginTop: 4 }}>
              {task.priority} Priority
            </Text>
          </View>

          <Pill label={task.priority} type={priorityType(task.priority)} />
        </View>

        <View style={{ height: 1, backgroundColor: COLORS.line, marginVertical: 14 }} />

        <InfoLine icon="person-outline" label="Assigned By" value={`${task.assignedBy} (${task.managerRole})`} />
        <InfoLine icon="calendar-outline" label="Due Date" value={task.due} color={COLORS.green} />
        <InfoLine icon="checkmark-circle-outline" label="Status" value={task.status} color={COLORS.green} />

        <View style={{ marginTop: 12 }}>
          <Text style={{ color: COLORS.muted, fontWeight: '700', marginBottom: 5 }}>Description</Text>
          <Text style={{ color: COLORS.text, fontWeight: '700', lineHeight: 20 }}>
            {task.description}
          </Text>
        </View>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Attached PDF</Text>
        <FileRow
          file={task.pdf}
          size={task.size}
          buttonLabel="Open PDF"
          onPress={() => {}}
        />
      </Card>

      <TouchableOpacity
        activeOpacity={0.85}
        style={[styles.primaryButton, { backgroundColor: COLORS.green }]}
        onPress={() => navigation.navigate('MESubmitCompletedWork', { taskId: task.id })}
      >
        <Ionicons name="cloud-upload-outline" size={20} color={COLORS.white} />
        <Text style={styles.primaryButtonText}>Complete & Submit Work</Text>
      </TouchableOpacity>
    </ExecutiveScreen>
  );
}
