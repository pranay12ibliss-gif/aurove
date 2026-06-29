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

const LOGO = require('../../assets/images/homelogo.png');

const COLORS = {
  navy: '#082B5F',
  text: '#17213B',
  muted: '#667085',
  mutedDark: '#3D465E',
  white: '#FFFFFF',
  bg: '#F8FBFF',
  line: '#E4EAF2',
  border: '#DDE4EF',

  blue: '#155EEF',
  blueSoft: '#EAF2FF',
  green: '#0FA83B',
  greenSoft: '#EAF8EC',
  orange: '#F06A1A',
  orangeSoft: '#FFF1E4',
  purple: '#8A42E8',
  purpleSoft: '#F3EAFE',
  teal: '#00A394',
  tealSoft: '#E7F8F7',
  red: '#F04438',
  redSoft: '#FFF1F0',
};

const SHADOW = {
  shadowColor: '#0B1F3D',
  shadowOpacity: 0.08,
  shadowRadius: 10,
  shadowOffset: { width: 0, height: 5 },
  elevation: 4,
};

const queueStats = [
  {
    title: 'Pending Reviews',
    value: '15',
    subtitle: '5 High Priority',
    icon: 'document-text-outline',
    color: COLORS.blue,
    bg: COLORS.blueSoft,
    subtitleColor: COLORS.red,
  },
  {
    title: 'Due Today',
    value: '6',
    subtitle: '2 High Priority',
    icon: 'calendar-outline',
    color: COLORS.orange,
    bg: COLORS.orangeSoft,
    subtitleColor: COLORS.red,
  },
  {
    title: 'Follow-ups',
    value: '8',
    subtitle: '4 Overdue',
    icon: 'reload-outline',
    color: COLORS.purple,
    bg: COLORS.purpleSoft,
    subtitleColor: COLORS.orange,
    dotColor: COLORS.orange,
  },
  {
    title: 'Completed Today',
    value: '7',
    subtitle: '16% vs yesterday',
    icon: 'checkmark-circle-outline',
    color: COLORS.green,
    bg: COLORS.greenSoft,
    subtitleColor: COLORS.green,
    arrow: true,
  },
];

const reviewItems = [
  {
    title: 'Weekly Performance Review',
    subtitle: 'Review team performance for this week',
    meta: 'Team: Sales  •  Submitted by Rahul Singh',
    priority: 'High',
    due: 'Due Today',
    icon: 'trending-up-outline',
    color: COLORS.blue,
    bg: COLORS.blueSoft,
  },
  {
    title: 'CRM Activity Review',
    subtitle: 'Review CRM activities and follow-ups',
    meta: 'Team: Sales  •  Submitted by Neha Sharma',
    priority: 'Medium',
    due: 'Due Today',
    icon: 'people',
    color: COLORS.orange,
    bg: COLORS.orangeSoft,
  },
  {
    title: 'Operations Compliance Note',
    subtitle: 'Review compliance update and remarks',
    meta: 'Team: Operations  •  Submitted by Amit Verma',
    priority: 'High',
    due: 'Due Today',
    icon: 'shield-checkmark',
    color: COLORS.green,
    bg: COLORS.greenSoft,
  },
  {
    title: 'Team KPI Validation',
    subtitle: 'Validate KPIs for the current week',
    meta: 'Team: All  •  Submitted by Pooja Mehta',
    priority: 'Medium',
    due: 'Due Tomorrow',
    icon: 'bar-chart',
    color: COLORS.teal,
    bg: COLORS.tealSoft,
  },
  {
    title: 'Coordination Follow-up',
    subtitle: 'Review open coordination items',
    meta: 'Team: Coordination  •  Submitted by Karan Patel',
    priority: 'Pending',
    due: 'May 20, 2025',
    icon: 'people',
    color: COLORS.purple,
    bg: COLORS.purpleSoft,
  },
];

const todayActions = [
  {
    title: 'Review Weekly Performance Report',
    status: 'Completed',
    time: '10:15 AM',
    checked: true,
  },
  {
    title: 'Review CRM Activity Report',
    status: 'Due Today',
    time: '12:00 PM',
    checked: false,
  },
  {
    title: 'Review Compliance Note',
    status: 'Due Today',
    time: '3:00 PM',
    checked: false,
  },
];

