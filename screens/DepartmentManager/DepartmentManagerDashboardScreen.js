

import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  StatusBar,
  Platform,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DepartmentManagerBottomNavigation from '../../navigation/DepartmentManagerBottomNavigation';

const LOGO = require('../../assets/images/homelogo.png');

const COLORS = {
  navy: '#082B5F',
  navyDark: '#061B3E',
  text: '#1F2A44',
  muted: '#667085',
  white: '#FFFFFF',
  bg: '#F8FBFF',
  line: '#E4EAF2',

  blue: '#0A62D0',
  blueSoft: '#EAF2FF',
  green: '#159947',
  greenSoft: '#EAF8EC',
  orange: '#EF6C00',
  orangeSoft: '#FFF1E4',
  teal: '#008B8B',
  tealSoft: '#E7F8F7',
  purple: '#7B3FE4',
  purpleSoft: '#F2EAFE',
  red: '#F04438',
  redSoft: '#FFF1F0',
};

const SHADOW = {
  shadowColor: '#0B1F3D',
  shadowOpacity: 0.06,
  shadowRadius: 8,
  shadowOffset: { width: 0, height: 4 },
  elevation: 3,
};

const topStats = [
  {
    title: 'Department Score',
    value: '86%',
    subText: '6% vs last week',
    icon: 'locate-outline',
    color: COLORS.blue,
    bg: COLORS.blueSoft,
    type: 'up',
    route: 'DepartmentPerformance',
  },
  {
    title: 'Team Members',
    value: '28',
    subText: 'Active',
    icon: 'people',
    color: COLORS.green,
    bg: COLORS.greenSoft,
    type: 'plain',
    route: 'DepartmentTeamMembers',
  },
  {
    title: 'Review Queue',
    value: '14',
    subText: '3 Overdue',
    icon: 'clipboard-outline',
    color: COLORS.orange,
    bg: COLORS.orangeSoft,
    type: 'warning',
    route: 'DepartmentReviewQueue',
  },
  {
    title: 'Weekly Progress',
    value: '72%',
    subText: '8% vs last week',
    icon: 'trending-up-outline',
    color: COLORS.teal,
    bg: COLORS.tealSoft,
    type: 'up',
    route: 'DepartmentTeamKPIs',
  },
];

const quickAccess = [
  {
    title: 'Department\nReports',
    icon: 'document-text-outline',
    color: COLORS.blue,
    bg: COLORS.blueSoft,
    route: 'DepartmentReports',
  },
  {
    title: 'Performance',
    icon: 'stats-chart-outline',
    color: COLORS.green,
    bg: COLORS.greenSoft,
    route: 'DepartmentPerformance',
  },
  {
    title: 'Team KPIs',
    icon: 'pie-chart-outline',
    color: COLORS.teal,
    bg: COLORS.tealSoft,
    route: 'DepartmentTeamKPIs',
  },
  {
    title: 'Coordination',
    icon: 'git-network-outline',
    color: COLORS.purple,
    bg: COLORS.purpleSoft,
    route: 'DepartmentCoordination',
  },
];

const summaryItems = [
  {
    value: '5',
    title: 'Pending Reports',
    subtitle: 'Awaiting review',
    icon: 'document-text-outline',
    color: COLORS.blue,
    bg: COLORS.blueSoft,
    route: 'DepartmentReviewQueue',
  },
  {
    value: '12',
    title: 'Completed Reviews',
    subtitle: 'This week',
    icon: 'checkmark-circle-outline',
    color: COLORS.green,
    bg: COLORS.greenSoft,
    route: 'DepartmentReviewQueue',
  },
  {
    value: '7',
    title: 'Active Coordination',
    subtitle: 'In progress',
    icon: 'people-outline',
    color: COLORS.orange,
    bg: COLORS.orangeSoft,
    route: 'DepartmentCoordination',
  },
  {
    value: '92%',
    title: 'Team Attendance',
    subtitle: 'Today',
    icon: 'person-outline',
    color: COLORS.teal,
    bg: COLORS.tealSoft,
    route: 'DepartmentTeamMembers',
  },
];

