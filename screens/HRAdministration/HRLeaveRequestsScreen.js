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
  tealSoft: '#E7F8F7',
  green: '#2F8A19',
  greenSoft: '#EAF8E4',
  orange: '#F57C00',
  orangeSoft: '#FFF0DF',
  red: '#D92D20',
  redSoft: '#FFE7E5',
  blue: '#0C65A8',
  blueSoft: '#E9F4FF',
  purple: '#7A4CC2',
  purpleSoft: '#F1EAFE',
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

const INITIAL_LEAVES = [
  {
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
    attachment: 'invitation.pdf',
    status: 'Pending',
    initials: 'PS',
  },
  {
    id: 'LV-002',
    name: 'Ravi Kumar',
    empId: 'EMP-001',
    role: 'Sales Executive',
    department: 'Sales',
    leaveType: 'Sick Leave',
    fromDate: '21 Jun 2024',
    toDate: '21 Jun 2024',
    days: '1',
    reason: 'Fever and health checkup',
    attachment: 'medical_slip.pdf',
    status: 'Approved',
    initials: 'RK',
  },
  {
    id: 'LV-003',
    name: 'Amit Verma',
    empId: 'EMP-003',
    role: 'CRM Executive',
    department: 'CRM',
    leaveType: 'Paid Leave',
    fromDate: '25 Jun 2024',
    toDate: '26 Jun 2024',
    days: '2',
    reason: 'Personal work',
    attachment: '',
    status: 'Pending',
    initials: 'AV',
  },
  {
    id: 'LV-004',
    name: 'Sunita Reddy',
    empId: 'EMP-004',
    role: 'Marketing Executive',
    department: 'Marketing',
    leaveType: 'Casual Leave',
    fromDate: '18 Jun 2024',
    toDate: '18 Jun 2024',
    days: '1',
    reason: 'Emergency work',
    attachment: '',
    status: 'Rejected',
    initials: 'SR',
  },
];

const FILTERS = ['All', 'Pending', 'Approved', 'Rejected'];