const bottomTabs = [
  {
    label: 'Dashboard',
    route: 'DepartmentManagerDashboard',
    icon: 'home',
    outline: 'home-outline',
  },
  {
    label: 'Reports',
    route: 'DepartmentReports',
    icon: 'document-text',
    outline: 'document-text-outline',
  },
  {
    label: 'Team',
    route: 'DepartmentTeamMembers',
    icon: 'people',
    outline: 'people-outline',
  },
  {
    label: 'Coordination',
    route: 'DepartmentCoordination',
    icon: 'git-network',
    outline: 'git-network-outline',
  },
  {
    label: 'KPIs',
    route: 'DepartmentTeamKPIs',
    icon: 'bar-chart',
    outline: 'bar-chart-outline',
  },
];

function safeNavigate(navigation, route, params) {
  if (!route || !navigation?.navigate) return;
  navigation.navigate(route, params);
}

function useMobileLayout(width) {
  const isSmall = width <= 360;
  const isMedium = width <= 430;
  const pagePadding = isSmall ? 11 : 14;
  const screenWidth = Math.min(width || 390, 520);
  const contentWidth = screenWidth - pagePadding * 2;
  const gap = isSmall ? 9 : 10;
  const useTwoColumns = isMedium;

  return {
    isSmall,
    isMedium,
    pagePadding,
    screenWidth,
    contentWidth,
    gap,
    useTwoColumns,
  };
}

export default function DepartmentReviewQueueScreen({ navigation }) {
  const { width } = useWindowDimensions();
  const { isSmall, pagePadding, contentWidth, gap, useTwoColumns } =
    useMobileLayout(width);

  const statWidth = useMemo(() => {
    if (useTwoColumns) {
      return Math.floor((contentWidth - gap) / 2);
    }

    return Math.floor((contentWidth - gap * 3) / 4);
  }, [contentWidth, gap, useTwoColumns]);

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
              paddingBottom: Platform.OS === 'ios' ? 112 : 100,
            },
          ]}
        >
          <Header navigation={navigation} pagePadding={pagePadding} />

          <View style={styles.titleBlock}>
            <Text
              style={[styles.pageTitle, isSmall && styles.pageTitleSmall]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.82}
            >
              Review Queue
            </Text>

            <View style={styles.rolePill}>
              <Text style={styles.rolePillText}>Department Manager</Text>
            </View>

            <Text style={[styles.subtitle, isSmall && styles.subtitleSmall]}>
              Pending reviews, approvals and follow-up actions.
            </Text>
          </View>

          <View style={styles.statsGrid}>
            {queueStats.map((item, index) => {
              const marginRight = useTwoColumns
                ? index % 2 === 0
                  ? gap
                  : 0
                : index === queueStats.length - 1
                  ? 0
                  : gap;

              return (
                <QueueStatCard
                  key={item.title}
                  item={item}
                  width={statWidth}
                  marginRight={marginRight}
                  isSmall={isSmall}
                  useTwoColumns={useTwoColumns}
                />
              );
            })}
          </View>

          <ReviewsApprovalsCard navigation={navigation} isSmall={isSmall} />

          <TodayActionsCard navigation={navigation} isSmall={isSmall} />
        </ScrollView>

        <DepartmentManagerBottomNavigation
          navigation={navigation}
          activeTab="Dashboard"
        />
      </View>
    </SafeAreaView>
  );
}