const recentUpdates = [
  {
    title: 'Sales Follow-up Review',
    subtitle: 'Report submitted by Amit Verma',
    status: 'Completed',
    time: '10:30 AM',
    icon: 'document-text-outline',
    color: COLORS.blue,
    bg: COLORS.blueSoft,
    statusColor: COLORS.green,
    statusBg: COLORS.greenSoft,
    route: 'DepartmentReportDetails',
  },
  {
    title: 'Site Team Weekly Report',
    subtitle: 'Submitted by Rahul Singh',
    status: 'In Review',
    time: 'Yesterday',
    icon: 'bar-chart-outline',
    color: COLORS.green,
    bg: COLORS.greenSoft,
    statusColor: COLORS.blue,
    statusBg: COLORS.blueSoft,
    route: 'DepartmentReportDetails',
  },
  {
    title: 'CRM Coordination Note',
    subtitle: 'Updated by Neha Sharma',
    status: 'Pending',
    time: 'May 15, 2025',
    icon: 'people-outline',
    color: COLORS.orange,
    bg: COLORS.orangeSoft,
    statusColor: COLORS.orange,
    statusBg: COLORS.orangeSoft,
    route: 'DepartmentReviewQueue',
  },
];

function safeNavigate(navigation, route, params) {
  if (!route || !navigation?.navigate) return;
  navigation.navigate(route, params);
}

export default function DepartmentManagerDashboardScreen({ navigation }) {
  const { width } = useWindowDimensions();

  const isSmall = width <= 360;
  const pagePadding = isSmall ? 9 : 11;
  const columnGap = isSmall ? 5 : 7;
  const screenWidth = Math.min(width || 390, 520);
  const contentWidth = screenWidth - pagePadding * 2;

  const cardWidth = useMemo(() => {
    return Math.floor((contentWidth - columnGap * 3) / 4);
  }, [contentWidth, columnGap]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <View style={styles.screen}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          bounces={false}
          contentContainerStyle={[
            styles.scrollContent,
            {
              paddingHorizontal: pagePadding,
              paddingBottom: Platform.OS === 'ios' ? 104 : 94,
            },
          ]}
        >
          <Header navigation={navigation} />

          <View style={styles.titleBlock}>
            <Text
              style={[styles.pageTitle, isSmall && styles.pageTitleSmall]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.85}
            >
              Department Manager
            </Text>

            <View style={styles.rolePill}>
              <Text style={styles.rolePillText}>Department Manager</Text>
            </View>

            <Text style={[styles.pageSubtitle, isSmall && styles.pageSubtitleSmall]}>
              Track department reports, team performance, KPIs and coordination updates.
            </Text>
          </View>

          <View style={styles.fourColumnRow}>
            {topStats.map((item, index) => (
              <StatCard
                key={item.title}
                item={item}
                width={cardWidth}
                marginRight={index === topStats.length - 1 ? 0 : columnGap}
                onPress={() => safeNavigate(navigation, item.route)}
              />
            ))}
          </View>

          <Text style={styles.sectionTitle}>Quick Access</Text>

          <View style={styles.fourColumnRow}>
            {quickAccess.map((item, index) => (
              <QuickAccessCard
                key={item.title}
                item={item}
                width={cardWidth}
                marginRight={index === quickAccess.length - 1 ? 0 : columnGap}
                onPress={() => safeNavigate(navigation, item.route)}
              />
            ))}
          </View>

          <DepartmentSummary
            navigation={navigation}
            cardWidth={cardWidth}
            columnGap={columnGap}
          />

          <RecentUpdates navigation={navigation} />
        </ScrollView>

        <DepartmentManagerBottomNavigation
          navigation={navigation}
          activeTab="Dashboard"
        />
      </View>
    </SafeAreaView>
  );
}

