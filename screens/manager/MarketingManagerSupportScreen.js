

import React, { useCallback, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Linking,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { useApp } from '../../context/AppContext';
import { ManagerShell, COLORS } from './MarketingManagerShared';

const SUPPORT_KEY = 'MM_SUPPORT_REQUESTS';

const SUPPORT_PHONE = '+919876543210';
const SUPPORT_EMAIL = 'support@aurovreality.com';

const UI = {
  navy: COLORS.navy || '#082B5F',
  teal: COLORS.teal || COLORS.green || '#00A86B',
  green: COLORS.green || '#00A86B',
  blue: COLORS.blue || '#1E7BFF',
  red: COLORS.red || '#EF4444',
  white: COLORS.white || '#FFFFFF',
  line: COLORS.line || '#E5EAF2',
  muted: COLORS.muted || '#6B7890',
  bg: COLORS.bg || '#F5F8FC',
};

function cleanText(value, fallback = '') {
  if (value === null || value === undefined) return fallback;
  const text = String(value).trim();
  return text || fallback;
}

function extractArrayPayload(parsed) {
  if (Array.isArray(parsed)) return parsed;

  if (!parsed || typeof parsed !== 'object') return [];

  const possibleArrays = [
    parsed.tickets,
    parsed.supportTickets,
    parsed.requests,
    parsed.items,
    parsed.data,
    parsed.records,
  ].filter(Array.isArray);

  if (possibleArrays.length === 0) return [];

  return possibleArrays.sort((a, b) => b.length - a.length)[0];
}

async function readJsonArray(key) {
  try {
    const raw = await AsyncStorage.getItem(key);

    if (!raw) return [];

    const parsed = JSON.parse(raw);
    const rows = extractArrayPayload(parsed);

    return Array.isArray(rows) ? rows : [];
  } catch (error) {
    return [];
  }
}

async function writeJsonArray(key, rows) {
  try {
    await AsyncStorage.setItem(
      key,
      JSON.stringify(Array.isArray(rows) ? rows : [])
    );
  } catch (error) {
    // Avoid UI crash.
  }
}

function normalizeTicket(ticket = {}, index = 0) {
  const id = cleanText(
    ticket.id || ticket.ticketId || ticket.requestId,
    `SUP-${Date.now()}-${index}`
  );

  const createdAt =
    ticket.createdAt ||
    ticket.requestedAt ||
    ticket.time ||
    ticket.date ||
    new Date().toISOString();

  return {
    ...ticket,
    id,
    ticketId: ticket.ticketId || id,
    subject: cleanText(ticket.subject || ticket.title, 'Support Request'),
    message: cleanText(ticket.message || ticket.description || ticket.details, ''),
    status: cleanText(ticket.status, 'Open'),
    priority: cleanText(ticket.priority, 'Normal'),
    createdAt,
    updatedAt: ticket.updatedAt || createdAt,
  };
}

function getTicketKey(ticket, index = 0) {
  return cleanText(
    ticket?.id || ticket?.ticketId || ticket?.requestId,
    `SUP-${index}`
  );
}

function mergeUniqueTickets(rows) {
  const map = new Map();

  rows.filter(Boolean).forEach((item, index) => {
    const normalized = normalizeTicket(item, index);
    const key = getTicketKey(normalized, index);

    if (!map.has(key)) {
      map.set(key, normalized);
    } else {
      map.set(key, {
        ...map.get(key),
        ...normalized,
      });
    }
  });

  return Array.from(map.values()).sort((a, b) => {
    const first = new Date(a.createdAt || 0).getTime();
    const second = new Date(b.createdAt || 0).getTime();
    return second - first;
  });
}

function formatDateTime(value) {
  const date = value ? new Date(value) : null;

  if (!date || Number.isNaN(date.getTime())) {
    return 'Just now';
  }

  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

async function openUrl(url, showToast) {
  try {
    const supported = await Linking.canOpenURL(url);

    if (!supported) {
      showToast('Unable to open this option');
      return;
    }

    await Linking.openURL(url);
  } catch (error) {
    showToast('Unable to open this option');
  }
}

export default function MarketingManagerSupportScreen({ navigation }) {
  const app = useApp();
  const toastTimerRef = useRef(null);

  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [toast, setToast] = useState('');
  const [storageTickets, setStorageTickets] = useState([]);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      async function loadTickets() {
        const rows = await readJsonArray(SUPPORT_KEY);

        if (isActive) {
          setStorageTickets(mergeUniqueTickets(rows));
        }
      }

      loadTickets();

      return () => {
        isActive = false;

        if (toastTimerRef.current) {
          clearTimeout(toastTimerRef.current);
          toastTimerRef.current = null;
        }
      };
    }, [])
  );

  const tickets = useMemo(() => {
    const contextTickets = Array.isArray(app?.supportTickets)
      ? app.supportTickets
      : [];

    return mergeUniqueTickets([...contextTickets, ...storageTickets]);
  }, [app?.supportTickets, storageTickets]);

  const openTicketsCount = tickets.filter(
    item => String(item.status || '').toLowerCase() !== 'closed'
  ).length;

  function showToast(text) {
    setToast(text);

    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }

    toastTimerRef.current = setTimeout(() => {
      setToast('');
      toastTimerRef.current = null;
    }, 1600);
  }

  function handleBack() {
    if (navigation?.canGoBack?.()) {
      navigation.goBack();
      return;
    }

    navigation?.navigate?.('MarketingManagerProfile');
  }

  async function submitSupport() {
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    if (!cleanSubject) {
      showToast('Please enter subject');
      return;
    }

    if (!cleanMessage) {
      showToast('Please enter message');
      return;
    }

    const managerProfile =
      app?.profiles?.marketingManager || app?.auth?.user || {};

    const request = normalizeTicket({
      id: `SUP-${Date.now()}`,
      subject: cleanSubject,
      message: cleanMessage,
      status: 'Open',
      priority: 'Normal',
      createdBy: cleanText(managerProfile.name, 'Marketing Manager'),
      employeeId: cleanText(
        managerProfile.employeeId || managerProfile.id || managerProfile.staffId,
        ''
      ),
      role: 'Marketing Manager',
      createdAt: new Date().toISOString(),
    });

    const oldRows = await readJsonArray(SUPPORT_KEY);
    const updatedRows = mergeUniqueTickets([request, ...oldRows]);

    await writeJsonArray(SUPPORT_KEY, updatedRows);
    setStorageTickets(updatedRows);

    if (app?.createSupportTicket) {
      await app.createSupportTicket(request);
    } else if (app?.addSupportTicket) {
      await app.addSupportTicket(request);
    }

    setSubject('');
    setMessage('');
    showToast('Support request submitted');
  }

  return (
    <ManagerShell navigation={navigation} active="More" hideBack>
      <View style={styles.topHeader}>
        <TouchableOpacity
          style={styles.backBtn}
          activeOpacity={0.85}
          onPress={handleBack}
        >
          <Ionicons name="arrow-back" size={22} color={UI.navy} />
        </TouchableOpacity>

        <View style={styles.headerTextWrap}>
          <Text style={styles.headerTitle}>Support</Text>
          <Text style={styles.headerSub}>
            {openTicketsCount} open {openTicketsCount === 1 ? 'ticket' : 'tickets'}
          </Text>
        </View>
      </View>

      <View style={styles.heroCard}>
        <View style={styles.heroIcon}>
          <Ionicons name="headset-outline" size={30} color={UI.teal} />
        </View>

        <View style={styles.heroTextWrap}>
          <Text style={styles.heroTitle}>How can we help?</Text>
          <Text style={styles.heroText}>
            Raise a support request and track your previous tickets here.
          </Text>
        </View>
      </View>

      <View style={styles.quickHelpRow}>
        <QuickHelp
          icon="call-outline"
          title="Call HR"
          subtitle="Quick support"
          onPress={() => openUrl(`tel:${SUPPORT_PHONE}`, showToast)}
        />

        <QuickHelp
          icon="mail-outline"
          title="Email"
          subtitle="Send query"
          onPress={() =>
            openUrl(
              `mailto:${SUPPORT_EMAIL}?subject=Marketing Manager Support`,
              showToast
            )
          }
          isLast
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
          autoCapitalize="sentences"
          autoCorrect={false}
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
          autoCapitalize="sentences"
        />

        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.submitBtn}
          onPress={submitSupport}
        >
          <Ionicons name="send-outline" size={19} color={UI.white} />
          <Text style={styles.submitText}>Submit Request</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Recent Support Tickets</Text>

      {tickets.length === 0 ? (
        <View style={styles.emptyCard}>
          <View style={styles.emptyIcon}>
            <Ionicons name="file-tray-outline" size={28} color={UI.muted} />
          </View>

          <Text style={styles.emptyTitle}>No support tickets yet</Text>
          <Text style={styles.emptyText}>
            Submitted requests will appear here with status and created date.
          </Text>
        </View>
      ) : (
        <View style={styles.ticketList}>
          {tickets.slice(0, 6).map((item, index) => (
            <TicketRow key={`${item.id}-${index}`} item={item} />
          ))}
        </View>
      )}

      {toast ? (
        <View style={styles.toast}>
          <Text style={styles.toastText}>{toast}</Text>
        </View>
      ) : null}
    </ManagerShell>
  );
}