function Header({ navigation, pagePadding }) {
  return (
    <View
      style={[
        styles.header,
        {
          marginHorizontal: -pagePadding,
          paddingHorizontal: pagePadding,
        },
      ]}
    >
      <TouchableOpacity
        activeOpacity={0.86}
        style={styles.logoWrap}
        onPress={() => safeNavigate(navigation, 'DepartmentManagerDashboard')}
      >
        <Image source={LOGO} style={styles.logo} resizeMode="contain" />
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={0.86}
        style={styles.notificationButton}
        onPress={() => safeNavigate(navigation, 'DepartmentNotifications')}
      >
        <Ionicons name="notifications-outline" size={29} color={COLORS.navy} />

        <View style={styles.notificationBadge}>
          <Text style={styles.notificationBadgeText}>3</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

function QueueStatCard({ item, width, marginRight, isSmall, useTwoColumns }) {
  return (
    <TouchableOpacity
      activeOpacity={0.88}
      style={[
        styles.statCard,
        { width, marginRight },
        useTwoColumns && styles.statCardTwoColumn,
      ]}
    >
      <View
        style={[
          styles.statIconCircle,
          isSmall && styles.statIconCircleSmall,
          { backgroundColor: item.bg },
        ]}
      >
        <Ionicons
          name={item.icon}
          size={isSmall ? 24 : 27}
          color={item.color}
        />
      </View>

      <Text
        style={[
          styles.statTitle,
          isSmall && styles.statTitleSmall,
          useTwoColumns && styles.statTitleTwoColumn,
        ]}
        numberOfLines={2}
        adjustsFontSizeToFit
        minimumFontScale={0.78}
      >
        {item.title}
      </Text>

      <Text
        style={[
          styles.statValue,
          isSmall && styles.statValueSmall,
          useTwoColumns && styles.statValueTwoColumn,
        ]}
        numberOfLines={1}
      >
        {item.value}
      </Text>

      <View style={styles.statSubRow}>
        {item.arrow ? (
          <Ionicons name="arrow-up" size={12} color={COLORS.green} />
        ) : item.dotColor ? (
          <View style={[styles.statDot, { backgroundColor: item.dotColor }]} />
        ) : null}

        <Text
          style={[
            styles.statSubtitle,
            isSmall && styles.statSubtitleSmall,
            { color: item.subtitleColor },
          ]}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.72}
        >
          {item.subtitle}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

function ReviewsApprovalsCard({ navigation, isSmall }) {
  return (
    <View style={styles.largeCard}>
      <View style={styles.sectionHeaderRow}>
        <Text
          style={[styles.sectionTitle, isSmall && styles.sectionTitleSmall]}
          numberOfLines={1}
        >
          Reviews & Approvals
        </Text>

        <TouchableOpacity
          activeOpacity={0.86}
          style={styles.viewAllButton}
          onPress={() => safeNavigate(navigation, 'DepartmentReports')}
        >
          <Text style={styles.viewAllText}>View All</Text>
          <Ionicons name="chevron-forward" size={18} color={COLORS.mutedDark} />
        </TouchableOpacity>
      </View>

      {reviewItems.map((item, index) => (
        <ReviewRow
          key={item.title}
          item={item}
          isSmall={isSmall}
          isLast={index === reviewItems.length - 1}
          onPress={() =>
            safeNavigate(navigation, 'DepartmentReviewDetails', {
              review: item,
            })
          }
        />
      ))}
    </View>
  );
}

function ReviewRow({ item, isSmall, isLast, onPress }) {
  const priorityStyle = getPriorityStyle(item.priority);
  const dueColor =
    item.due === 'Due Today' ? COLORS.red : item.due === 'Due Tomorrow' ? COLORS.muted : COLORS.muted;

  return (
    <TouchableOpacity
      activeOpacity={0.88}
      style={[styles.reviewRow, isLast && styles.noBorder]}
      onPress={onPress}
    >
      <View style={[styles.reviewIconCircle, { backgroundColor: item.bg }]}>
        <Ionicons
          name={item.icon}
          size={isSmall ? 21 : 24}
          color={item.color}
        />
      </View>

      <View style={styles.reviewTextBox}>
        <Text
          style={[styles.reviewTitle, isSmall && styles.reviewTitleSmall]}
          numberOfLines={1}
        >
          {item.title}
        </Text>

        <Text
          style={[styles.reviewSubtitle, isSmall && styles.reviewSubtitleSmall]}
          numberOfLines={1}
        >
          {item.subtitle}
        </Text>

        <Text
          style={[styles.reviewMeta, isSmall && styles.reviewMetaSmall]}
          numberOfLines={1}
        >
          {item.meta}
        </Text>
      </View>

      <View style={styles.reviewRight}>
        <View
          style={[
            styles.priorityPill,
            {
              backgroundColor: priorityStyle.bg,
              borderColor: priorityStyle.border,
            },
          ]}
        >
          <Text
            style={[
              styles.priorityText,
              isSmall && styles.priorityTextSmall,
              { color: priorityStyle.color },
            ]}
            numberOfLines={1}
          >
            {item.priority}
          </Text>
        </View>

        <Text
          style={[styles.dueText, isSmall && styles.dueTextSmall, { color: dueColor }]}
          numberOfLines={1}
        >
          {item.due}
        </Text>
      </View>

      <Ionicons name="chevron-forward" size={22} color={COLORS.mutedDark} />
    </TouchableOpacity>
  );
}

function TodayActionsCard({ navigation, isSmall }) {
  return (
    <View style={styles.actionsCard}>
      <Text
        style={[styles.sectionTitle, isSmall && styles.sectionTitleSmall]}
        numberOfLines={1}
      >
        Today’s Actions
      </Text>

      <View style={styles.actionList}>
        {todayActions.map((item, index) => (
          <ActionRow
            key={item.title}
            item={item}
            isSmall={isSmall}
            isLast={index === todayActions.length - 1}
          />
        ))}
      </View>

      <TouchableOpacity
        activeOpacity={0.86}
        style={styles.allActionsButton}
        onPress={() => safeNavigate(navigation, 'DepartmentTodayActions')}
      >
        <Text style={styles.allActionsText}>View All Actions</Text>
        <Ionicons name="chevron-forward" size={18} color={COLORS.blue} />
      </TouchableOpacity>
    </View>
  );
}

function ActionRow({ item, isSmall, isLast }) {
  const completed = item.status === 'Completed';
  const statusStyle = completed
    ? {
        color: COLORS.green,
        bg: COLORS.greenSoft,
        border: '#BFE9C6',
      }
    : {
        color: COLORS.red,
        bg: COLORS.redSoft,
        border: '#FFC9C5',
      };

  return (
    <TouchableOpacity
      activeOpacity={0.88}
      style={[styles.actionRow, isLast && styles.noBorder]}
    >
      <Ionicons
        name={completed ? 'checkbox' : 'square-outline'}
        size={24}
        color={completed ? COLORS.green : COLORS.mutedDark}
      />

      <Text
        style={[styles.actionTitle, isSmall && styles.actionTitleSmall]}
        numberOfLines={1}
      >
        {item.title}
      </Text>

      <View
        style={[
          styles.actionStatusPill,
          {
            backgroundColor: statusStyle.bg,
            borderColor: statusStyle.border,
          },
        ]}
      >
        <Text
          style={[
            styles.actionStatusText,
            isSmall && styles.actionStatusTextSmall,
            { color: statusStyle.color },
          ]}
          numberOfLines={1}
        >
          {item.status}
        </Text>
      </View>

      <Text style={[styles.actionTime, isSmall && styles.actionTimeSmall]}>
        {item.time}
      </Text>
    </TouchableOpacity>
  );
}

function getPriorityStyle(priority) {
  if (priority === 'High') {
    return {
      color: COLORS.red,
      bg: COLORS.redSoft,
      border: '#FFC9C5',
    };
  }

  if (priority === 'Medium') {
    return {
      color: COLORS.orange,
      bg: COLORS.orangeSoft,
      border: '#FFD4AD',
    };
  }

  return {
    color: COLORS.blue,
    bg: COLORS.blueSoft,
    border: '#BBD0FF',
  };
}

function DepartmentManagerBottomNavigation({ navigation, activeTab = 'Dashboard' }) {
  return (
    <View style={styles.bottomNav}>
      {bottomTabs.map(tab => {
        const active = activeTab === tab.label;

        return (
          <TouchableOpacity
            key={tab.label}
            activeOpacity={0.85}
            style={styles.bottomTab}
            onPress={() => {
              if (!active) safeNavigate(navigation, tab.route);
            }}
          >
            <Ionicons
              name={active ? tab.icon : tab.outline}
              size={active ? 27 : 26}
              color={active ? COLORS.navy : '#626A7F'}
            />

            <Text
              style={[styles.bottomLabel, active && styles.bottomLabelActive]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.72}
            >
              {tab.label}
            </Text>

            {active ? <View style={styles.bottomActiveLine} /> : null}
          </TouchableOpacity>
        );
      })}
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
    paddingTop: Platform.OS === 'android' ? 6 : 0,
  },

  header: {
    minHeight: 70,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  logoWrap: {
    flex: 1,
    height: 68,
    justifyContent: 'center',
  },

  logo: {
    width: 178,
    height: 45,
  },

  notificationButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },

  notificationBadge: {
    position: 'absolute',
    top: 3,
    right: 1,
    minWidth: 23,
    height: 23,
    borderRadius: 12,
    backgroundColor: COLORS.navy,
    borderWidth: 2.5,
    borderColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },

  notificationBadgeText: {
    color: COLORS.white,
    fontSize: 12,
    lineHeight: 15,
    fontWeight: '900',
  },

  titleBlock: {
    paddingTop: 18,
  },

  pageTitle: {
    color: COLORS.navy,
    fontSize: 32,
    lineHeight: 38,
    fontWeight: '900',
    letterSpacing: -0.5,
  },

  pageTitleSmall: {
    fontSize: 27,
    lineHeight: 33,
  },

  rolePill: {
    marginTop: 8,
    alignSelf: 'flex-start',
    minHeight: 31,
    borderRadius: 8,
    backgroundColor: COLORS.navy,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  rolePillText: {
    color: COLORS.white,
    fontSize: 13.5,
    fontWeight: '900',
  },

  subtitle: {
    marginTop: 11,
    color: COLORS.muted,
    fontSize: 15,
    lineHeight: 21,
    fontWeight: '600',
  },

  subtitleSmall: {
    fontSize: 13,
    lineHeight: 18,
  },

  statsGrid: {
    marginTop: 18,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  statCard: {
    minHeight: 134,
    borderRadius: 15,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 6,
    paddingVertical: 13,
    marginBottom: 10,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOW,
  },

  statCardTwoColumn: {
    minHeight: 136,
    paddingHorizontal: 10,
  },

  statIconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },

  statIconCircleSmall: {
    width: 46,
    height: 46,
    borderRadius: 23,
  },

  statTitle: {
    marginTop: 12,
    minHeight: 32,
    color: COLORS.text,
    fontSize: 12.2,
    lineHeight: 16,
    fontWeight: '900',
    textAlign: 'center',
  },

  statTitleSmall: {
    fontSize: 11,
    lineHeight: 14,
  },

  statTitleTwoColumn: {
    fontSize: 13.5,
    lineHeight: 17,
  },

  statValue: {
    marginTop: 4,
    color: COLORS.navy,
    fontSize: 31,
    lineHeight: 36,
    fontWeight: '900',
    textAlign: 'center',
  },

  statValueSmall: {
    fontSize: 26,
    lineHeight: 31,
  },

  statValueTwoColumn: {
    fontSize: 33,
    lineHeight: 38,
  },

  statSubRow: {
    marginTop: 7,
    minHeight: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  statDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },

  statSubtitle: {
    fontSize: 11.2,
    lineHeight: 15,
    fontWeight: '800',
    textAlign: 'center',
  },

  statSubtitleSmall: {
    fontSize: 10,
  },

  largeCard: {
    marginTop: 14,
    borderRadius: 17,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 12,
    paddingTop: 14,
    paddingBottom: 4,
    ...SHADOW,
  },

  sectionHeaderRow: {
    minHeight: 35,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  sectionTitle: {
    flex: 1,
    color: COLORS.navy,
    fontSize: 19,
    lineHeight: 24,
    fontWeight: '900',
  },

  sectionTitleSmall: {
    fontSize: 16.5,
    lineHeight: 21,
  },

  viewAllButton: {
    minHeight: 31,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 10,
  },

  viewAllText: {
    color: COLORS.blue,
    fontSize: 13,
    fontWeight: '900',
    marginRight: 3,
  },

  reviewRow: {
    minHeight: 88,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
    flexDirection: 'row',
    alignItems: 'center',
  },

  noBorder: {
    borderBottomWidth: 0,
  },

  reviewIconCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  reviewTextBox: {
    flex: 1,
    minWidth: 0,
    paddingRight: 8,
  },

  reviewTitle: {
    color: COLORS.text,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '900',
  },

  reviewTitleSmall: {
    fontSize: 13,
    lineHeight: 17,
  },

  reviewSubtitle: {
    marginTop: 4,
    color: COLORS.mutedDark,
    fontSize: 12.5,
    lineHeight: 16,
    fontWeight: '600',
  },

  reviewSubtitleSmall: {
    fontSize: 11,
  },

  reviewMeta: {
    marginTop: 7,
    color: COLORS.muted,
    fontSize: 11.5,
    lineHeight: 15,
    fontWeight: '700',
  },

  reviewMetaSmall: {
    fontSize: 10,
  },

  reviewRight: {
    width: 86,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 4,
  },

  priorityPill: {
    minWidth: 68,
    minHeight: 28,
    borderRadius: 7,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },

  priorityText: {
    fontSize: 11.2,
    lineHeight: 14,
    fontWeight: '900',
  },

  priorityTextSmall: {
    fontSize: 9.8,
  },

  dueText: {
    marginTop: 8,
    fontSize: 12.2,
    lineHeight: 15,
    fontWeight: '800',
    textAlign: 'center',
  },

  dueTextSmall: {
    fontSize: 10.5,
  },

  actionsCard: {
    marginTop: 15,
    borderRadius: 17,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 12,
    paddingTop: 14,
    paddingBottom: 14,
    ...SHADOW,
  },

  actionList: {
    marginTop: 9,
  },

  actionRow: {
    minHeight: 54,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
    flexDirection: 'row',
    alignItems: 'center',
  },

  actionTitle: {
    flex: 1,
    minWidth: 0,
    marginLeft: 10,
    paddingRight: 8,
    color: COLORS.text,
    fontSize: 13.5,
    lineHeight: 18,
    fontWeight: '800',
  },

  actionTitleSmall: {
    fontSize: 11.8,
  },

  actionStatusPill: {
    minWidth: 78,
    minHeight: 28,
    borderRadius: 7,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
    marginRight: 8,
  },

  actionStatusText: {
    fontSize: 10.8,
    fontWeight: '900',
  },

  actionStatusTextSmall: {
    fontSize: 9.4,
  },

  actionTime: {
    width: 57,
    color: COLORS.muted,
    fontSize: 11.5,
    lineHeight: 15,
    fontWeight: '700',
    textAlign: 'right',
  },

  actionTimeSmall: {
    width: 47,
    fontSize: 10,
  },

  allActionsButton: {
    marginTop: 8,
    alignSelf: 'flex-start',
    minHeight: 30,
    flexDirection: 'row',
    alignItems: 'center',
  },

  allActionsText: {
    color: COLORS.blue,
    fontSize: 15,
    fontWeight: '900',
    marginRight: 6,
  },

  bottomNav: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: Platform.OS === 'ios' ? 86 : 74,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 7,
    paddingBottom: Platform.OS === 'ios' ? 17 : 7,
    shadowColor: '#0B1F3D',
    shadowOpacity: 0.12,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: -5 },
    elevation: 14,
  },

  bottomTab: {
    flex: 1,
    minWidth: 0,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },

  bottomLabel: {
    marginTop: 4,
    color: '#626A7F',
    fontSize: 10.5,
    lineHeight: 13,
    fontWeight: '700',
  },

  bottomLabelActive: {
    color: COLORS.navy,
    fontWeight: '900',
  },

  bottomActiveLine: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? -10 : -3,
    width: 50,
    height: 4,
    borderRadius: 10,
    backgroundColor: COLORS.navy,
  },
});