function Header({ navigation }) {
  return (
    <View style={styles.header}>
      <TouchableOpacity
        activeOpacity={0.85}
        style={styles.logoWrap}
        onPress={() => safeNavigate(navigation, 'DepartmentManagerDashboard')}
      >
        <Image source={LOGO} style={styles.logo} resizeMode="contain" />
      </TouchableOpacity>

      <View style={styles.headerActions}>
        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.notificationButton}
          onPress={() => safeNavigate(navigation, 'DepartmentNotifications')}
        >
          <Ionicons name="notifications-outline" size={25} color={COLORS.navy} />

          <View style={styles.notificationBadge}>
            <Text style={styles.notificationBadgeText}>3</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.profileButton}
          onPress={() => safeNavigate(navigation, 'DepartmentManagerProfile')}
        >
          <View style={styles.profileAvatar}>
            <Text style={styles.profileInitials}>DM</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function StatCard({ item, width, marginRight, onPress }) {
  return (
    <TouchableOpacity
      activeOpacity={0.88}
      style={[styles.statCard, { width, marginRight }]}
      onPress={onPress}
    >
      <View style={[styles.statIconCircle, { backgroundColor: item.bg }]}>
        <Ionicons name={item.icon} size={20} color={item.color} />
      </View>

      <Text
        style={styles.statTitle}
        numberOfLines={2}
        adjustsFontSizeToFit
        minimumFontScale={0.78}
      >
        {item.title}
      </Text>

      <Text style={styles.statValue} numberOfLines={1} adjustsFontSizeToFit>
        {item.value}
      </Text>

      {item.type === 'up' ? (
        <View style={styles.statSubRow}>
          <Ionicons name="arrow-up" size={9} color={COLORS.green} />
          <Text
            style={styles.statSubGreen}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.75}
          >
            {item.subText}
          </Text>
        </View>
      ) : item.type === 'warning' ? (
        <View style={styles.statSubRow}>
          <View style={styles.warningDot} />
          <Text
            style={styles.statSubOrange}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.75}
          >
            {item.subText}
          </Text>
        </View>
      ) : (
        <Text style={styles.statSubMuted} numberOfLines={1}>
          {item.subText}
        </Text>
      )}
    </TouchableOpacity>
  );
}

function QuickAccessCard({ item, width, marginRight, onPress }) {
  return (
    <TouchableOpacity
      activeOpacity={0.88}
      style={[styles.quickCard, { width, marginRight }]}
      onPress={onPress}
    >
      <View style={[styles.quickIconBox, { backgroundColor: item.bg }]}>
        <Ionicons name={item.icon} size={20} color={item.color} />
      </View>

      <View style={styles.quickTextRow}>
        <Text
          style={styles.quickTitle}
          numberOfLines={2}
          adjustsFontSizeToFit
          minimumFontScale={0.78}
        >
          {item.title}
        </Text>

        <Ionicons name="chevron-forward" size={13} color={COLORS.muted} />
      </View>
    </TouchableOpacity>
  );
}

function DepartmentSummary({ navigation, cardWidth, columnGap }) {
  return (
    <View style={styles.summaryCard}>
      <View style={styles.cardHeaderRow}>
        <Text
          style={styles.cardTitle}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.85}
        >
          Today's Department Summary
        </Text>

        <View style={styles.dateRow}>
          <Ionicons name="calendar-outline" size={13} color={COLORS.muted} />
          <Text style={styles.dateText}>May 16, 2025</Text>
        </View>
      </View>

      <View style={styles.summaryRow}>
        {summaryItems.map((item, index) => (
          <SummaryMiniCard
            key={item.title}
            item={item}
            width={cardWidth}
            marginRight={index === summaryItems.length - 1 ? 0 : columnGap}
            onPress={() => safeNavigate(navigation, item.route)}
          />
        ))}
      </View>
    </View>
  );
}

function SummaryMiniCard({ item, width, marginRight, onPress }) {
  return (
    <TouchableOpacity
      activeOpacity={0.88}
      style={[styles.summaryMiniCard, { width, marginRight }]}
      onPress={onPress}
    >
      <View style={styles.summaryTopRow}>
        <View style={[styles.summaryIconCircle, { backgroundColor: item.bg }]}>
          <Ionicons name={item.icon} size={16} color={item.color} />
        </View>

        <Text style={styles.summaryValue} numberOfLines={1} adjustsFontSizeToFit>
          {item.value}
        </Text>
      </View>

      <Text
        style={styles.summaryTitle}
        numberOfLines={2}
        adjustsFontSizeToFit
        minimumFontScale={0.78}
      >
        {item.title}
      </Text>

      <Text
        style={styles.summarySubtitle}
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.75}
      >
        {item.subtitle}
      </Text>
    </TouchableOpacity>
  );
}

