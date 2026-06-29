import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
  Platform,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import HRBottomNavigation from '../../navigation/HRBottomNavigation';

const LOGO = require('../../assets/images/homelogo.png');

const COLORS = {
  navy: '#082B5F',
  teal: '#008B8B',
  tealDark: '#007878',
  tealSoft: '#E7F8F7',
  green: '#2F8A19',
  greenSoft: '#EAF8E4',
  orange: '#F57C00',
  orangeSoft: '#FFF0DF',
  red: '#D92D20',
  redSoft: '#FFE7E5',
  blue: '#0C65A8',
  blueSoft: '#E9F4FF',
  text: '#24314D',
  muted: '#667085',
  line: '#E2E8F0',
  white: '#FFFFFF',
  bg: '#FBFEFF',
};

const CARD_SHADOW = {
  shadowColor: '#0B1F3D',
  shadowOpacity: 0.06,
  shadowRadius: 10,
  shadowOffset: { width: 0, height: 5 },
  elevation: 3,
};

const DEFAULT_LEAVE = {
  id: 'LV-001',
  name: 'Priya Sharma',
  empId: 'EMP-002',
  role: 'HR Executive',
  department: 'HR',
  leaveType: 'Casual Leave',
  fromDate: '22 Jun 2024',
  toDate: '24 Jun 2024',
  days: '3',
  reason: 'Family function',
  attachment: 'function_invite.pdf',
  status: 'Pending',
  initials: 'PS',
};

export default function HRLeaveDetailsScreen({ navigation, route }) {
  const { width, height } = useWindowDimensions();
  const isSmallMobile = width <= 390;

  const passedLeave = route?.params?.leave || DEFAULT_LEAVE;
  const [leaveStatus, setLeaveStatus] = useState(passedLeave.status || 'Pending');

  const leave = useMemo(() => {
    return {
      ...DEFAULT_LEAVE,
      ...passedLeave,
      attachment: passedLeave?.attachment || DEFAULT_LEAVE.attachment,
    };
  }, [passedLeave]);

  const isPending = leaveStatus === 'Pending';

  const handleBack = () => {
    if (navigation?.canGoBack?.()) {
      navigation.goBack();
    } else {
      navigation?.navigate?.('HRLeaveRequests');
    }
  };

  const handleApprove = () => {
    setLeaveStatus('Approved');
  };

  const handleReject = () => {
    setLeaveStatus('Rejected');
  };

  return (
    <SafeAreaView
      style={[
        styles.safe,
        Platform.OS === 'web' ? { width, height, overflow: 'hidden' } : null,
      ]}
    >
      <View style={styles.page}>
        <View style={styles.bgBlobOne} />

        <ScrollView
          style={styles.scroll}
          showsVerticalScrollIndicator={false}
          bounces={false}
          overScrollMode="never"
          contentContainerStyle={[
            styles.scrollContent,
            isSmallMobile && styles.scrollContentMobile,
          ]}
        >
          <View style={styles.header}>
            <TouchableOpacity
              activeOpacity={0.85}
              style={styles.backButton}
              onPress={handleBack}
            >
              <Ionicons name="arrow-back" size={20} color={COLORS.navy} />
            </TouchableOpacity>

            <Image source={LOGO} style={styles.logoImage} resizeMode="contain" />

            <TouchableOpacity activeOpacity={0.85} style={styles.menuButton}>
              <Ionicons name="menu" size={22} color={COLORS.navy} />
            </TouchableOpacity>
          </View>

          <Text style={styles.title}>Leave Details</Text>

          <View style={styles.employeeHeader}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{leave.initials}</Text>
            </View>

            <View style={styles.employeeInfo}>
              <Text style={styles.employeeName}>{leave.name}</Text>
              <Text style={styles.employeeSub}>
                {leave.empId} | {leave.role}
              </Text>
            </View>

            <StatusBadge status={leaveStatus} />
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.sectionTitle}>Leave Information</Text>

            <InfoRow label="Leave Type" value={leave.leaveType} />
            <InfoRow label="From Date" value={leave.fromDate} />
            <InfoRow label="To Date" value={leave.toDate} />
            <InfoRow label="Total Days" value={`${leave.days} Days`} />
            <InfoRow label="Reason" value={leave.reason} />

            <View style={styles.attachmentRow}>
              <View>
                <Text style={styles.infoLabel}>Attachment</Text>
                <Text style={styles.infoValue}>{leave.attachment}</Text>
              </View>

              <TouchableOpacity activeOpacity={0.85} style={styles.downloadButton}>
                <Ionicons name="download-outline" size={20} color={COLORS.navy} />
              </TouchableOpacity>
            </View>
          </View>

          <Text style={styles.balanceTitle}>Leave Balance</Text>

          <View style={styles.balanceGrid}>
            <BalanceCard
              title="Casual Leave"
              value="06"
              subtitle="Days Left"
              color={COLORS.blue}
              bg={COLORS.blueSoft}
            />

            <BalanceCard
              title="Sick Leave"
              value="04"
              subtitle="Days Left"
              color={COLORS.teal}
              bg={COLORS.tealSoft}
            />

            <BalanceCard
              title="Paid Leave"
              value="10"
              subtitle="Days Left"
              color={COLORS.orange}
              bg={COLORS.orangeSoft}
            />
          </View>

          <View style={styles.actionRow}>
            <TouchableOpacity
              activeOpacity={0.85}
              style={[styles.approveBtn, !isPending && styles.disabledBtn]}
              onPress={handleApprove}
              disabled={!isPending}
            >
              <Text style={styles.actionText}>Approve</Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.85}
              style={[styles.rejectBtn, !isPending && styles.disabledBtn]}
              onPress={handleReject}
              disabled={!isPending}
            >
              <Text style={styles.actionText}>Reject</Text>
            </TouchableOpacity>
          </View>

          <View style={{ height: 105 }} />
        </ScrollView>

        <HRBottomNavigation navigation={navigation} active="Leave" />
      </View>
    </SafeAreaView>
  );
}

