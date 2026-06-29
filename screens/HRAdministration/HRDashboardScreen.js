import React from 'react';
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
  blue: '#0C65A8',
  blueSoft: '#E9F4FF',
  red: '#D92D20',
  redSoft: '#FFE7E5',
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

const SUMMARY_CARDS = [
  {
    id: '1',
    title: 'Total Employees',
    value: '128',
    sub: 'Active Employees',
    icon: 'people-outline',
    color: COLORS.teal,
    bg: COLORS.tealSoft,
    route: 'HREmployees',
  },
  {
    id: '2',
    title: 'Today Present',
    value: '112',
    sub: '87% Present',
    icon: 'checkmark-circle-outline',
    color: COLORS.green,
    bg: COLORS.greenSoft,
    route: 'HRAttendance',
  },
  {
    id: '3',
    title: 'Absent Today',
    value: '08',
    sub: '6% Absent',
    icon: 'close-circle-outline',
    color: COLORS.red,
    bg: COLORS.redSoft,
    route: 'HRAttendance',
  },
  {
    id: '4',
    title: 'Late Check-ins',
    value: '06',
    sub: '5% Late',
    icon: 'time-outline',
    color: COLORS.orange,
    bg: COLORS.orangeSoft,
    route: 'HRAttendance',
  },
  {
    id: '5',
    title: 'Pending Leaves',
    value: '12',
    sub: 'Pending Approval',
    icon: 'calendar-outline',
    color: COLORS.blue,
    bg: COLORS.blueSoft,
    route: 'HRLeaveRequests',
  },
  {
    id: '6',
    title: 'Open Jobs',
    value: '05',
    sub: 'Open Positions',
    icon: 'briefcase-outline',
    color: COLORS.purple,
    bg: COLORS.purpleSoft,
    route: 'HRJobOpenings',
  },
];

const QUICK_ACTIONS = [
  {
    id: '1',
    title: 'Add\nEmployee',
    icon: 'person-add-outline',
    route: 'HRAddEmployee',
  },
  {
    id: '2',
    title: 'Mark\nAttendance',
    icon: 'checkbox-outline',
    route: 'HRAttendance',
  },
  {
    id: '3',
    title: 'Review\nLeave',
    icon: 'calendar-outline',
    route: 'HRLeaveRequests',
  },
  {
    id: '4',
    title: 'Add Job\nOpening',
    icon: 'briefcase-outline',
    route: 'HRJobOpenings',
  },
  {
    id: '5',
    title: 'Upload\nPolicy',
    icon: 'document-attach-outline',
    route: 'HRPolicies',
  },
];

const RECENT_ACTIVITY = [
  {
    id: '1',
    title: 'Ravi Kumar joined Sales Team',
    time: 'Today, 09:30 AM',
    icon: 'person-add-outline',
    color: COLORS.green,
    bg: COLORS.greenSoft,
  },
  {
    id: '2',
    title: 'Priya Sharma leave request pending',
    time: 'Today, 10:15 AM',
    icon: 'calendar-outline',
    color: COLORS.orange,
    bg: COLORS.orangeSoft,
  },
  {
    id: '3',
    title: 'Attendance correction request received',
    time: 'Yesterday, 06:40 PM',
    icon: 'time-outline',
    color: COLORS.blue,
    bg: COLORS.blueSoft,
  },
];

