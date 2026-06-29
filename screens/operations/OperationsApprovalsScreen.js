import React, { useMemo, useState } from 'react';
import {
  Alert,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../../context/AppContext';
import { OperationsShell, PageTitle, SectionTitle, COLORS, SHADOW } from './OperationsShared';

function clean(value, fallback = '') {
  const text = String(value ?? '').trim();
  return text || fallback;
}

function issueKey(issue = {}) {
  return clean(issue.issueId || issue.id || issue.ticketId || issue.createdAt, `ISSUE-${Date.now()}`);
}

function normalizeIssue(issue = {}) {
  return {
    ...issue,
    id: clean(issue.id || issue.issueId || issue.ticketId, issueKey(issue)),
    issueId: clean(issue.issueId || issue.id || issue.ticketId, issueKey(issue)),
    senderId: clean(issue.senderId || issue.employeeId || issue.executiveId || issue.customerId || issue.reportedById, ''),
    senderName: clean(issue.senderName || issue.employeeName || issue.executiveName || issue.customerName || issue.name, 'Unknown User'),
    senderRole: clean(issue.senderRole || issue.role || issue.employeeRole || issue.reportedByRole, 'User'),
    department: clean(issue.department || issue.category || issue.type, 'General'),
    title: clean(issue.title || issue.subject || issue.issueTitle, 'Reported Issue'),
    message: clean(issue.message || issue.description || issue.details, 'No message added'),
    priority: clean(issue.priority, 'Normal'),
    status: clean(issue.status || issue.adminStatus, 'Open'),
    reply: clean(issue.reply || issue.response || issue.managerNote, ''),
    createdAt: issue.createdAt || issue.requestedAt || issue.submittedAt || new Date().toISOString(),
  };
}

function isOpen(status = '') {
  const text = String(status).toLowerCase();
  return !text.includes('closed') && !text.includes('resolved') && !text.includes('deleted');
}

function formatDate(value) {
  try {
    return new Date(value).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return clean(value, '-');
  }
}

export default function OperationsApprovalsScreen({ navigation }) {
  const app = useApp();
  const [selectedIssueId, setSelectedIssueId] = useState('');
  const [replyText, setReplyText] = useState('');
  const [toast, setToast] = useState('');

  const showToast = text => {
    setToast(text);
    setTimeout(() => setToast(''), 1600);
  };

  const issues = useMemo(() => {
    const rows = [...(app.issueRequests || []), ...(app.issues || []), ...(app.supportTickets || [])]
      .map(normalizeIssue);

    const map = new Map();
    rows.forEach(item => map.set(issueKey(item), item));

    return Array.from(map.values()).sort(
      (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );
  }, [app.issueRequests, app.issues, app.supportTickets]);

  const selectedIssue = issues.find(item => issueKey(item) === selectedIssueId) || null;

  const stats = [
    { label: 'All Issues', value: issues.length, icon: 'file-tray-full-outline', color: COLORS.blue, bg: COLORS.blueSoft },
    { label: 'Open', value: issues.filter(item => isOpen(item.status)).length, icon: 'alert-circle-outline', color: COLORS.red, bg: COLORS.redSoft },
    { label: 'High Priority', value: issues.filter(item => String(item.priority).toLowerCase().includes('high')).length, icon: 'flame-outline', color: COLORS.orange, bg: COLORS.orangeSoft },
    { label: 'Closed', value: issues.filter(item => !isOpen(item.status)).length, icon: 'checkmark-circle-outline', color: COLORS.green, bg: COLORS.greenSoft },
  ];

  const openIssue = issue => {
    setSelectedIssueId(issueKey(issue));
    setReplyText(issue.reply || '');
  };

  const updateIssue = async status => {
    if (!selectedIssue) return;
    if (replyText.trim()) {
      await app.replyIssue?.(selectedIssue.issueId, replyText.trim(), status);
    } else {
      await app.updateIssueStatus?.(selectedIssue.issueId, status, replyText.trim());
    }
    showToast(`Issue marked ${status}`);
  };

  const deleteIssue = () => {
    if (!selectedIssue) return;

    const runDelete = async () => {
      await app.deleteIssue?.(selectedIssue.issueId);
      setSelectedIssueId('');
      setReplyText('');
      showToast('Issue deleted');
    };

    if (typeof Alert?.alert === 'function') {
      Alert.alert('Delete Issue', 'Are you sure you want to delete this issue?', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: runDelete },
      ]);
    } else {
      runDelete();
    }
  };

  return (
    <OperationsShell navigation={navigation} active="Approvals">
      <PageTitle title="Operations Issues" subtitle="Complaints and messages from customers, executives, managers, HR, Finance and departments." />

      <View style={styles.statsRow}>
        {stats.map(stat => (
          <View key={stat.label} style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: stat.bg }]}>
              <Ionicons name={stat.icon} size={19} color={stat.color} />
            </View>
            <Text style={styles.statLabel} numberOfLines={1}>{stat.label}</Text>
            <Text style={styles.statValue}>{stat.value}</Text>
          </View>
        ))}
      </View>

      {selectedIssue ? (
        <View style={styles.detailsCard}>
          <View style={styles.detailsHeader}>
            <View style={{ flex: 1 }}>
              <Text style={styles.issueTitle}>{selectedIssue.title}</Text>
              <Text style={styles.issueMeta}>{selectedIssue.senderName} • {selectedIssue.senderRole}</Text>
            </View>
            <TouchableOpacity activeOpacity={0.8} onPress={() => setSelectedIssueId('')} style={styles.closeBtn}>
              <Ionicons name="close" size={18} color={COLORS.navy} />
            </TouchableOpacity>
          </View>

          <InfoLine label="Issue ID" value={selectedIssue.issueId} />
          <InfoLine label="Department" value={selectedIssue.department} />
          <InfoLine label="Priority" value={selectedIssue.priority} />
          <InfoLine label="Status" value={selectedIssue.status} />
          <InfoLine label="Created" value={formatDate(selectedIssue.createdAt)} />

          <Text style={styles.messageBox}>{selectedIssue.message}</Text>

          <Text style={styles.replyLabel}>Operations Reply</Text>
          <TextInput
            value={replyText}
            onChangeText={setReplyText}
            placeholder="Type reply / resolution note"
            placeholderTextColor={COLORS.muted}
            multiline
            style={styles.replyInput}
          />

          <View style={styles.actionRow}>
            <ActionButton label="Reply" icon="chatbox-ellipses-outline" color={COLORS.blue} onPress={() => updateIssue('Replied')} />
            <ActionButton label="Resolved" icon="checkmark-circle-outline" color={COLORS.green} onPress={() => updateIssue('Resolved')} />
            <ActionButton label="Delete" icon="trash-outline" color={COLORS.red} onPress={deleteIssue} />
          </View>
        </View>
      ) : null}

      <SectionTitle title="All Issues / Complaints" />
      <View style={styles.listCard}>
        {issues.length === 0 ? (
          <View style={styles.emptyBox}>
            <Ionicons name="file-tray-outline" size={28} color={COLORS.muted} />
            <Text style={styles.emptyTitle}>No issues received</Text>
            <Text style={styles.emptyText}>Customer and role messages will appear here after submission.</Text>
          </View>
        ) : (
          issues.map((issue, index) => (
            <TouchableOpacity
              key={`${issue.issueId}-${index}`}
              activeOpacity={0.8}
              style={[styles.issueRow, index !== issues.length - 1 && styles.divider]}
              onPress={() => openIssue(issue)}
            >
              <View style={[styles.issueIcon, { backgroundColor: isOpen(issue.status) ? COLORS.orangeSoft : COLORS.greenSoft }]}>
                <Ionicons name={isOpen(issue.status) ? 'alert-circle-outline' : 'checkmark-circle-outline'} size={18} color={isOpen(issue.status) ? COLORS.orange : COLORS.green} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.issueTitle} numberOfLines={1}>{issue.title}</Text>
                <Text style={styles.issueMeta} numberOfLines={1}>{issue.senderName} • {issue.senderRole} • {issue.department}</Text>
                <Text style={styles.issueMessage} numberOfLines={2}>{issue.message}</Text>
              </View>
              <View style={styles.rightBox}>
                <View style={[styles.statusPill, { backgroundColor: isOpen(issue.status) ? COLORS.orangeSoft : COLORS.greenSoft }]}>
                  <Text style={[styles.statusText, { color: isOpen(issue.status) ? COLORS.orange : COLORS.green }]}>{issue.status}</Text>
                </View>
                <Text style={styles.dateText}>{formatDate(issue.createdAt)}</Text>
              </View>
            </TouchableOpacity>
          ))
        )}
      </View>

      {toast ? <View style={styles.toast}><Text style={styles.toastText}>{toast}</Text></View> : null}
    </OperationsShell>
  );
}