function QuickHelp({ icon, title, subtitle, onPress, isLast }) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      style={[styles.quickHelpCard, isLast && styles.quickHelpCardLast]}
      onPress={onPress}
    >
      <View style={styles.quickHelpIcon}>
        <Ionicons name={icon} size={22} color={UI.teal} />
      </View>

      <Text style={styles.quickHelpTitle}>{title}</Text>
      <Text style={styles.quickHelpSub}>{subtitle}</Text>
    </TouchableOpacity>
  );
}

function TicketRow({ item }) {
  const isOpen = String(item.status || '').toLowerCase() !== 'closed';

  return (
    <View style={styles.ticketRow}>
      <View
        style={[
          styles.ticketIcon,
          { backgroundColor: isOpen ? '#EAF9F8' : '#F2F5F9' },
        ]}
      >
        <Ionicons
          name={isOpen ? 'time-outline' : 'checkmark-circle-outline'}
          size={18}
          color={isOpen ? UI.teal : UI.muted}
        />
      </View>

      <View style={styles.ticketTextWrap}>
        <Text style={styles.ticketSubject} numberOfLines={1}>
          {item.subject}
        </Text>

        <Text style={styles.ticketMessage} numberOfLines={2}>
          {item.message || 'No message details available.'}
        </Text>

        <Text style={styles.ticketDate}>{formatDateTime(item.createdAt)}</Text>
      </View>

      <View
        style={[
          styles.statusPill,
          { backgroundColor: isOpen ? '#EAF9F8' : '#F2F5F9' },
        ]}
      >
        <Text
          style={[
            styles.statusText,
            { color: isOpen ? UI.teal : UI.muted },
          ]}
        >
          {item.status}
        </Text>
      </View>
    </View>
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
    backgroundColor: UI.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: UI.line,
  },

  headerTextWrap: {
    flex: 1,
  },

  headerTitle: {
    color: UI.navy,
    fontSize: 22,
    fontWeight: '900',
  },

  headerSub: {
    color: UI.muted,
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
    backgroundColor: UI.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },

  heroTextWrap: {
    flex: 1,
  },

  heroTitle: {
    color: UI.navy,
    fontSize: 18,
    fontWeight: '900',
  },

  heroText: {
    color: UI.muted,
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
    backgroundColor: UI.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: UI.line,
    padding: 15,
    alignItems: 'center',
    marginRight: 10,
  },

  quickHelpCardLast: {
    marginRight: 0,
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
    color: UI.navy,
    fontSize: 14,
    fontWeight: '900',
  },

  quickHelpSub: {
    color: UI.muted,
    fontSize: 11.5,
    fontWeight: '700',
    marginTop: 2,
  },

  formCard: {
    backgroundColor: UI.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: UI.line,
    padding: 16,
    marginBottom: 18,
  },

  formTitle: {
    color: UI.navy,
    fontSize: 17,
    fontWeight: '900',
    marginBottom: 14,
  },

  label: {
    color: UI.navy,
    fontSize: 13,
    fontWeight: '900',
    marginBottom: 7,
  },

  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: UI.line,
    borderRadius: 14,
    paddingHorizontal: 12,
    color: UI.navy,
    fontWeight: '700',
    marginBottom: 14,
    backgroundColor: '#FBFDFF',
  },

  messageInput: {
    minHeight: 110,
    borderWidth: 1,
    borderColor: UI.line,
    borderRadius: 14,
    padding: 12,
    color: UI.navy,
    fontWeight: '700',
    lineHeight: 20,
    marginBottom: 16,
    backgroundColor: '#FBFDFF',
  },

  submitBtn: {
    minHeight: 50,
    borderRadius: 16,
    backgroundColor: UI.teal,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },

  submitText: {
    color: UI.white,
    fontSize: 15,
    fontWeight: '900',
    marginLeft: 8,
  },

  sectionTitle: {
    color: UI.navy,
    fontSize: 16,
    fontWeight: '900',
    marginBottom: 12,
  },

  ticketList: {
    backgroundColor: UI.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: UI.line,
    paddingHorizontal: 14,
    marginBottom: 18,
  },

  ticketRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: UI.line,
  },

  ticketIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },

  ticketTextWrap: {
    flex: 1,
    paddingRight: 8,
  },

  ticketSubject: {
    color: UI.navy,
    fontSize: 13.5,
    fontWeight: '900',
  },

  ticketMessage: {
    color: UI.muted,
    fontSize: 11.8,
    fontWeight: '700',
    marginTop: 4,
    lineHeight: 17,
  },

  ticketDate: {
    color: '#9AA6B8',
    fontSize: 10.5,
    fontWeight: '700',
    marginTop: 6,
  },

  statusPill: {
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },

  statusText: {
    fontSize: 10.5,
    fontWeight: '900',
  },

  emptyCard: {
    backgroundColor: UI.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: UI.line,
    padding: 22,
    alignItems: 'center',
    marginBottom: 18,
  },

  emptyIcon: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#F2F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  emptyTitle: {
    color: UI.navy,
    fontSize: 16,
    fontWeight: '900',
  },

  emptyText: {
    color: UI.muted,
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 5,
    lineHeight: 18,
  },

  toast: {
    position: 'absolute',
    left: 18,
    right: 18,
    bottom: 20,
    backgroundColor: UI.navy,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    zIndex: 50,
    elevation: 20,
  },

  toastText: {
    color: UI.white,
    fontWeight: '900',
  },
});