export default function HRDashboardScreen({ navigation }) {
  const { width, height } = useWindowDimensions();
  const isSmallMobile = width <= 390;

  const goTo = route => {
    navigation?.navigate?.(route);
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

            <TouchableOpacity activeOpacity={0.85} style={styles.iconButton}>
              <Ionicons name="notifications-outline" size={21} color={COLORS.navy} />
            </TouchableOpacity>
          </View>

          <Text style={styles.title}>HR Dashboard</Text>
          <Text style={styles.subtitle}>
            Manage employees, attendance, leaves, recruitment and policies.
          </Text>

          <View style={styles.summaryGrid}>
            {SUMMARY_CARDS.map(item => (
              <SummaryCard
                key={item.id}
                item={item}
                onPress={() => goTo(item.route)}
              />
            ))}
          </View>

          <TouchableOpacity
            activeOpacity={0.9}
            style={styles.payrollCard}
            onPress={() => goTo('HRPayrollCoordination')}
          >
            <View style={styles.payrollTop}>
              <View>
                <Text style={styles.payrollTitle}>Payroll Coordination</Text>
                <Text style={styles.payrollLabel}>Status</Text>
              </View>

              <View style={styles.pendingPill}>
                <Text style={styles.pendingText}>Inputs Pending</Text>
              </View>
            </View>

            <View style={styles.payrollBottom}>
              <Text style={styles.payrollNote}>
                Note: Payroll inputs not sent to Accounts. Salary values are hidden.
              </Text>

              <Ionicons name="chevron-forward" size={18} color={COLORS.navy} />
            </View>
          </TouchableOpacity>

          <Text style={styles.sectionTitle}>Quick Actions</Text>

          <View style={styles.quickActionsCard}>
            {QUICK_ACTIONS.map(item => (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.85}
                style={styles.quickActionItem}
                onPress={() => goTo(item.route)}
              >
                <View style={styles.quickIconBox}>
                  <Ionicons name={item.icon} size={19} color={COLORS.teal} />
                </View>

                <Text style={styles.quickText}>{item.title}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.sectionTitle}>Recent HR Activity</Text>

          <View style={styles.activityCard}>
            {RECENT_ACTIVITY.map((item, index) => (
              <View
                key={item.id}
                style={[
                  styles.activityRow,
                  index < RECENT_ACTIVITY.length - 1 && styles.activityBorder,
                ]}
              >
                <View style={[styles.activityIconBox, { backgroundColor: item.bg }]}>
                  <Ionicons name={item.icon} size={17} color={item.color} />
                </View>

                <View style={styles.activityInfo}>
                  <Text style={styles.activityTitle}>{item.title}</Text>
                  <Text style={styles.activityTime}>{item.time}</Text>
                </View>
              </View>
            ))}
          </View>

          <View style={styles.restrictedCard}>
            <Ionicons name="lock-closed-outline" size={18} color={COLORS.red} />

            <Text style={styles.restrictedText}>
              HR role has no access to customer databases, sales pipelines,
              campaign leads or company financial reports.
            </Text>
          </View>

          <View style={{ height: 100 }} />
        </ScrollView>

        <HRBottomNavigation navigation={navigation} active="Dashboard" />
      </View>
    </SafeAreaView>
  );
}

function SummaryCard({ item, onPress }) {
  return (
    <TouchableOpacity activeOpacity={0.9} style={styles.summaryCard} onPress={onPress}>
      <View style={styles.summaryTop}>
        <View style={[styles.summaryIconBox, { backgroundColor: item.bg }]}>
          <Ionicons name={item.icon} size={18} color={item.color} />
        </View>
      </View>

      <Text style={styles.summaryTitle}>{item.title}</Text>
      <Text style={styles.summaryValue}>{item.value}</Text>
      <Text style={styles.summarySub}>{item.sub}</Text>
    </TouchableOpacity>
  );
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

  iconButton: {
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
    width: '31.6%',
    minHeight: 94,
    backgroundColor: COLORS.white,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 10,
    marginBottom: 10,
    ...CARD_SHADOW,
  },

  summaryTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  summaryIconBox: {
    width: 29,
    height: 29,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  summaryTitle: {
    marginTop: 8,
    color: COLORS.navy,
    fontSize: 9.3,
    lineHeight: 12,
    fontWeight: '900',
  },

  summaryValue: {
    marginTop: 5,
    color: COLORS.navy,
    fontSize: 19,
    fontWeight: '900',
  },

  summarySub: {
    marginTop: 3,
    color: COLORS.muted,
    fontSize: 8.8,
    fontWeight: '800',
  },

  payrollCard: {
    marginTop: 4,
    backgroundColor: COLORS.white,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 13,
    ...CARD_SHADOW,
  },

  payrollTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  payrollTitle: {
    color: COLORS.navy,
    fontSize: 13,
    fontWeight: '900',
  },

  payrollLabel: {
    marginTop: 7,
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: '800',
  },

  pendingPill: {
    minHeight: 24,
    borderRadius: 12,
    paddingHorizontal: 10,
    backgroundColor: COLORS.orangeSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },

  pendingText: {
    color: COLORS.orange,
    fontSize: 10,
    fontWeight: '900',
  },

  payrollBottom: {
    marginTop: 7,
    flexDirection: 'row',
    alignItems: 'center',
  },

  payrollNote: {
    flex: 1,
    color: COLORS.text,
    fontSize: 10.5,
    lineHeight: 15,
    fontWeight: '700',
    paddingRight: 8,
  },

  sectionTitle: {
    marginTop: 17,
    marginBottom: 10,
    color: COLORS.navy,
    fontSize: 14.5,
    fontWeight: '900',
  },

  quickActionsCard: {
    backgroundColor: COLORS.white,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingVertical: 12,
    paddingHorizontal: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    ...CARD_SHADOW,
  },

  quickActionItem: {
    width: '20%',
    alignItems: 'center',
  },

  quickIconBox: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: COLORS.tealSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },

  quickText: {
    marginTop: 6,
    color: COLORS.navy,
    fontSize: 8.7,
    lineHeight: 12,
    fontWeight: '900',
    textAlign: 'center',
  },

  activityCard: {
    backgroundColor: COLORS.white,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 11,
    ...CARD_SHADOW,
  },

  activityRow: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
  },

  activityBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
  },

  activityIconBox: {
    width: 34,
    height: 34,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  activityInfo: {
    flex: 1,
  },

  activityTitle: {
    color: COLORS.navy,
    fontSize: 12.3,
    fontWeight: '900',
  },

  activityTime: {
    marginTop: 4,
    color: COLORS.muted,
    fontSize: 10.3,
    fontWeight: '700',
  },

  restrictedCard: {
    marginTop: 14,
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