function InfoLine({ label, value }) {
  return (
    <View style={styles.infoLine}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value || '-'}</Text>
    </View>
  );
}

function ActionButton({ label, icon, color, onPress }) {
  return (
    <TouchableOpacity activeOpacity={0.86} style={[styles.actionBtn, { backgroundColor: color }]} onPress={onPress}>
      <Ionicons name={icon} size={16} color={COLORS.white} />
      <Text style={styles.actionText}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  statsRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 14 },
  statCard: { width: '23.5%', backgroundColor: COLORS.white, borderRadius: 14, borderWidth: 1, borderColor: COLORS.line, padding: 10, alignItems: 'center', ...SHADOW },
  statIcon: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  statLabel: { color: COLORS.text, fontSize: 9.5, fontWeight: '700', textAlign: 'center' },
  statValue: { color: COLORS.navy, fontSize: 17, fontWeight: '900', marginTop: 3 },
  listCard: { backgroundColor: COLORS.white, borderRadius: 14, borderWidth: 1, borderColor: COLORS.line, paddingHorizontal: 12, ...SHADOW },
  issueRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 13 },
  divider: { borderBottomWidth: 1, borderBottomColor: '#F0F3F8' },
  issueIcon: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  issueTitle: { color: COLORS.navy, fontSize: 13.5, fontWeight: '900' },
  issueMeta: { color: COLORS.text, fontSize: 11, fontWeight: '700', marginTop: 3 },
  issueMessage: { color: COLORS.muted, fontSize: 11, fontWeight: '600', marginTop: 4, lineHeight: 15 },
  rightBox: { alignItems: 'flex-end', marginLeft: 8, maxWidth: 100 },
  statusPill: { borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  statusText: { fontSize: 9.5, fontWeight: '900' },
  dateText: { color: COLORS.muted, fontSize: 9, fontWeight: '700', marginTop: 5 },
  detailsCard: { backgroundColor: COLORS.white, borderRadius: 16, borderWidth: 1, borderColor: COLORS.line, padding: 14, marginBottom: 16, ...SHADOW },
  detailsHeader: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10 },
  closeBtn: { width: 30, height: 30, borderRadius: 15, backgroundColor: COLORS.blueSoft, alignItems: 'center', justifyContent: 'center' },
  infoLine: { flexDirection: 'row', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: '#F0F3F8', paddingVertical: 8 },
  infoLabel: { color: COLORS.text, fontSize: 11.5, fontWeight: '700' },
  infoValue: { color: COLORS.navy, fontSize: 11.5, fontWeight: '900', maxWidth: '58%', textAlign: 'right' },
  messageBox: { marginTop: 12, backgroundColor: COLORS.blueSoft, borderRadius: 12, padding: 12, color: COLORS.navy, fontSize: 12.5, fontWeight: '700', lineHeight: 18 },
  replyLabel: { color: COLORS.navy, fontSize: 12.5, fontWeight: '900', marginTop: 14, marginBottom: 7 },
  replyInput: { minHeight: 82, borderRadius: 12, borderWidth: 1, borderColor: COLORS.line, padding: 10, color: COLORS.navy, textAlignVertical: 'top', fontSize: 12.5, fontWeight: '700' },
  actionRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 12 },
  actionBtn: { borderRadius: 11, paddingHorizontal: 12, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', marginRight: 8, marginBottom: 8 },
  actionText: { color: COLORS.white, fontSize: 11.5, fontWeight: '900', marginLeft: 5 },
  emptyBox: { alignItems: 'center', paddingVertical: 26 },
  emptyTitle: { color: COLORS.navy, fontSize: 14, fontWeight: '900', marginTop: 8 },
  emptyText: { color: COLORS.muted, fontSize: 11.5, fontWeight: '700', marginTop: 4, textAlign: 'center' },
  toast: { position: 'absolute', left: 18, right: 18, bottom: 20, backgroundColor: COLORS.navy, borderRadius: 12, paddingVertical: 12, paddingHorizontal: 14, alignItems: 'center', justifyContent: 'center', zIndex: 50 },
  toastText: { color: COLORS.white, fontSize: 13, fontWeight: '800' },
});