function RecentUpdates({ navigation }) {
  return (
    <View style={styles.recentCard}>
      <View style={styles.recentHeader}>
        <Text style={styles.cardTitle}>Recent Updates</Text>

        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.viewAllRow}
          onPress={() => safeNavigate(navigation, 'DepartmentReports')}
        >
          <Text style={styles.viewAllText}>View All</Text>
          <Ionicons name="chevron-forward" size={16} color={COLORS.blue} />
        </TouchableOpacity>
      </View>

      {recentUpdates.map((item, index) => (
        <TouchableOpacity
          key={item.title}
          activeOpacity={0.86}
          style={[
            styles.updateRow,
            index === recentUpdates.length - 1 && styles.noBorder,
          ]}
          onPress={() =>
            safeNavigate(navigation, item.route, {
              title: item.title,
              status: item.status,
            })
          }
        >
          <View style={[styles.updateIconCircle, { backgroundColor: item.bg }]}>
            <Ionicons name={item.icon} size={19} color={item.color} />
          </View>

          <View style={styles.updateTextBox}>
            <Text style={styles.updateTitle} numberOfLines={1}>
              {item.title}
            </Text>

            <Text style={styles.updateSubtitle} numberOfLines={1}>
              {item.subtitle}
            </Text>

            <View style={styles.mobileUpdateMeta}>
              <View style={[styles.statusPill, { backgroundColor: item.statusBg }]}>
                <Text style={[styles.statusText, { color: item.statusColor }]}>
                  {item.status}
                </Text>
              </View>

              <Text style={styles.updateTime}>{item.time}</Text>
            </View>
          </View>

          <Ionicons name="chevron-forward" size={17} color={COLORS.muted} />
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },

  screen: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },

  scrollContent: {
    paddingTop: Platform.OS === 'android' ? 6 : 2,
  },

  header: {
    minHeight: 58,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  logoWrap: {
    flex: 1,
    height: 54,
    justifyContent: 'center',
  },

  logo: {
    width: 155,
    height: 39,
  },

  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },

  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },

  notificationBadge: {
    position: 'absolute',
    top: 3,
    right: 2,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: COLORS.navy,
    borderWidth: 2,
    borderColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },

  notificationBadgeText: {
    color: COLORS.white,
    fontSize: 10.5,
    fontWeight: '900',
  },

  profileButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 5,
  },

  profileAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.navy,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.tealSoft,
  },

  profileInitials: {
    color: COLORS.white,
    fontSize: 12.5,
    fontWeight: '900',
  },

  titleBlock: {
    paddingTop: 12,
  },

  pageTitle: {
    color: COLORS.navy,
    fontSize: 26,
    lineHeight: 31,
    fontWeight: '900',
  },

  pageTitleSmall: {
    fontSize: 23,
    lineHeight: 28,
  },

  rolePill: {
    marginTop: 8,
    alignSelf: 'flex-start',
    minHeight: 28,
    borderRadius: 7,
    backgroundColor: COLORS.navy,
    paddingHorizontal: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },

  rolePillText: {
    color: COLORS.white,
    fontSize: 12.5,
    fontWeight: '900',
  },

  pageSubtitle: {
    marginTop: 9,
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '700',
  },

  pageSubtitleSmall: {
    fontSize: 12,
    lineHeight: 17,
  },

  fourColumnRow: {
    marginTop: 13,
    flexDirection: 'row',
    alignItems: 'stretch',
  },

  statCard: {
    minHeight: 118,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 4,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOW,
  },

  statIconCircle: {
    width: 37,
    height: 37,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },

  statTitle: {
    color: COLORS.text,
    fontSize: 10.3,
    lineHeight: 13,
    fontWeight: '900',
    textAlign: 'center',
    minHeight: 27,
  },

  statValue: {
    marginTop: 2,
    color: COLORS.navy,
    fontSize: 24,
    lineHeight: 28,
    fontWeight: '900',
    textAlign: 'center',
  },

  statSubRow: {
    marginTop: 5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  statSubGreen: {
    marginLeft: 2,
    color: COLORS.green,
    fontSize: 8.5,
    fontWeight: '900',
  },

  statSubOrange: {
    marginLeft: 3,
    color: COLORS.orange,
    fontSize: 8.5,
    fontWeight: '900',
  },

  statSubMuted: {
    marginTop: 5,
    color: COLORS.muted,
    fontSize: 9,
    fontWeight: '800',
  },

  warningDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.orange,
  },

  sectionTitle: {
    marginTop: 13,
    marginBottom: -1,
    color: COLORS.navy,
    fontSize: 18.5,
    fontWeight: '900',
  },

  quickCard: {
    minHeight: 91,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    paddingVertical: 8,
    ...SHADOW,
  },

  quickIconBox: {
    width: 35,
    height: 35,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  quickTextRow: {
    marginTop: 7,
    width: '100%',
    minHeight: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  quickTitle: {
    flex: 1,
    color: COLORS.text,
    fontSize: 10.2,
    lineHeight: 13,
    fontWeight: '900',
    textAlign: 'center',
  },

  summaryCard: {
    marginTop: 13,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 9,
    paddingTop: 11,
    paddingBottom: 10,
    ...SHADOW,
  },

  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  cardTitle: {
    flex: 1,
    color: COLORS.navy,
    fontSize: 16,
    lineHeight: 20,
    fontWeight: '900',
  },

  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 7,
  },

  dateText: {
    marginLeft: 4,
    color: COLORS.muted,
    fontSize: 9.7,
    fontWeight: '800',
  },

  summaryRow: {
    marginTop: 10,
    flexDirection: 'row',
  },

  summaryMiniCard: {
    minHeight: 83,
    borderRadius: 11,
    backgroundColor: '#FBFDFF',
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 4,
    paddingVertical: 7,
  },

  summaryTopRow: {
    minHeight: 27,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  summaryIconCircle: {
    width: 27,
    height: 27,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 4,
  },

  summaryValue: {
    color: COLORS.navy,
    fontSize: 18.5,
    fontWeight: '900',
  },

  summaryTitle: {
    marginTop: 5,
    color: COLORS.text,
    fontSize: 9.2,
    lineHeight: 12,
    fontWeight: '900',
    textAlign: 'center',
  },

  summarySubtitle: {
    marginTop: 3,
    color: COLORS.muted,
    fontSize: 8.2,
    fontWeight: '800',
    textAlign: 'center',
  },

  recentCard: {
    marginTop: 13,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 11,
    paddingTop: 12,
    paddingBottom: 5,
    ...SHADOW,
  },

  recentHeader: {
    marginBottom: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  viewAllRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 27,
  },

  viewAllText: {
    color: COLORS.blue,
    fontSize: 12.5,
    fontWeight: '900',
    marginRight: 2,
  },

  updateRow: {
    minHeight: 76,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
  },

  noBorder: {
    borderBottomWidth: 0,
  },

  updateIconCircle: {
    width: 41,
    height: 41,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  updateTextBox: {
    flex: 1,
    paddingRight: 8,
  },

  updateTitle: {
    color: COLORS.text,
    fontSize: 13.4,
    fontWeight: '900',
  },

  updateSubtitle: {
    marginTop: 3,
    color: COLORS.muted,
    fontSize: 11.3,
    fontWeight: '700',
  },

  mobileUpdateMeta: {
    marginTop: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },

  statusPill: {
    minHeight: 21,
    borderRadius: 6,
    paddingHorizontal: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },

  statusText: {
    fontSize: 9.5,
    fontWeight: '900',
  },

  updateTime: {
    marginLeft: 7,
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: '800',
  },
});