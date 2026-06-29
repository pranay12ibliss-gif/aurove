

import React, { useMemo, useState } from 'react';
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
  gray: '#7A8194',
  graySoft: '#F2F4F7',
};

const SHADOW = {
  shadowColor: '#0B1F3D',
  shadowOpacity: 0.08,
  shadowRadius: 10,
  shadowOffset: { width: 0, height: 5 },
  elevation: 4,
};

const stats = [
  {
    title: 'Open Items',
    value: '18',
    subtitle: '5 High Priority',
    icon: 'document-text-outline',
    color: COLORS.blue,
    bg: COLORS.blueSoft,
    type: 'dangerDot',
  },
  {
    title: 'In Progress',
    value: '12',
    subtitle: 'Across teams',
    icon: 'time-outline',
    color: COLORS.orange,
    bg: COLORS.orangeSoft,
    type: 'plain',
  },
  {
    title: 'Resolved',
    value: '36',
    subtitle: '18% vs last week',
    icon: 'checkmark-circle-outline',
    color: COLORS.green,
    bg: COLORS.greenSoft,
    type: 'up',
  },
  {
    title: 'Escalated',
    value: '5',
    subtitle: '2 High Priority',
    icon: 'alert-circle-outline',
    color: COLORS.red,
    bg: COLORS.redSoft,
    type: 'dangerDot',
  },
];

const filters = ['All', 'Sales', 'CRM', 'Operations', 'Telecalling'];

const coordinationItems = [
  {
    id: '1',
    title: 'Sales–CRM Lead Handoff',
    from: 'Sales',
    to: 'CRM',
    due: 'May 17, 2025',
    status: 'In Progress',
    priority: 'High',
    icon: 'people-outline',
    color: COLORS.blue,
    bg: COLORS.blueSoft,
    owner: 'Neha Sharma',
    teams: 'Sales, CRM',
  },
  {
    id: '2',
    title: 'Operations Site Visit Support',
    from: 'Operations',
    to: 'Sales',
    due: 'May 18, 2025',
    status: 'In Progress',
    priority: 'Medium',
    icon: 'business-outline',
    color: COLORS.green,
    bg: COLORS.greenSoft,
    owner: 'Rahul Singh',
    teams: 'Operations, Sales',
  },
  {
    id: '3',
    title: 'Marketing Material Request',
    from: 'Marketing',
    to: 'Sales',
    due: 'May 19, 2025',
    status: 'Open',
    priority: 'Low',
    icon: 'megaphone-outline',
    color: COLORS.purple,
    bg: COLORS.purpleSoft,
    owner: 'Priya Sethi',
    teams: 'Marketing, Sales',
  },
  {
    id: '4',
    title: 'Telecaller Follow-up Sync',
    from: 'Telecalling',
    to: 'CRM',
    due: 'May 20, 2025',
    status: 'In Progress',
    priority: 'Medium',
    icon: 'headset-outline',
    color: COLORS.orange,
    bg: COLORS.orangeSoft,
    owner: 'Karan Patel',
    teams: 'Telecalling, CRM',
  },
  {
    id: '5',
    title: 'Customer Visit Scheduling',
    from: 'Sales',
    to: 'Operations',
    due: 'May 21, 2025',
    status: 'Open',
    priority: 'Low',
    icon: 'calendar-outline',
    color: COLORS.teal,
    bg: COLORS.tealSoft,
    owner: 'Amit Verma',
    teams: 'Sales, Operations',
  },
];

const taskBreakdown = [
  {
    title: 'Share qualified lead details',
    status: 'Completed',
    icon: 'document-text-outline',
    color: COLORS.blue,
    bg: COLORS.blueSoft,
  },
  {
    title: 'Validate lead and assign to CRM',
    status: 'In Progress',
    icon: 'people-outline',
    color: COLORS.blue,
    bg: COLORS.blueSoft,
  },
  {
    title: 'Update lead status in CRM system',
    status: 'Pending',
    icon: 'bar-chart-outline',
    color: COLORS.blue,
    bg: COLORS.blueSoft,
  },
  {
    title: 'Confirm handoff to Sales team',
    status: 'Not Started',
    icon: 'checkmark-circle-outline',
    color: COLORS.blue,
    bg: COLORS.blueSoft,
  },
];