export default function HRLeaveRequestsScreen({ navigation }) {
  const { width, height } = useWindowDimensions();
  const isSmallMobile = width <= 390;

  const [activeFilter, setActiveFilter] = useState('All');
  const [leaves, setLeaves] = useState(INITIAL_LEAVES);

  const filteredLeaves = useMemo(() => {
    if (activeFilter === 'All') return leaves;
    return leaves.filter(item => item.status === activeFilter);
  }, [activeFilter, leaves]);

  const getCount = status => {
    if (status === 'All') return leaves.length;
    return leaves.filter(item => item.status === status).length;
  };

  const updateStatus = (id, status) => {
    setLeaves(prev =>
      prev.map(item => (item.id === id ? { ...item, status } : item)),
    );
  };

  const openDetails = item => {
    navigation?.navigate?.('HRLeaveDetails', { leave: item });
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
            <Image source={LOGO} style={styles.logoImage} resizeMode="contain" />

            <TouchableOpacity activeOpacity={0.85} style={styles.menuButton}>
              <Ionicons name="filter-outline" size={21} color={COLORS.navy} />
            </TouchableOpacity>
          </View>

          <Text style={styles.title}>Leave Requests</Text>
          <Text style={styles.subtitle}>
            Review employee leave applications and update approval status.
          </Text>

          <View style={styles.summaryGrid}>
            <SummaryCard
              title="Pending"
              value={getCount('Pending')}
              color={COLORS.orange}
              bg={COLORS.orangeSoft}
              icon="hourglass-outline"
            />
            <SummaryCard
              title="Approved"
              value={getCount('Approved')}
              color={COLORS.green}
              bg={COLORS.greenSoft}
              icon="checkmark-circle-outline"
            />
            <SummaryCard
              title="Rejected"
              value={getCount('Rejected')}
              color={COLORS.red}
              bg={COLORS.redSoft}
              icon="close-circle-outline"
            />
            <SummaryCard
              title="On Leave"
              value="04"
              color={COLORS.blue}
              bg={COLORS.blueSoft}
              icon="calendar-outline"
            />
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterContent}
          >
            {FILTERS.map(filter => {
              const active = activeFilter === filter;

              return (
                <TouchableOpacity
                  key={filter}
                  activeOpacity={0.85}
                  style={[styles.filterPill, active && styles.filterPillActive]}
                  onPress={() => setActiveFilter(filter)}
                >
                  <Text style={[styles.filterText, active && styles.filterTextActive]}>
                    {filter} ({getCount(filter)})
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <View style={styles.leaveList}>
            {filteredLeaves.map(item => (
              <LeaveCard
                key={item.id}
                item={item}
                onView={() => openDetails(item)}
                onApprove={() => updateStatus(item.id, 'Approved')}
                onReject={() => updateStatus(item.id, 'Rejected')}
              />
            ))}
          </View>

          {!filteredLeaves.length ? (
            <View style={styles.emptyCard}>
              <Ionicons name="calendar-outline" size={34} color={COLORS.teal} />
              <Text style={styles.emptyTitle}>No leave requests</Text>
              <Text style={styles.emptyText}>
                There are no leave requests in this status.
              </Text>
            </View>
          ) : null}

          <View style={styles.restrictedCard}>
            <Ionicons name="lock-closed-outline" size={18} color={COLORS.red} />
            <Text style={styles.restrictedText}>
              HR can manage employee leave records only. Customer leads, sales
              pipelines and company financial reports are hidden.
            </Text>
          </View>

          <View style={{ height: 100 }} />
        </ScrollView>

        <HRBottomNavigation navigation={navigation} active="Leave" />
      </View>
    </SafeAreaView>
  );
}

function SummaryCard({ title, value, color, bg, icon }) {
  return (
    <View style={styles.summaryCard}>
      <View style={[styles.summaryIconBox, { backgroundColor: bg }]}>
        <Ionicons name={icon} size={18} color={color} />
      </View>

      <Text style={styles.summaryTitle}>{title}</Text>
      <Text style={[styles.summaryValue, { color }]}>{value}</Text>
    </View>
  );
}

function LeaveCard({ item, onView, onApprove, onReject }) {
  const meta = getStatusMeta(item.status);
  const isPending = item.status === 'Pending';

  return (
    <View style={styles.leaveCard}>
      <View style={styles.leaveTop}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{item.initials}</Text>
        </View>

        <View style={styles.leaveInfo}>
          <Text style={styles.employeeName}>{item.name}</Text>
          <Text style={styles.employeeSub}>
            {item.empId} | {item.role}
          </Text>
        </View>

        <View style={[styles.statusPill, { backgroundColor: meta.bg }]}>
          <Text style={[styles.statusText, { color: meta.color }]}>
            {item.status}
          </Text>
        </View>
      </View>

      <View style={styles.leaveDetails}>
        <View style={styles.detailCol}>
          <Text style={styles.detailLabel}>Leave Type</Text>
          <Text style={styles.detailValue}>{item.leaveType}</Text>
        </View>

        <View style={styles.detailCol}>
          <Text style={styles.detailLabel}>Days</Text>
          <Text style={styles.detailValue}>{item.days}</Text>
        </View>
      </View>

      <View style={styles.dateBox}>
        <Ionicons name="calendar-outline" size={15} color={COLORS.teal} />
        <Text style={styles.dateText}>
          {item.fromDate} - {item.toDate}
        </Text>
      </View>

      <Text style={styles.reasonText}>Reason: {item.reason}</Text>

      <View style={styles.actionRow}>
        <TouchableOpacity activeOpacity={0.85} style={styles.viewBtn} onPress={onView}>
          <Text style={styles.viewBtnText}>View</Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.85}
          style={[styles.approveBtn, !isPending && styles.disabledBtn]}
          onPress={onApprove}
          disabled={!isPending}
        >
          <Text style={styles.actionText}>Approve</Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.85}
          style={[styles.rejectBtn, !isPending && styles.disabledBtn]}
          onPress={onReject}
          disabled={!isPending}
        >
          <Text style={styles.actionText}>Reject</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function getStatusMeta(status) {
  if (status === 'Approved') return { color: COLORS.green, bg: COLORS.greenSoft };
  if (status === 'Rejected') return { color: COLORS.red, bg: COLORS.redSoft };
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
    justifyContent: 'space-between',
  },

  logoImage: {
    width: 166,
    height: 42,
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
  },

  subtitle: {
    marginTop: 5,
    color: COLORS.text,
    fontSize: 12.4,
    lineHeight: 18,
    fontWeight: '700',
  },

  summaryGrid: {
    marginTop: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  summaryCard: {
    width: '48.5%',
    minHeight: 86,
    backgroundColor: COLORS.white,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 12,
    marginBottom: 10,
    ...CARD_SHADOW,
  },

  summaryIconBox: {
    width: 31,
    height: 31,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },

  summaryTitle: {
    marginTop: 8,
    color: COLORS.navy,
    fontSize: 11,
    fontWeight: '900',
  },

  summaryValue: {
    marginTop: 4,
    fontSize: 21,
    fontWeight: '900',
  },

  filterContent: {
    paddingTop: 5,
    paddingBottom: 12,
  },

  filterPill: {
    height: 32,
    borderRadius: 11,
    paddingHorizontal: 13,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    marginRight: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },

  filterPillActive: {
    backgroundColor: COLORS.teal,
    borderColor: COLORS.teal,
  },

  filterText: {
    color: COLORS.navy,
    fontSize: 10.5,
    fontWeight: '900',
  },

  filterTextActive: {
    color: COLORS.white,
  },

  leaveList: {
    marginTop: 1,
  },

  leaveCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 12,
    marginBottom: 11,
    ...CARD_SHADOW,
  },

  leaveTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 42,
    height: 42,
    borderRadius: 15,
    backgroundColor: COLORS.tealSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  avatarText: {
    color: COLORS.teal,
    fontSize: 13,
    fontWeight: '900',
  },

  leaveInfo: {
    flex: 1,
  },

  employeeName: {
    color: COLORS.navy,
    fontSize: 13.5,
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

  leaveDetails: {
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  detailCol: {
    width: '48%',
  },

  detailLabel: {
    color: COLORS.muted,
    fontSize: 10.5,
    fontWeight: '800',
  },

  detailValue: {
    marginTop: 4,
    color: COLORS.navy,
    fontSize: 12,
    fontWeight: '900',
  },

  dateBox: {
    marginTop: 10,
    height: 34,
    borderRadius: 11,
    backgroundColor: COLORS.bg,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },

  dateText: {
    marginLeft: 7,
    color: COLORS.navy,
    fontSize: 10.7,
    fontWeight: '800',
  },

  reasonText: {
    marginTop: 9,
    color: COLORS.text,
    fontSize: 11.2,
    lineHeight: 16,
    fontWeight: '700',
  },

  actionRow: {
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  viewBtn: {
    width: '31.5%',
    height: 35,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.teal,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },

  viewBtnText: {
    color: COLORS.teal,
    fontSize: 11,
    fontWeight: '900',
  },

  approveBtn: {
    width: '31.5%',
    height: 35,
    borderRadius: 10,
    backgroundColor: COLORS.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },

  rejectBtn: {
    width: '31.5%',
    height: 35,
    borderRadius: 10,
    backgroundColor: '#E91E3A',
    alignItems: 'center',
    justifyContent: 'center',
  },

  disabledBtn: {
    opacity: 0.45,
  },

  actionText: {
    color: COLORS.white,
    fontSize: 10.8,
    fontWeight: '900',
  },

  emptyCard: {
    marginTop: 10,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 18,
    alignItems: 'center',
    ...CARD_SHADOW,
  },

  emptyTitle: {
    marginTop: 8,
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: '900',
  },

  emptyText: {
    marginTop: 4,
    color: COLORS.muted,
    fontSize: 11.5,
    fontWeight: '700',
    textAlign: 'center',
  },

  restrictedCard: {
    marginTop: 4,
    backgroundColor: COLORS.white,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    ...CARD_SHADOW,
  },

  restrictedText: {
    flex: 1,
    marginLeft: 9,
    color: COLORS.muted,
    fontSize: 11,
    lineHeight: 16,
    fontWeight: '700',
  },
});