function InfoRow({ label, value }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

function BalanceCard({ title, value, subtitle, color, bg }) {
  return (
    <View style={styles.balanceCard}>
      <View style={[styles.balanceIcon, { backgroundColor: bg }]}>
        <Ionicons name="calendar-outline" size={17} color={color} />
      </View>

      <Text style={styles.balanceCardTitle}>{title}</Text>
      <Text style={[styles.balanceValue, { color }]}>{value}</Text>
      <Text style={styles.balanceSub}>{subtitle}</Text>
    </View>
  );
}

function StatusBadge({ status }) {
  const meta = getStatusMeta(status);

  return (
    <View style={[styles.statusPill, { backgroundColor: meta.bg }]}>
      <Text style={[styles.statusText, { color: meta.color }]}>{status}</Text>
    </View>
  );
}

function getStatusMeta(status) {
  if (status === 'Approved') {
    return { color: COLORS.green, bg: COLORS.greenSoft };
  }

  if (status === 'Rejected') {
    return { color: COLORS.red, bg: COLORS.redSoft };
  }

  return { color: COLORS.orange, bg: COLORS.orangeSoft };
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },

  page: {
    flex: 1,
    backgroundColor: COLORS.bg,
    overflow: 'hidden',
  },

  scroll: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 14,
    paddingTop: Platform.OS === 'android' ? 14 : 8,
  },

  scrollContentMobile: {
    paddingHorizontal: 12,
  },

  bgBlobOne: {
    position: 'absolute',
    top: -42,
    right: -54,
    width: 178,
    height: 155,
    borderBottomLeftRadius: 135,
    backgroundColor: '#DDF5F6',
    opacity: 0.7,
  },

  header: {
    marginTop: 4,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },

  backButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 5,
  },

  logoImage: {
    width: 154,
    height: 40,
    flex: 1,
    alignSelf: 'center',
  },

  menuButton: {
    width: 42,
    height: 42,
    borderRadius: 16,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.line,
    ...CARD_SHADOW,
  },

  title: {
    color: COLORS.navy,
    fontSize: 20,
    fontWeight: '900',
    marginBottom: 16,
  },

  employeeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },

  avatar: {
    width: 46,
    height: 46,
    borderRadius: 16,
    backgroundColor: COLORS.tealSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },

  avatarText: {
    color: COLORS.tealDark,
    fontSize: 14,
    fontWeight: '900',
  },

  employeeInfo: {
    flex: 1,
  },

  employeeName: {
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: '900',
  },

  employeeSub: {
    marginTop: 4,
    color: COLORS.text,
    fontSize: 10.8,
    fontWeight: '700',
  },

  statusPill: {
    minHeight: 25,
    borderRadius: 13,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  statusText: {
    fontSize: 10,
    fontWeight: '900',
  },

  infoCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 4,
    ...CARD_SHADOW,
  },

  sectionTitle: {
    color: COLORS.navy,
    fontSize: 13,
    fontWeight: '900',
    marginBottom: 8,
  },

  infoRow: {
    minHeight: 36,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#EDF3F7',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  infoLabel: {
    color: COLORS.muted,
    fontSize: 10.7,
    fontWeight: '800',
  },

  infoValue: {
    flex: 1,
    marginLeft: 12,
    color: COLORS.navy,
    fontSize: 11.2,
    fontWeight: '900',
    textAlign: 'right',
  },

  attachmentRow: {
    minHeight: 46,
    paddingVertical: 9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  downloadButton: {
    width: 35,
    height: 35,
    borderRadius: 12,
    backgroundColor: COLORS.bg,
    borderWidth: 1,
    borderColor: COLORS.line,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },

  balanceTitle: {
    marginTop: 18,
    marginBottom: 10,
    color: COLORS.navy,
    fontSize: 13,
    fontWeight: '900',
  },

  balanceGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  balanceCard: {
    width: '31.7%',
    minHeight: 104,
    backgroundColor: COLORS.white,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 10,
    alignItems: 'center',
    ...CARD_SHADOW,
  },

  balanceIcon: {
    width: 29,
    height: 29,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 7,
  },

  balanceCardTitle: {
    color: COLORS.muted,
    fontSize: 9.4,
    lineHeight: 12,
    fontWeight: '900',
    textAlign: 'center',
  },

  balanceValue: {
    marginTop: 5,
    fontSize: 21,
    fontWeight: '900',
  },

  balanceSub: {
    marginTop: 1,
    color: COLORS.text,
    fontSize: 9.5,
    fontWeight: '800',
    textAlign: 'center',
  },

  actionRow: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  approveBtn: {
    width: '48.5%',
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },

  rejectBtn: {
    width: '48.5%',
    height: 44,
    borderRadius: 12,
    backgroundColor: '#E91E3A',
    alignItems: 'center',
    justifyContent: 'center',
  },

  disabledBtn: {
    opacity: 0.5,
  },

  actionText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '900',
  },
});