const timeline = [
  {
    title: 'Submitted',
    date: 'May 15, 2025',
    time: '10:15 AM',
    name: 'Amit Verma',
    status: 'done',
  },
  {
    title: 'Assigned',
    date: 'May 15, 2025',
    time: '11:00 AM',
    name: 'Neha Sharma',
    status: 'done',
  },
  {
    title: 'In Progress',
    date: 'May 16, 2025',
    time: '09:30 AM',
    name: 'Neha Sharma',
    status: 'active',
  },
  {
    title: 'Resolved',
    date: '—',
    time: '',
    name: '—',
    status: 'pending',
  },
];

const comments = [
  {
    initials: 'RS',
    name: 'Rahul Singh',
    time: 'May 16, 2025 10:20 AM',
    text: 'Lead details validated. Assigned to CRM successfully.',
    color: COLORS.teal,
    bg: COLORS.tealSoft,
  },
  {
    initials: 'PS',
    name: 'Priya Sethi',
    time: 'May 16, 2025 11:45 AM',
    text: 'CRM updated. Waiting for Sales team confirmation.',
    color: COLORS.purple,
    bg: COLORS.purpleSoft,
  },
];

const linkedReports = [
  {
    title: 'Lead Handoff Summary.pdf',
    meta: 'PDF • 245 KB',
    icon: 'document-text-outline',
    color: COLORS.blue,
    bg: COLORS.blueSoft,
  },
  {
    title: 'CRM Lead Status Tracker.xlsx',
    meta: 'XLSX • 118 KB',
    icon: 'file-tray-full-outline',
    color: COLORS.green,
    bg: COLORS.greenSoft,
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

function safeGoBack(navigation) {
  if (navigation?.canGoBack?.()) {
    navigation.goBack();
    return;
  }

  safeNavigate(navigation, 'DepartmentCoordination');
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

export default function DepartmentCoordinationScreen({ navigation }) {
  const { width } = useWindowDimensions();
  const { isSmall, pagePadding, contentWidth, gap, useTwoColumns } =
    useMobileLayout(width);

  const [activeFilter, setActiveFilter] = useState('All');

  const statWidth = useMemo(() => {
    if (useTwoColumns) {
      return Math.floor((contentWidth - gap) / 2);
    }

    return Math.floor((contentWidth - gap * 3) / 4);
  }, [contentWidth, gap, useTwoColumns]);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'All') return coordinationItems;

    return coordinationItems.filter(
      item => item.from === activeFilter || item.to === activeFilter,
    );
  }, [activeFilter]);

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
              minimumFontScale={0.78}
            >
              Coordination Reports
            </Text>

            <Text style={[styles.subtitle, isSmall && styles.subtitleSmall]}>
              Manage cross-functional coordination updates and issue tracking.
            </Text>
          </View>

          <View style={styles.statsGrid}>
            {stats.map((item, index) => {
              const marginRight = useTwoColumns
                ? index % 2 === 0
                  ? gap
                  : 0
                : index === stats.length - 1
                  ? 0
                  : gap;

              return (
                <StatCard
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

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            bounces={false}
            style={styles.filtersScroll}
            contentContainerStyle={styles.filtersRow}
          >
            {filters.map(item => {
              const active = activeFilter === item;

              return (
                <TouchableOpacity
                  key={item}
                  activeOpacity={0.86}
                  style={[
                    styles.filterPill,
                    active && styles.filterPillActive,
                    isSmall && styles.filterPillSmall,
                  ]}
                  onPress={() => setActiveFilter(item)}
                >
                  <Text
                    style={[
                      styles.filterText,
                      active && styles.filterTextActive,
                      isSmall && styles.filterTextSmall,
                    ]}
                    numberOfLines={1}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <View style={styles.coordinationList}>
            {filteredItems.map(item => (
              <CoordinationCard
                key={item.id}
                item={item}
                isSmall={isSmall}
                onPress={() =>
                  safeNavigate(navigation, 'DepartmentCoordinationDetails', {
                    coordination: item,
                  })
                }
              />
            ))}
          </View>
        </ScrollView>

        <DepartmentManagerBottomNavigation
          navigation={navigation}
          activeTab="Coordination"
        />
      </View>
    </SafeAreaView>
  );
}

export function DepartmentCoordinationDetailsScreen({ navigation, route }) {
  const { width } = useWindowDimensions();
  const { isSmall, isMedium, pagePadding } = useMobileLayout(width);

  const coordination = route?.params?.coordination || coordinationItems[0];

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
          <Header navigation={navigation} pagePadding={pagePadding} showBack />

          <View style={styles.titleBlock}>
            <Text
              style={[styles.pageTitle, isSmall && styles.pageTitleSmall]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.78}
            >
              Coordination Detail
            </Text>

            <Text style={[styles.subtitle, isSmall && styles.subtitleSmall]}>
              Cross-functional task tracking.
            </Text>
          </View>

          <CoordinationHeroCard
            item={coordination}
            isSmall={isSmall}
            isMedium={isMedium}
          />

          <Text style={[styles.sectionTitle, isSmall && styles.sectionTitleSmall]}>
            Task Breakdown
          </Text>

          <View style={styles.taskCard}>
            {taskBreakdown.map((item, index) => (
              <TaskRow
                key={item.title}
                item={item}
                isLast={index === taskBreakdown.length - 1}
                isSmall={isSmall}
              />
            ))}
          </View>

          <View style={[styles.detailGrid, isMedium && styles.detailGridSingle]}>
            <TimelineCard isSmall={isSmall} isMedium={isMedium} />

            <View
              style={[
                styles.rightDetailColumn,
                isMedium && styles.rightDetailColumnSingle,
              ]}
            >
              <CommentsCard isSmall={isSmall} />
              <LinkedReportsCard isSmall={isSmall} />
            </View>
          </View>

          <View style={[styles.actionRow, isSmall && styles.actionRowStack]}>
            <TouchableOpacity
              activeOpacity={0.88}
              style={[
                styles.secondaryButton,
                isSmall && styles.secondaryButtonStack,
              ]}
              onPress={() =>
                safeNavigate(navigation, 'DepartmentAddCoordinationNote', {
                  coordination,
                })
              }
            >
              <Ionicons name="chatbox-outline" size={22} color={COLORS.navy} />
              <Text style={styles.secondaryButtonText}>Add Note</Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.88}
              style={[styles.primaryButton, isSmall && styles.primaryButtonStack]}
              onPress={() =>
                safeNavigate(navigation, 'DepartmentMarkResolved', {
                  coordination,
                })
              }
            >
              <Ionicons
                name="checkmark-circle-outline"
                size={22}
                color={COLORS.white}
              />
              <Text style={styles.primaryButtonText}>Mark Resolved</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        <DepartmentManagerBottomNavigation
          navigation={navigation}
          activeTab="Coordination"
        />
      </View>
    </SafeAreaView>
  );
}

function Header({ navigation, pagePadding, showBack = false }) {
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
      {showBack ? (
        <TouchableOpacity
          activeOpacity={0.86}
          style={styles.headerBackButton}
          onPress={() => safeGoBack(navigation)}
        >
          <Ionicons name="arrow-back" size={29} color={COLORS.navy} />
        </TouchableOpacity>
      ) : null}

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

function StatCard({ item, width, marginRight, isSmall, useTwoColumns }) {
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
        {item.type === 'up' ? (
          <Ionicons name="arrow-up" size={13} color={COLORS.green} />
        ) : item.type === 'dangerDot' ? (
          <View style={styles.dangerDot} />
        ) : null}

        <Text
          style={[
            styles.statSubtitle,
            item.type === 'up' && styles.statSubtitleGreen,
            item.type === 'dangerDot' && styles.statSubtitleOrange,
            isSmall && styles.statSubtitleSmall,
          ]}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.75}
        >
          {item.subtitle}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

function CoordinationCard({ item, onPress, isSmall }) {
  const priorityStyle = getPriorityStyle(item.priority);
  const statusStyle = getStatusStyle(item.status);

  return (
    <TouchableOpacity
      activeOpacity={0.88}
      style={styles.coordinationCard}
      onPress={onPress}
    >
      <View style={styles.coordinationMainRow}>
        <View
          style={[
            styles.itemIconCircle,
            isSmall && styles.itemIconCircleSmall,
            { backgroundColor: item.bg },
          ]}
        >
          <Ionicons
            name={item.icon}
            size={isSmall ? 24 : 28}
            color={item.color}
          />
        </View>

        <View style={styles.itemTextBox}>
          <Text
            style={[styles.itemTitle, isSmall && styles.itemTitleSmall]}
            numberOfLines={2}
          >
            {item.title}
          </Text>

          <View style={styles.flowRow}>
            <Text style={[styles.flowText, isSmall && styles.flowTextSmall]}>
              {item.from}
            </Text>

            <Ionicons
              name="arrow-forward"
              size={16}
              color={COLORS.muted}
              style={styles.flowArrow}
            />

            <Text style={[styles.flowText, isSmall && styles.flowTextSmall]}>
              {item.to}
            </Text>
          </View>

          <View style={styles.dueRow}>
            <Ionicons
              name="calendar-outline"
              size={15}
              color={COLORS.mutedDark}
            />
            <Text
              style={[styles.dueDateText, isSmall && styles.dueDateTextSmall]}
              numberOfLines={1}
            >
              Due: {item.due}
            </Text>
          </View>
        </View>

        <Ionicons name="chevron-forward" size={22} color={COLORS.mutedDark} />
      </View>

      <View style={styles.statusPriorityRow}>
        <View
          style={[
            styles.statusPill,
            {
              backgroundColor: statusStyle.bg,
              borderColor: statusStyle.border,
            },
          ]}
        >
          <Text
            style={[
              styles.statusText,
              isSmall && styles.statusTextSmall,
              { color: statusStyle.color },
            ]}
            numberOfLines={1}
          >
            {item.status}
          </Text>
        </View>

        <View style={styles.priorityRow}>
          {item.priority === 'High' ? (
            <Ionicons name="arrow-up" size={18} color={priorityStyle.color} />
          ) : (
            <View
              style={[
                styles.priorityDot,
                { backgroundColor: priorityStyle.color },
              ]}
            />
          )}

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
      </View>
    </TouchableOpacity>
  );
}

function CoordinationHeroCard({ item, isSmall, isMedium }) {
  const statusStyle = getStatusStyle(item.status);

  const infoWidth = isMedium ? '50%' : '25%';

  return (
    <View style={styles.heroCard}>
      <View style={styles.heroTopRow}>
        <View style={[styles.heroIconCircle, { backgroundColor: COLORS.purpleSoft }]}>
          <Ionicons
            name="people"
            size={isSmall ? 28 : 32}
            color={COLORS.purple}
          />
        </View>

        <Text
          style={[styles.heroTitle, isSmall && styles.heroTitleSmall]}
          numberOfLines={2}
        >
          {item.title}
        </Text>
      </View>

      <View style={styles.heroInfoGrid}>
        <HeroInfoBlock
          label="Involved Teams"
          value={item.teams || 'Sales, CRM'}
          width={infoWidth}
          hasBorder={!isMedium}
        />

        <HeroInfoBlock
          label="Owner"
          value={item.owner || 'Neha Sharma'}
          width={infoWidth}
          hasBorder={!isMedium}
        />

        <HeroInfoBlock
          label="Due Date"
          value="May 20, 2025"
          width={infoWidth}
          hasBorder={!isMedium}
        />

        <View style={[styles.heroInfoBlock, { width: infoWidth }]}>
          <Text style={styles.heroLabel}>Status</Text>

          <View
            style={[
              styles.heroStatusPill,
              {
                backgroundColor: statusStyle.bg,
                borderColor: statusStyle.border,
              },
            ]}
          >
            <Text style={[styles.heroStatusText, { color: statusStyle.color }]}>
              {item.status}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

function HeroInfoBlock({ label, value, width, hasBorder }) {
  return (
    <View
      style={[
        styles.heroInfoBlock,
        { width },
        hasBorder && styles.heroInfoBlockBorder,
      ]}
    >
      <Text style={styles.heroLabel} numberOfLines={1}>
        {label}
      </Text>

      <Text style={styles.heroValue} numberOfLines={2}>
        {value}
      </Text>
    </View>
  );
}

function TaskRow({ item, isLast, isSmall }) {
  const statusStyle = getTaskStatusStyle(item.status);

  return (
    <TouchableOpacity
      activeOpacity={0.88}
      style={[styles.taskRow, isLast && styles.noBorder]}
    >
      <View style={[styles.taskIconCircle, { backgroundColor: item.bg }]}>
        <Ionicons
          name={item.icon}
          size={isSmall ? 18 : 20}
          color={item.color}
        />
      </View>

      <Text
        style={[styles.taskTitle, isSmall && styles.taskTitleSmall]}
        numberOfLines={2}
      >
        {item.title}
      </Text>

      <View
        style={[
          styles.taskStatusPill,
          {
            backgroundColor: statusStyle.bg,
            borderColor: statusStyle.border,
          },
        ]}
      >
        <Text
          style={[
            styles.taskStatusText,
            isSmall && styles.taskStatusTextSmall,
            { color: statusStyle.color },
          ]}
          numberOfLines={1}
        >
          {item.status}
        </Text>
      </View>

      <Ionicons name="chevron-forward" size={20} color={COLORS.mutedDark} />
    </TouchableOpacity>
  );
}

function TimelineCard({ isSmall, isMedium }) {
  return (
    <View style={[styles.timelineCard, isMedium && styles.timelineCardSingle]}>
      <Text style={[styles.cardTitle, isSmall && styles.cardTitleSmall]}>
        Timeline
      </Text>

      <View style={styles.timelineList}>
        {timeline.map((item, index) => (
          <TimelineItem
            key={item.title}
            item={item}
            isLast={index === timeline.length - 1}
            isSmall={isSmall}
          />
        ))}
      </View>
    </View>
  );
}

function TimelineItem({ item, isLast, isSmall }) {
  const done = item.status === 'done';
  const active = item.status === 'active';

  return (
    <View style={styles.timelineItem}>
      <View style={styles.timelineMarkerBox}>
        <View
          style={[
            styles.timelineCircle,
            done && styles.timelineCircleDone,
            active && styles.timelineCircleActive,
          ]}
        >
          {done ? (
            <Ionicons name="checkmark" size={16} color={COLORS.green} />
          ) : active ? (
            <View style={styles.activeTimelineDot} />
          ) : (
            <View style={styles.pendingTimelineDot} />
          )}
        </View>

        {!isLast ? <View style={styles.timelineLine} /> : null}
      </View>

      <View style={styles.timelineTextBox}>
        <Text
          style={[
            styles.timelineTitle,
            active && styles.timelineTitleActive,
            isSmall && styles.timelineTitleSmall,
          ]}
        >
          {item.title}
        </Text>

        <Text style={[styles.timelineMeta, isSmall && styles.timelineMetaSmall]}>
          {item.date} {item.time}
        </Text>

        <Text style={[styles.timelineMeta, isSmall && styles.timelineMetaSmall]}>
          {item.name}
        </Text>
      </View>
    </View>
  );
}

function CommentsCard({ isSmall }) {
  return (
    <View style={styles.commentsCard}>
      <Text style={[styles.cardTitle, isSmall && styles.cardTitleSmall]}>
        Comments
      </Text>

      {comments.map((item, index) => (
        <View
          key={item.name}
          style={[
            styles.commentRow,
            index === comments.length - 1 && styles.noBorder,
          ]}
        >
          <View style={[styles.commentAvatar, { backgroundColor: item.bg }]}>
            <Text style={[styles.commentAvatarText, { color: item.color }]}>
              {item.initials}
            </Text>
          </View>

          <View style={styles.commentTextBox}>
            <View style={styles.commentHeaderRow}>
              <Text
                style={[styles.commentName, isSmall && styles.commentNameSmall]}
                numberOfLines={1}
              >
                {item.name}
              </Text>

              <Text
                style={[styles.commentTime, isSmall && styles.commentTimeSmall]}
                numberOfLines={1}
              >
                {item.time}
              </Text>
            </View>

            <Text
              style={[styles.commentText, isSmall && styles.commentTextSmall]}
              numberOfLines={3}
            >
              {item.text}
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
}

function LinkedReportsCard({ isSmall }) {
  return (
    <View style={styles.linkedCard}>
      <Text style={[styles.cardTitle, isSmall && styles.cardTitleSmall]}>
        Linked Reports
      </Text>

      {linkedReports.map(item => (
        <TouchableOpacity
          key={item.title}
          activeOpacity={0.88}
          style={styles.linkedReportRow}
        >
          <View style={[styles.linkedIconCircle, { backgroundColor: item.bg }]}>
            <Ionicons
              name={item.icon}
              size={isSmall ? 19 : 21}
              color={item.color}
            />
          </View>

          <View style={styles.linkedTextBox}>
            <Text
              style={[styles.linkedTitle, isSmall && styles.linkedTitleSmall]}
              numberOfLines={1}
            >
              {item.title}
            </Text>

            <Text style={[styles.linkedMeta, isSmall && styles.linkedMetaSmall]}>
              {item.meta}
            </Text>
          </View>

          <Ionicons name="download-outline" size={22} color={COLORS.mutedDark} />
        </TouchableOpacity>
      ))}
    </View>
  );
}

function getStatusStyle(status) {
  if (status === 'Open') {
    return {
      color: COLORS.teal,
      bg: COLORS.tealSoft,
      border: '#B3E9E4',
    };
  }

  if (status === 'Completed') {
    return {
      color: COLORS.green,
      bg: COLORS.greenSoft,
      border: '#BFE9C6',
    };
  }

  return {
    color: COLORS.blue,
    bg: COLORS.blueSoft,
    border: '#BBD0FF',
  };
}

function getPriorityStyle(priority) {
  if (priority === 'High') {
    return {
      color: COLORS.red,
    };
  }

  if (priority === 'Medium') {
    return {
      color: COLORS.orange,
    };
  }

  return {
    color: COLORS.teal,
  };
}

function getTaskStatusStyle(status) {
  if (status === 'Completed') {
    return {
      color: COLORS.green,
      bg: COLORS.greenSoft,
      border: '#BFE9C6',
    };
  }

  if (status === 'In Progress') {
    return {
      color: COLORS.blue,
      bg: COLORS.blueSoft,
      border: '#BBD0FF',
    };
  }

  if (status === 'Pending') {
    return {
      color: COLORS.orange,
      bg: COLORS.orangeSoft,
      border: '#FFD4AD',
    };
  }

  return {
    color: COLORS.gray,
    bg: COLORS.graySoft,
    border: '#D0D5DD',
  };
}

function DepartmentManagerBottomNavigation({ navigation, activeTab = 'Coordination' }) {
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
  },

  headerBackButton: {
    width: 44,
    height: 54,
    alignItems: 'flex-start',
    justifyContent: 'center',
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
    fontSize: 31,
    lineHeight: 37,
    fontWeight: '900',
    letterSpacing: -0.5,
  },

  pageTitleSmall: {
    fontSize: 25,
    lineHeight: 31,
  },

  subtitle: {
    marginTop: 8,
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
    marginTop: 22,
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
    minHeight: 17,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  statSubtitle: {
    marginLeft: 4,
    color: COLORS.muted,
    fontSize: 11.5,
    lineHeight: 15,
    fontWeight: '700',
  },

  statSubtitleSmall: {
    fontSize: 10,
  },

  statSubtitleGreen: {
    color: COLORS.green,
    fontWeight: '900',
  },

  statSubtitleOrange: {
    color: COLORS.orange,
    fontWeight: '900',
  },

  dangerDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.orange,
  },

  filtersScroll: {
    marginTop: 18,
  },

  filtersRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 4,
  },

  filterPill: {
    height: 39,
    minWidth: 92,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  filterPillSmall: {
    height: 36,
    minWidth: 78,
    paddingHorizontal: 12,
  },

  filterPillActive: {
    backgroundColor: COLORS.navy,
    borderColor: COLORS.navy,
  },

  filterText: {
    color: COLORS.text,
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '800',
  },

  filterTextSmall: {
    fontSize: 12.5,
  },

  filterTextActive: {
    color: COLORS.white,
    fontWeight: '900',
  },

  coordinationList: {
    marginTop: 16,
  },

  coordinationCard: {
    borderRadius: 17,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 13,
    paddingVertical: 13,
    marginBottom: 12,
    ...SHADOW,
  },

  coordinationMainRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  itemIconCircle: {
    width: 62,
    height: 62,
    borderRadius: 31,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },

  itemIconCircleSmall: {
    width: 54,
    height: 54,
    borderRadius: 27,
    marginRight: 11,
  },

  itemTextBox: {
    flex: 1,
    minWidth: 0,
    paddingRight: 8,
  },

  itemTitle: {
    color: COLORS.navy,
    fontSize: 17.5,
    lineHeight: 22,
    fontWeight: '900',
  },

  itemTitleSmall: {
    fontSize: 15,
    lineHeight: 19,
  },

  flowRow: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },

  flowText: {
    color: COLORS.mutedDark,
    fontSize: 13.5,
    lineHeight: 17,
    fontWeight: '700',
  },

  flowTextSmall: {
    fontSize: 12,
  },

  flowArrow: {
    marginHorizontal: 9,
  },

  dueRow: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },

  dueDateText: {
    flex: 1,
    marginLeft: 7,
    color: COLORS.mutedDark,
    fontSize: 12.5,
    lineHeight: 16,
    fontWeight: '700',
  },

  dueDateTextSmall: {
    fontSize: 11.2,
  },

  statusPriorityRow: {
    marginTop: 13,
    paddingLeft: 75,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  statusPill: {
    minHeight: 29,
    minWidth: 86,
    borderRadius: 7,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },

  statusText: {
    fontSize: 11.4,
    lineHeight: 15,
    fontWeight: '900',
  },

  statusTextSmall: {
    fontSize: 10,
  },

  priorityRow: {
    minHeight: 22,
    flexDirection: 'row',
    alignItems: 'center',
  },

  priorityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },

  priorityText: {
    fontSize: 12.7,
    lineHeight: 17,
    fontWeight: '800',
  },

  priorityTextSmall: {
    fontSize: 11.2,
  },

  heroCard: {
    marginTop: 20,
    borderRadius: 17,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 15,
    paddingVertical: 16,
    ...SHADOW,
  },

  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  heroIconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },

  heroTitle: {
    flex: 1,
    color: COLORS.navy,
    fontSize: 21,
    lineHeight: 27,
    fontWeight: '900',
  },

  heroTitleSmall: {
    fontSize: 17,
    lineHeight: 22,
  },

  heroInfoGrid: {
    marginTop: 20,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  heroInfoBlock: {
    minHeight: 66,
    paddingRight: 10,
    paddingBottom: 10,
  },

  heroInfoBlockBorder: {
    borderRightWidth: 1,
    borderRightColor: COLORS.line,
    paddingLeft: 8,
  },

  heroLabel: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 15,
    fontWeight: '700',
  },

  heroValue: {
    marginTop: 8,
    color: COLORS.text,
    fontSize: 13.5,
    lineHeight: 18,
    fontWeight: '900',
  },

  heroStatusPill: {
    marginTop: 8,
    alignSelf: 'flex-start',
    minHeight: 31,
    borderRadius: 7,
    borderWidth: 1,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  heroStatusText: {
    fontSize: 12.5,
    fontWeight: '900',
  },

  sectionTitle: {
    marginTop: 20,
    color: COLORS.navy,
    fontSize: 19,
    lineHeight: 24,
    fontWeight: '900',
  },

  sectionTitleSmall: {
    fontSize: 16.5,
    lineHeight: 21,
  },

  taskCard: {
    marginTop: 10,
    borderRadius: 17,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 12,
    paddingVertical: 4,
    ...SHADOW,
  },

  taskRow: {
    minHeight: 62,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
    flexDirection: 'row',
    alignItems: 'center',
  },

  taskIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },

  taskTitle: {
    flex: 1,
    minWidth: 0,
    color: COLORS.text,
    fontSize: 13.5,
    lineHeight: 18,
    fontWeight: '900',
    paddingRight: 8,
  },

  taskTitleSmall: {
    fontSize: 12,
    lineHeight: 16,
  },

  taskStatusPill: {
    minHeight: 29,
    minWidth: 86,
    borderRadius: 7,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
    marginRight: 8,
  },

  taskStatusText: {
    fontSize: 11.2,
    lineHeight: 15,
    fontWeight: '900',
  },

  taskStatusTextSmall: {
    fontSize: 9.6,
  },

  noBorder: {
    borderBottomWidth: 0,
  },

  detailGrid: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  detailGridSingle: {
    flexDirection: 'column',
  },

  timelineCard: {
    flex: 1,
    minWidth: 0,
    borderRadius: 17,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 14,
    paddingTop: 16,
    paddingBottom: 14,
    marginRight: 12,
    ...SHADOW,
  },

  timelineCardSingle: {
    width: '100%',
    marginRight: 0,
  },

  rightDetailColumn: {
    flex: 1.12,
    minWidth: 0,
  },

  rightDetailColumnSingle: {
    width: '100%',
    marginTop: 16,
  },

  cardTitle: {
    color: COLORS.navy,
    fontSize: 18,
    lineHeight: 23,
    fontWeight: '900',
  },

  cardTitleSmall: {
    fontSize: 16,
    lineHeight: 20,
  },

  timelineList: {
    marginTop: 16,
  },

  timelineItem: {
    minHeight: 82,
    flexDirection: 'row',
  },

  timelineMarkerBox: {
    width: 34,
    alignItems: 'center',
  },

  timelineCircle: {
    width: 27,
    height: 27,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: COLORS.gray,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },

  timelineCircleDone: {
    borderColor: COLORS.green,
    backgroundColor: COLORS.greenSoft,
  },

  timelineCircleActive: {
    borderColor: COLORS.blue,
    backgroundColor: COLORS.blueSoft,
  },

  activeTimelineDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.blue,
  },

  pendingTimelineDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.gray,
  },

  timelineLine: {
    flex: 1,
    width: 1,
    backgroundColor: '#BFC6D4',
  },

  timelineTextBox: {
    flex: 1,
    minWidth: 0,
    paddingLeft: 12,
    paddingBottom: 14,
  },

  timelineTitle: {
    color: COLORS.text,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '900',
  },

  timelineTitleActive: {
    color: COLORS.navy,
  },

  timelineTitleSmall: {
    fontSize: 13,
    lineHeight: 17,
  },

  timelineMeta: {
    marginTop: 5,
    color: COLORS.mutedDark,
    fontSize: 12,
    lineHeight: 15,
    fontWeight: '700',
  },

  timelineMetaSmall: {
    fontSize: 10.5,
  },

  commentsCard: {
    borderRadius: 17,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 14,
    paddingTop: 16,
    paddingBottom: 6,
    ...SHADOW,
  },

  commentRow: {
    minHeight: 92,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
    flexDirection: 'row',
    paddingVertical: 13,
  },

  commentAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  commentAvatarText: {
    fontSize: 14,
    fontWeight: '900',
  },

  commentTextBox: {
    flex: 1,
    minWidth: 0,
  },

  commentHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  commentName: {
    flex: 1,
    color: COLORS.text,
    fontSize: 13.5,
    lineHeight: 18,
    fontWeight: '900',
  },

  commentNameSmall: {
    fontSize: 12,
  },

  commentTime: {
    color: COLORS.muted,
    fontSize: 10.5,
    lineHeight: 14,
    fontWeight: '700',
    marginLeft: 8,
  },

  commentTimeSmall: {
    fontSize: 9.3,
  },

  commentText: {
    marginTop: 6,
    color: COLORS.mutedDark,
    fontSize: 12.5,
    lineHeight: 17,
    fontWeight: '600',
  },

  commentTextSmall: {
    fontSize: 11,
    lineHeight: 15,
  },

  linkedCard: {
    marginTop: 16,
    borderRadius: 17,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 14,
    paddingTop: 16,
    paddingBottom: 12,
    ...SHADOW,
  },

  linkedReportRow: {
    minHeight: 55,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: '#FBFDFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    marginTop: 10,
  },

  linkedIconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  linkedTextBox: {
    flex: 1,
    minWidth: 0,
    paddingRight: 8,
  },

  linkedTitle: {
    color: COLORS.text,
    fontSize: 12.8,
    lineHeight: 16,
    fontWeight: '900',
  },

  linkedTitleSmall: {
    fontSize: 11.5,
  },

  linkedMeta: {
    marginTop: 4,
    color: COLORS.muted,
    fontSize: 11,
    fontWeight: '700',
  },

  linkedMetaSmall: {
    fontSize: 9.8,
  },

  actionRow: {
    marginTop: 18,
    flexDirection: 'row',
    alignItems: 'center',
  },

  actionRowStack: {
    flexDirection: 'column',
    alignItems: 'stretch',
  },

  secondaryButton: {
    flex: 1,
    height: 52,
    borderRadius: 13,
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.navy,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  secondaryButtonStack: {
    flex: 0,
    marginRight: 0,
    marginBottom: 10,
  },

  secondaryButtonText: {
    marginLeft: 8,
    color: COLORS.navy,
    fontSize: 15,
    fontWeight: '900',
  },

  primaryButton: {
    flex: 1,
    height: 52,
    borderRadius: 13,
    backgroundColor: COLORS.navy,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  primaryButtonStack: {
    flex: 0,
  },

  primaryButtonText: {
    marginLeft: 8,
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '900',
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