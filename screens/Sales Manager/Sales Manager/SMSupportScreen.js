import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ManagerShell, COLORS } from './SMShared';

const SUPPORT_KEY = 'MM_SUPPORT_REQUESTS';

export default function SMSupportScreen({ navigation }) {
  const [subject, setSubject] = useState('Need help with PDF work assignment');
  const [message, setMessage] = useState('');
  const [toast, setToast] = useState('');

  const showToast = text => {
    setToast(text);
    setTimeout(() => setToast(''), 1600);
  };

  const submitSupport = async () => {
    if (!subject.trim() || !message.trim()) {
      showToast('Please enter subject and message');
      return;
    }

    const request = {
      id: `SUP-${Date.now()}`,
      subject: subject.trim(),
      message: message.trim(),
      status: 'Open',
      createdAt: new Date().toISOString(),
    };

    const raw = await AsyncStorage.getItem(SUPPORT_KEY);
    const oldRows = raw ? JSON.parse(raw) : [];
    await AsyncStorage.setItem(SUPPORT_KEY, JSON.stringify([request, ...oldRows]));

    setMessage('');
    showToast('Support request submitted');
  };

  return (
    <ManagerShell navigation={navigation} active="More" hideBack>
      <View style={styles.topHeader}>
        <TouchableOpacity style={styles.backBtn} activeOpacity={0.85} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color={COLORS.navy} />
        </TouchableOpacity>

        <View style={{ flex: 1 }}>
          <Text style={styles.headerTitle}>Support</Text>
          <Text style={styles.headerSub}>Help, HR and technical support</Text>
        </View>
      </View>

      <View style={styles.heroCard}>
        <View style={styles.heroIcon}>
          <Ionicons name="headset-outline" size={30} color={COLORS.teal} />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.heroTitle}>How can we help?</Text>
          <Text style={styles.heroText}>
            Raise a support request and our team will contact you soon.
          </Text>
        </View>
      </View>

      <View style={styles.quickHelpRow}>
        <QuickHelp
          icon="call-outline"
          title="Call HR"
          subtitle="Quick support"
          onPress={() => Linking.openURL('tel:+919876543210')}
        />
        <QuickHelp
          icon="mail-outline"
          title="Email"
          subtitle="Send query"
          onPress={() => Linking.openURL('mailto:support@aurovreality.com')}
        />
      </View>

      <View style={styles.formCard}>
        <Text style={styles.formTitle}>Create Support Ticket</Text>

        <Text style={styles.label}>Subject</Text>
        <TextInput
          value={subject}
          onChangeText={setSubject}
          placeholder="Enter subject"
          placeholderTextColor="#97A3B6"
          style={styles.input}
        />

        <Text style={styles.label}>Message</Text>
        <TextInput
          value={message}
          onChangeText={setMessage}
          placeholder="Explain your issue here"
          placeholderTextColor="#97A3B6"
          multiline
          textAlignVertical="top"
          style={styles.messageInput}
        />

        <TouchableOpacity activeOpacity={0.85} style={styles.submitBtn} onPress={submitSupport}>
          <Ionicons name="send-outline" size={19} color={COLORS.white} />
          <Text style={styles.submitText}>Submit Request</Text>
        </TouchableOpacity>
      </View>

      {toast ? (
        <View style={styles.toast}>
          <Text style={styles.toastText}>{toast}</Text>
        </View>
      ) : null}
    </ManagerShell>
  );
}

function QuickHelp({ icon, title, subtitle, onPress }) {
  return (
    <TouchableOpacity activeOpacity={0.85} style={styles.quickHelpCard} onPress={onPress}>
      <View style={styles.quickHelpIcon}>
        <Ionicons name={icon} size={22} color={COLORS.teal} />
      </View>
      <Text style={styles.quickHelpTitle}>{title}</Text>
      <Text style={styles.quickHelpSub}>{subtitle}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 14,
  },
  backBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
  },
  headerTitle: {
    color: COLORS.navy,
    fontSize: 22,
    fontWeight: '900',
  },
  headerSub: {
    color: COLORS.muted,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 2,
  },
  heroCard: {
    backgroundColor: '#EAF9F8',
    borderRadius: 22,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#CDEFEA',
  },
  heroIcon: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  heroTitle: {
    color: COLORS.navy,
    fontSize: 18,
    fontWeight: '900',
  },
  heroText: {
    color: COLORS.muted,
    fontSize: 12.5,
    fontWeight: '700',
    marginTop: 4,
    lineHeight: 18,
  },
  quickHelpRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  quickHelpCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 15,
    alignItems: 'center',
    marginRight: 10,
  },
  quickHelpIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#EAF9F8',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 9,
  },
  quickHelpTitle: {
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: '900',
  },
  quickHelpSub: {
    color: COLORS.muted,
    fontSize: 11.5,
    fontWeight: '700',
    marginTop: 2,
  },
  formCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 16,
    marginBottom: 20,
  },
  formTitle: {
    color: COLORS.navy,
    fontSize: 17,
    fontWeight: '900',
    marginBottom: 14,
  },
  label: {
    color: COLORS.navy,
    fontSize: 13,
    fontWeight: '900',
    marginBottom: 7,
  },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 14,
    paddingHorizontal: 12,
    color: COLORS.navy,
    fontWeight: '700',
    marginBottom: 14,
  },
  messageInput: {
    minHeight: 110,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 14,
    padding: 12,
    color: COLORS.navy,
    fontWeight: '700',
    lineHeight: 20,
    marginBottom: 16,
  },
  submitBtn: {
    minHeight: 50,
    borderRadius: 16,
    backgroundColor: COLORS.teal,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  submitText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '900',
    marginLeft: 8,
  },
  toast: {
    position: 'absolute',
    left: 18,
    right: 18,
    bottom: 20,
    backgroundColor: COLORS.navy,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  toastText: {
    color: COLORS.white,
    fontWeight: '900',
  },
});