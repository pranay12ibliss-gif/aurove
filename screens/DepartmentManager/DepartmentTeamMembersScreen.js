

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
  TextInput,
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
};

const SHADOW = {
  shadowColor: '#0B1F3D',
  shadowOpacity: 0.08,
  shadowRadius: 10,
  shadowOffset: { width: 0, height: 5 },
  elevation: 4,
};

const filterTabs = [
  { label: 'All', value: 'All', dot: null },
  { label: 'Active', value: 'Active', dot: COLORS.green },
  { label: 'On Field', value: 'On Field', dot: COLORS.purple },
  { label: 'Remote', value: 'Remote', dot: COLORS.blue },
];

const stats = [
  {
    title: 'Total Members',
    value: '28',
    subtitle: '',
    icon: 'people-outline',
    color: COLORS.blue,
    bg: COLORS.blueSoft,
  },
  {
    title: 'Active Today',
    value: '22',
    subtitle: '79% of total',
    icon: 'checkmark-circle-outline',
    color: COLORS.green,
    bg: COLORS.greenSoft,
  },
  {
    title: 'Pending Reviews',
    value: '12',
    subtitle: 'This week',
    icon: 'clipboard-outline',
    color: COLORS.orange,
    bg: COLORS.orangeSoft,
  },
  {
    title: 'Avg. Score',
    value: '86%',
    subtitle: 'Team Average',
    icon: 'star-outline',
    color: COLORS.purple,
    bg: COLORS.purpleSoft,
  },
];

const teamMembers = [
  {
    id: '1',
    name: 'Amit Verma',
    role: 'Sales Executive',
    initials: 'AV',
    status: 'Active',
    score: '92%',
    color: COLORS.blue,
    bg: COLORS.blueSoft,
    employeeId: 'EMP-2024-1184',
    department: 'Sales Support',
  },
  {
    id: '2',
    name: 'Rahul Singh',
    role: 'Site Engineer',
    initials: 'RS',
    status: 'Active',
    score: '88%',
    color: COLORS.green,
    bg: COLORS.greenSoft,
    employeeId: 'EMP-2024-1185',
    department: 'Site Operations',
  },
  {
    id: '3',
    name: 'Neha Sharma',
    role: 'CRM Executive',
    initials: 'NS',
    status: 'On Field',
    score: '85%',
    color: COLORS.orange,
    bg: COLORS.orangeSoft,
    employeeId: 'EMP-2024-1187',
    department: 'CRM & Coordination',
  },
  {
    id: '4',
    name: 'Priya Reddy',
    role: 'Project Coordinator',
    initials: 'PR',
    status: 'Remote',
    score: '83%',
    color: COLORS.purple,
    bg: COLORS.purpleSoft,
    employeeId: 'EMP-2024-1188',
    department: 'Project Coordination',
  },
  {
    id: '5',
    name: 'Kiran Patel',
    role: 'Sales Executive',
    initials: 'KP',
    status: 'Active',
    score: '81%',
    color: COLORS.teal,
    bg: COLORS.tealSoft,
    employeeId: 'EMP-2024-1189',
    department: 'Sales Support',
  },
];

const performanceSummary = [
  {
    title: 'Task Completion',
    value: '88%',
    change: '6%',
    suffix: 'vs last month',
    icon: 'clipboard-outline',
    color: COLORS.blue,
    bg: COLORS.blueSoft,
  },
  {
    title: 'Review Score',
    value: '4.6 / 5',
    change: '0.4',
    suffix: 'vs last month',
    icon: 'star-outline',
    color: COLORS.green,
    bg: COLORS.greenSoft,
  },
  {
    title: 'Coordination Score',
    value: '4.3 / 5',
    change: '0.3',
    suffix: 'vs last month',
    icon: 'people-outline',
    color: COLORS.orange,
    bg: COLORS.orangeSoft,
  },
  {
    title: 'Attendance',
    value: '96%',
    change: '4%',
    suffix: 'vs last month',
    icon: 'calendar-outline',
    color: COLORS.teal,
    bg: COLORS.tealSoft,
  },
];

const recentActivities = [
  {
    title: 'Monthly CRM Report – April 2025',
    subtitle: 'Report submitted',
    status: 'Completed',
    date: 'May 14, 2025',
    icon: 'document-text-outline',
    color: COLORS.blue,
    bg: COLORS.blueSoft,
  },
  {
    title: 'Client Coordination – Follow-up',
    subtitle: 'Coordinated with 3 clients',
    status: 'In Progress',
    date: 'May 13, 2025',
    icon: 'people-outline',
    color: COLORS.green,
    bg: COLORS.greenSoft,
  },
  {
    title: 'Lead Tracking Update',
    subtitle: 'Updated lead status in CRM',
    status: 'Completed',
    date: 'May 12, 2025',
    icon: 'clipboard-outline',
    color: COLORS.orange,
    bg: COLORS.orangeSoft,
  },
];

const assignedReports = [
  {
    title: 'April 2025 – Performance Report.pdf',
    type: 'PDF',
    size: '1.2 MB',
    date: 'May 14, 2025',
    icon: 'document-text-outline',
    color: COLORS.blue,
    bg: COLORS.blueSoft,
  },
  {
    title: 'Client Coordination Summary – April.xlsx',
    type: 'XLSX',
    size: '842 KB',
    date: 'May 13, 2025',
    icon: 'file-tray-full-outline',
    color: COLORS.green,
    bg: COLORS.greenSoft,
  },
  {
    title: 'CRM Analysis – April.pptx',
    type: 'PPTX',
    size: '2.1 MB',
    date: 'May 10, 2025',
    icon: 'document-attach-outline',
    color: COLORS.orange,
    bg: COLORS.orangeSoft,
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

  safeNavigate(navigation, 'DepartmentTeamMembers');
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

export default function DepartmentTeamMembersScreen({ navigation }) {
  const { width } = useWindowDimensions();
  const { isSmall, pagePadding, contentWidth, gap, useTwoColumns } =
    useMobileLayout(width);

  const [activeFilter, setActiveFilter] = useState('All');
  const [searchText, setSearchText] = useState('');

  const statWidth = useMemo(() => {
    if (useTwoColumns) {
      return Math.floor((contentWidth - gap) / 2);
    }

    return Math.floor((contentWidth - gap * 3) / 4);
  }, [contentWidth, gap, useTwoColumns]);

  const filteredMembers = useMemo(() => {
    let list = [...teamMembers];

    if (activeFilter !== 'All') {
      list = list.filter(item => item.status === activeFilter);
    }

    if (searchText.trim()) {
      const query = searchText.trim().toLowerCase();

      list = list.filter(
        item =>
          item.name.toLowerCase().includes(query) ||
          item.role.toLowerCase().includes(query) ||
          item.status.toLowerCase().includes(query),
      );
    }

    return list;
  }, [activeFilter, searchText]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <View style={styles.screen}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          bounces={false}
          keyboardShouldPersistTaps="handled"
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
              Team Members
            </Text>

            <Text style={[styles.subtitle, isSmall && styles.subtitleSmall]}>
              View team data, department roles and performance status.
            </Text>
          </View>

          <View style={styles.searchRow}>
            <View style={styles.searchBox}>
              <Ionicons
                name="search-outline"
                size={isSmall ? 22 : 25}
                color={COLORS.muted}
              />

              <TextInput
                value={searchText}
                onChangeText={setSearchText}
                placeholder="Search team members..."
                placeholderTextColor="#98A2B3"
                style={[styles.searchInput, isSmall && styles.searchInputSmall]}
                returnKeyType="search"
              />

              {searchText ? (
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => setSearchText('')}
                  style={styles.clearButton}
                >
                  <Ionicons name="close-circle" size={18} color={COLORS.muted} />
                </TouchableOpacity>
              ) : null}
            </View>

            <TouchableOpacity
              activeOpacity={0.86}
              style={styles.filterButton}
              onPress={() => setActiveFilter('All')}
            >
              <Ionicons name="filter-outline" size={25} color={COLORS.mutedDark} />
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            bounces={false}
            style={styles.filtersScroll}
            contentContainerStyle={styles.filtersRow}
          >
            {filterTabs.map(tab => {
              const active = activeFilter === tab.value;

              return (
                <TouchableOpacity
                  key={tab.value}
                  activeOpacity={0.86}
                  style={[
                    styles.filterPill,
                    active && styles.filterPillActive,
                    isSmall && styles.filterPillSmall,
                  ]}
                  onPress={() => setActiveFilter(tab.value)}
                >
                  {tab.dot ? (
                    <View
                      style={[
                        styles.filterDot,
                        {
                          backgroundColor: active ? COLORS.white : tab.dot,
                        },
                      ]}
                    />
                  ) : null}

                  <Text
                    style={[
                      styles.filterText,
                      active && styles.filterTextActive,
                      isSmall && styles.filterTextSmall,
                    ]}
                    numberOfLines={1}
                  >
                    {tab.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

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

          <View style={styles.membersCard}>
            {filteredMembers.length > 0 ? (
              filteredMembers.map((item, index) => (
                <MemberRow
                  key={item.id}
                  item={item}
                  isSmall={isSmall}
                  isLast={index === filteredMembers.length - 1}
                  onPress={() =>
                    safeNavigate(navigation, 'DepartmentTeamMemberDetails', {
                      member: item,
                    })
                  }
                />
              ))
            ) : (
              <View style={styles.emptyBox}>
                <View style={styles.emptyIconCircle}>
                  <Ionicons name="people-outline" size={28} color={COLORS.blue} />
                </View>

                <Text style={styles.emptyTitle}>No team members found</Text>

                <Text style={styles.emptyText}>
                  Try changing the search text or selected filter.
                </Text>
              </View>
            )}
          </View>
        </ScrollView>

        <DepartmentManagerBottomNavigation
          navigation={navigation}
          activeTab="Team"
        />
      </View>
    </SafeAreaView>
  );
}

export function DepartmentTeamMemberDetailsScreen({ navigation, route }) {
  const { width } = useWindowDimensions();
  const { isSmall, pagePadding, contentWidth, gap, useTwoColumns } =
    useMobileLayout(width);

  const member = route?.params?.member || teamMembers[0];

  const summaryInnerPadding = 18;

  const summaryWidth = useMemo(() => {
    const availableWidth = contentWidth - summaryInnerPadding;

    if (useTwoColumns) {
      return Math.floor((availableWidth - gap) / 2);
    }

    return Math.floor((availableWidth - gap * 3) / 4);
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

          <View style={styles.detailTitleRow}>
            <TouchableOpacity
              activeOpacity={0.86}
              style={styles.backButton}
              onPress={() => safeGoBack(navigation)}
            >
              <Ionicons name="arrow-back" size={29} color={COLORS.navy} />
            </TouchableOpacity>

            <View style={styles.detailTitleBox}>
              <Text
                style={[styles.detailTitle, isSmall && styles.detailTitleSmall]}
                numberOfLines={2}
                adjustsFontSizeToFit
                minimumFontScale={0.78}
              >
                Employee Performance Details
              </Text>

              <View style={styles.rolePill}>
                <Text style={styles.rolePillText}>Department Manager</Text>
              </View>
            </View>
          </View>

          <EmployeeProfileCard member={member} isSmall={isSmall} />

          <Text style={[styles.sectionTitle, isSmall && styles.sectionTitleSmall]}>
            Performance Summary
          </Text>

          <View style={styles.summaryGridCard}>
            <View style={styles.summaryGrid}>
              {performanceSummary.map((item, index) => {
                const marginRight = useTwoColumns
                  ? index % 2 === 0
                    ? gap
                    : 0
                  : index === performanceSummary.length - 1
                    ? 0
                    : gap;

                return (
                  <PerformanceSummaryCard
                    key={item.title}
                    item={item}
                    width={summaryWidth}
                    marginRight={marginRight}
                    isSmall={isSmall}
                    useTwoColumns={useTwoColumns}
                  />
                );
              })}
            </View>
          </View>

          <RecentActivitiesCard navigation={navigation} isSmall={isSmall} />

          <ReviewNotesCard isSmall={isSmall} />

          <AssignedReportsCard isSmall={isSmall} />

          <View style={styles.actionRow}>
            <TouchableOpacity
              activeOpacity={0.88}
              style={styles.primaryActionButton}
              onPress={() =>
                safeNavigate(navigation, 'DepartmentAddReview', { member })
              }
            >
              <Ionicons name="add" size={24} color={COLORS.white} />
              <Text style={styles.primaryActionText}>Add Review</Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.88}
              style={styles.secondaryActionButton}
              onPress={() =>
                safeNavigate(navigation, 'DepartmentReviewHistory', { member })
              }
            >
              <Ionicons name="document-text-outline" size={21} color={COLORS.navy} />
              <Text style={styles.secondaryActionText}>View History</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        <DepartmentManagerBottomNavigation
          navigation={navigation}
          activeTab="Team"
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

function StatCard({ item, width, marginRight, isSmall, useTwoColumns }) {
  return (
    <View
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
          size={isSmall ? 23 : 26}
          color={item.color}
        />
      </View>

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

      {item.subtitle ? (
        <Text
          style={[
            styles.statSubtitle,
            item.color === COLORS.green && styles.statSubtitleGreen,
            item.color === COLORS.orange && styles.statSubtitleOrange,
            item.color === COLORS.purple && styles.statSubtitlePurple,
            isSmall && styles.statSubtitleSmall,
          ]}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.78}
        >
          {item.subtitle}
        </Text>
      ) : null}
    </View>
  );
}

function MemberRow({ item, isSmall, isLast, onPress }) {
  const statusStyle = getStatusStyle(item.status);

  return (
    <TouchableOpacity
      activeOpacity={0.88}
      style={[styles.memberRow, isLast && styles.noBorder]}
      onPress={onPress}
    >
      <View style={[styles.avatarCircle, { backgroundColor: item.bg }]}>
        <Text
          style={[
            styles.avatarText,
            isSmall && styles.avatarTextSmall,
            { color: item.color },
          ]}
        >
          {item.initials}
        </Text>
      </View>

      <View style={styles.memberInfo}>
        <Text
          style={[styles.memberName, isSmall && styles.memberNameSmall]}
          numberOfLines={1}
        >
          {item.name}
        </Text>

        <Text
          style={[styles.memberRole, isSmall && styles.memberRoleSmall]}
          numberOfLines={1}
        >
          {item.role}
        </Text>
      </View>

      <View
        style={[
          styles.statusPill,
          isSmall && styles.statusPillSmall,
          {
            backgroundColor: statusStyle.bg,
            borderColor: statusStyle.border,
          },
        ]}
      >
        <View style={[styles.statusDot, { backgroundColor: statusStyle.color }]} />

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

      <View style={[styles.scorePill, isSmall && styles.scorePillSmall]}>
        <Text style={[styles.scoreText, isSmall && styles.scoreTextSmall]}>
          {item.score}
        </Text>
      </View>

      <Ionicons name="chevron-forward" size={22} color={COLORS.mutedDark} />
    </TouchableOpacity>
  );
}

function EmployeeProfileCard({ member, isSmall }) {
  const statusStyle = getStatusStyle(member.status);

  return (
    <View style={styles.employeeCard}>
      <View style={styles.employeeLeft}>
        <View
          style={[
            styles.employeeAvatar,
            isSmall && styles.employeeAvatarSmall,
            { backgroundColor: member.bg },
          ]}
        >
          <Text
            style={[
              styles.employeeAvatarText,
              isSmall && styles.employeeAvatarTextSmall,
              { color: member.color },
            ]}
          >
            {member.initials}
          </Text>
        </View>

        <View style={styles.employeeNameBox}>
          <Text
            style={[styles.employeeName, isSmall && styles.employeeNameSmall]}
            numberOfLines={1}
          >
            {member.name}
          </Text>

          <Text
            style={[styles.employeeRole, isSmall && styles.employeeRoleSmall]}
            numberOfLines={1}
          >
            {member.role}
          </Text>

          <View
            style={[
              styles.profileStatusPill,
              {
                backgroundColor: statusStyle.bg,
                borderColor: statusStyle.border,
              },
            ]}
          >
            <Text style={[styles.profileStatusText, { color: statusStyle.color }]}>
              {member.status}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.employeeDivider} />

      <View style={styles.employeeRight}>
        <ProfileInfoRow
          icon="id-card-outline"
          label="Employee ID"
          value={member.employeeId}
          isSmall={isSmall}
        />

        <ProfileInfoRow
          icon="business-outline"
          label="Department"
          value={member.department}
          isSmall={isSmall}
        />
      </View>
    </View>
  );
}

function ProfileInfoRow({ icon, label, value, isSmall }) {
  return (
    <View style={styles.profileInfoRow}>
      <Ionicons
        name={icon}
        size={isSmall ? 20 : 22}
        color={COLORS.mutedDark}
      />

      <View style={styles.profileInfoTextBox}>
        <Text
          style={[styles.profileInfoLabel, isSmall && styles.profileInfoLabelSmall]}
          numberOfLines={1}
        >
          {label}
        </Text>

        <Text
          style={[styles.profileInfoValue, isSmall && styles.profileInfoValueSmall]}
          numberOfLines={2}
        >
          {value}
        </Text>
      </View>
    </View>
  );
}

function PerformanceSummaryCard({
  item,
  width,
  marginRight,
  isSmall,
  useTwoColumns,
}) {
  return (
    <View
      style={[
        styles.performanceMiniCard,
        {
          width,
          marginRight,
        },
        useTwoColumns && styles.performanceMiniCardTwoColumn,
      ]}
    >
      <View
        style={[
          styles.performanceMiniIcon,
          isSmall && styles.performanceMiniIconSmall,
          { backgroundColor: item.bg },
        ]}
      >
        <Ionicons
          name={item.icon}
          size={isSmall ? 19 : 22}
          color={item.color}
        />
      </View>

      <Text
        style={[
          styles.performanceMiniTitle,
          isSmall && styles.performanceMiniTitleSmall,
        ]}
        numberOfLines={2}
        adjustsFontSizeToFit
        minimumFontScale={0.78}
      >
        {item.title}
      </Text>

      <Text
        style={[
          styles.performanceMiniValue,
          isSmall && styles.performanceMiniValueSmall,
        ]}
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.78}
      >
        {item.value}
      </Text>

      <View style={styles.performanceChangeRow}>
        <Ionicons name="arrow-up" size={11} color={COLORS.green} />

        <Text style={styles.performanceChangeText}>{item.change}</Text>

        <Text
          style={[
            styles.performanceChangeMuted,
            isSmall && styles.performanceChangeMutedSmall,
          ]}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.75}
        >
          {item.suffix}
        </Text>
      </View>
    </View>
  );
}

function RecentActivitiesCard({ navigation, isSmall }) {
  return (
    <View style={styles.sectionBlock}>
      <View style={styles.sectionHeaderRow}>
        <Text style={[styles.sectionTitle, isSmall && styles.sectionTitleSmall]}>
          Recent Activities
        </Text>

        <TouchableOpacity
          activeOpacity={0.86}
          style={styles.viewAllButton}
          onPress={() => safeNavigate(navigation, 'DepartmentReports')}
        >
          <Text style={styles.viewAllText}>View All</Text>
          <Ionicons name="chevron-forward" size={17} color={COLORS.blue} />
        </TouchableOpacity>
      </View>

      <View style={styles.activitiesCard}>
        {recentActivities.map((item, index) => (
          <ActivityRow
            key={item.title}
            item={item}
            isSmall={isSmall}
            isLast={index === recentActivities.length - 1}
          />
        ))}
      </View>
    </View>
  );
}

function ActivityRow({ item, isSmall, isLast }) {
  const statusStyle = getActivityStatusStyle(item.status);

  return (
    <TouchableOpacity
      activeOpacity={0.88}
      style={[styles.activityRow, isLast && styles.noBorder]}
    >
      <View style={[styles.activityIconCircle, { backgroundColor: item.bg }]}>
        <Ionicons
          name={item.icon}
          size={isSmall ? 19 : 21}
          color={item.color}
        />
      </View>

      <View style={styles.activityTextBox}>
        <Text
          style={[styles.activityTitle, isSmall && styles.activityTitleSmall]}
          numberOfLines={1}
        >
          {item.title}
        </Text>

        <Text
          style={[styles.activitySubtitle, isSmall && styles.activitySubtitleSmall]}
          numberOfLines={1}
        >
          {item.subtitle}
        </Text>
      </View>

      <View
        style={[
          styles.activityStatusPill,
          {
            backgroundColor: statusStyle.bg,
            borderColor: statusStyle.border,
          },
        ]}
      >
        <Text
          style={[
            styles.activityStatusText,
            { color: statusStyle.color },
            isSmall && styles.activityStatusTextSmall,
          ]}
          numberOfLines={1}
        >
          {item.status}
        </Text>
      </View>

      <Text style={[styles.activityDate, isSmall && styles.activityDateSmall]}>
        {item.date}
      </Text>

      <Ionicons name="chevron-forward" size={18} color={COLORS.muted} />
    </TouchableOpacity>
  );
}

function ReviewNotesCard({ isSmall }) {
  return (
    <View style={styles.sectionBlock}>
      <Text style={[styles.sectionTitle, isSmall && styles.sectionTitleSmall]}>
        Monthly Review Notes
      </Text>

      <View style={styles.reviewCard}>
        <Text style={[styles.reviewText, isSmall && styles.reviewTextSmall]}>
          Neha consistently meets her targets and demonstrates strong coordination
          with clients and internal teams. Her report quality is good and she is
          proactive in follow-ups. Continue to focus on improving response time.
        </Text>

        <View style={styles.reviewBottomRow}>
          <Text style={[styles.reviewBy, isSmall && styles.reviewBySmall]}>
            — You (Department Manager)
          </Text>

          <Text style={[styles.reviewDate, isSmall && styles.reviewDateSmall]}>
            May 16, 2025
          </Text>
        </View>
      </View>
    </View>
  );
}

function AssignedReportsCard({ isSmall }) {
  return (
    <View style={styles.sectionBlock}>
      <Text style={[styles.sectionTitle, isSmall && styles.sectionTitleSmall]}>
        Assigned Reports
      </Text>

      <View style={styles.reportsCard}>
        {assignedReports.map((item, index) => (
          <ReportFileRow
            key={item.title}
            item={item}
            isSmall={isSmall}
            isLast={index === assignedReports.length - 1}
          />
        ))}
      </View>
    </View>
  );
}

function ReportFileRow({ item, isSmall, isLast }) {
  return (
    <TouchableOpacity
      activeOpacity={0.88}
      style={[styles.fileRow, isLast && styles.noBorder]}
    >
      <View style={[styles.fileIconCircle, { backgroundColor: item.bg }]}>
        <Ionicons
          name={item.icon}
          size={isSmall ? 18 : 21}
          color={item.color}
        />
      </View>

      <View style={styles.fileTextBox}>
        <Text
          style={[styles.fileTitle, isSmall && styles.fileTitleSmall]}
          numberOfLines={1}
        >
          {item.title}
        </Text>

        <Text style={[styles.fileMeta, isSmall && styles.fileMetaSmall]}>
          {item.type}  •  {item.size}
        </Text>
      </View>

      <Text style={[styles.fileDate, isSmall && styles.fileDateSmall]}>
        {item.date}
      </Text>

      <Ionicons name="download-outline" size={23} color={COLORS.navy} />
    </TouchableOpacity>
  );
}

function getStatusStyle(status) {
  if (status === 'On Field') {
    return {
      color: COLORS.orange,
      bg: COLORS.orangeSoft,
      border: '#FFC99E',
    };
  }

  if (status === 'Remote') {
    return {
      color: COLORS.blue,
      bg: COLORS.blueSoft,
      border: '#BBD0FF',
    };
  }

  return {
    color: COLORS.green,
    bg: COLORS.greenSoft,
    border: '#BFE9C6',
  };
}

function getActivityStatusStyle(status) {
  if (status === 'In Progress') {
    return {
      color: COLORS.blue,
      bg: COLORS.blueSoft,
      border: '#BBD0FF',
    };
  }

  return {
    color: COLORS.green,
    bg: COLORS.greenSoft,
    border: '#BFE9C6',
  };
}

function DepartmentManagerBottomNavigation({ navigation, activeTab = 'Team' }) {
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

  searchRow: {
    marginTop: 22,
    flexDirection: 'row',
    alignItems: 'center',
  },

  searchBox: {
    flex: 1,
    height: 52,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
  },

  searchInput: {
    flex: 1,
    height: '100%',
    marginLeft: 10,
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '600',
    paddingVertical: 0,
  },

  searchInputSmall: {
    fontSize: 13,
  },

  clearButton: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },

  filterButton: {
    width: 52,
    height: 52,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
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
    minWidth: 78,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    paddingHorizontal: 14,
    marginRight: 9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  filterPillSmall: {
    height: 36,
    minWidth: 70,
    paddingHorizontal: 12,
  },

  filterPillActive: {
    backgroundColor: COLORS.navy,
    borderColor: COLORS.navy,
  },

  filterDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 10,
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
    paddingHorizontal: 5,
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
    marginBottom: 11,
  },

  statIconCircleSmall: {
    width: 46,
    height: 46,
    borderRadius: 23,
  },

  statValue: {
    color: COLORS.navy,
    fontSize: 30,
    lineHeight: 35,
    fontWeight: '900',
    textAlign: 'center',
  },

  statValueSmall: {
    fontSize: 26,
    lineHeight: 31,
  },

  statValueTwoColumn: {
    fontSize: 32,
    lineHeight: 37,
  },

  statTitle: {
    marginTop: 4,
    color: COLORS.text,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '800',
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

  statSubtitle: {
    marginTop: 7,
    color: COLORS.muted,
    fontSize: 11,
    lineHeight: 14,
    fontWeight: '700',
    textAlign: 'center',
  },

  statSubtitleGreen: {
    color: COLORS.green,
  },

  statSubtitleOrange: {
    color: COLORS.orange,
  },

  statSubtitlePurple: {
    color: COLORS.purple,
  },

  statSubtitleSmall: {
    fontSize: 9.8,
  },

  membersCard: {
    marginTop: 22,
    borderRadius: 17,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    overflow: 'hidden',
    ...SHADOW,
  },

  memberRow: {
    minHeight: 83,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 13,
  },

  noBorder: {
    borderBottomWidth: 0,
  },

  avatarCircle: {
    width: 49,
    height: 49,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  avatarText: {
    fontSize: 20,
    lineHeight: 24,
    fontWeight: '900',
  },

  avatarTextSmall: {
    fontSize: 17,
  },

  memberInfo: {
    flex: 1,
    minWidth: 0,
    paddingRight: 8,
  },

  memberName: {
    color: COLORS.text,
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '900',
  },

  memberNameSmall: {
    fontSize: 14.5,
    lineHeight: 19,
  },

  memberRole: {
    marginTop: 4,
    color: COLORS.muted,
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '600',
  },

  memberRoleSmall: {
    fontSize: 12,
    lineHeight: 16,
  },

  statusPill: {
    minWidth: 83,
    minHeight: 29,
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 8,
    marginRight: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  statusPillSmall: {
    minWidth: 69,
    minHeight: 26,
    paddingHorizontal: 6,
    marginRight: 6,
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginRight: 7,
  },

  statusText: {
    fontSize: 12.3,
    lineHeight: 15,
    fontWeight: '900',
  },

  statusTextSmall: {
    fontSize: 10.5,
  },

  scorePill: {
    minWidth: 58,
    minHeight: 31,
    borderRadius: 8,
    backgroundColor: COLORS.blueSoft,
    borderWidth: 1,
    borderColor: '#BBD0FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 9,
    paddingHorizontal: 7,
  },

  scorePillSmall: {
    minWidth: 48,
    minHeight: 28,
    marginRight: 6,
  },

  scoreText: {
    color: COLORS.blue,
    fontSize: 14,
    lineHeight: 17,
    fontWeight: '900',
  },

  scoreTextSmall: {
    fontSize: 12,
  },

  emptyBox: {
    minHeight: 190,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 22,
  },

  emptyIconCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: COLORS.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },

  emptyTitle: {
    marginTop: 12,
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '900',
  },

  emptyText: {
    marginTop: 5,
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '600',
    textAlign: 'center',
  },

  detailTitleRow: {
    paddingTop: 18,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  backButton: {
    width: 43,
    height: 43,
    borderRadius: 22,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },

  detailTitleBox: {
    flex: 1,
    minWidth: 0,
  },

  detailTitle: {
    color: COLORS.navy,
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '900',
    letterSpacing: -0.4,
  },

  detailTitleSmall: {
    fontSize: 23,
    lineHeight: 29,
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

  employeeCard: {
    marginTop: 16,
    borderRadius: 17,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 12,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    ...SHADOW,
  },

  employeeLeft: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
  },

  employeeAvatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  employeeAvatarSmall: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 10,
  },

  employeeAvatarText: {
    fontSize: 32,
    lineHeight: 38,
    fontWeight: '900',
  },

  employeeAvatarTextSmall: {
    fontSize: 26,
    lineHeight: 31,
  },

  employeeNameBox: {
    flex: 1,
    minWidth: 0,
  },

  employeeName: {
    color: COLORS.navy,
    fontSize: 21,
    lineHeight: 26,
    fontWeight: '900',
  },

  employeeNameSmall: {
    fontSize: 16,
    lineHeight: 21,
  },

  employeeRole: {
    marginTop: 4,
    color: COLORS.mutedDark,
    fontSize: 15,
    lineHeight: 19,
    fontWeight: '700',
  },

  employeeRoleSmall: {
    fontSize: 12.5,
    lineHeight: 16,
  },

  profileStatusPill: {
    marginTop: 8,
    alignSelf: 'flex-start',
    minHeight: 27,
    borderRadius: 7,
    borderWidth: 1,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  profileStatusText: {
    fontSize: 12,
    fontWeight: '900',
  },

  employeeDivider: {
    width: 1,
    minHeight: 78,
    backgroundColor: COLORS.line,
    marginHorizontal: 12,
  },

  employeeRight: {
    flex: 1,
    minWidth: 0,
  },

  profileInfoRow: {
    minHeight: 43,
    flexDirection: 'row',
    alignItems: 'center',
  },

  profileInfoTextBox: {
    flex: 1,
    minWidth: 0,
    marginLeft: 9,
  },

  profileInfoLabel: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 15,
    fontWeight: '700',
  },

  profileInfoLabelSmall: {
    fontSize: 10.5,
  },

  profileInfoValue: {
    marginTop: 2,
    color: COLORS.text,
    fontSize: 13,
    lineHeight: 16,
    fontWeight: '800',
  },

  profileInfoValueSmall: {
    fontSize: 10.8,
    lineHeight: 14,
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

  summaryGridCard: {
    marginTop: 11,
    borderRadius: 17,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 5,
    paddingTop: 12,
    paddingBottom: 2,
    ...SHADOW,
  },

  summaryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'stretch',
  },

  performanceMiniCard: {
    minHeight: 132,
    borderRadius: 14,
    backgroundColor: '#FBFDFF',
    borderWidth: 1,
    borderColor: COLORS.line,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
    paddingVertical: 10,
    marginBottom: 10,
  },

  performanceMiniCardTwoColumn: {
    minHeight: 128,
  },

  performanceMiniIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },

  performanceMiniIconSmall: {
    width: 38,
    height: 38,
    borderRadius: 19,
  },

  performanceMiniTitle: {
    marginTop: 9,
    minHeight: 31,
    color: COLORS.text,
    fontSize: 11.5,
    lineHeight: 15,
    fontWeight: '900',
    textAlign: 'center',
  },

  performanceMiniTitleSmall: {
    fontSize: 10,
    lineHeight: 13,
  },

  performanceMiniValue: {
    marginTop: 3,
    color: COLORS.navy,
    fontSize: 23,
    lineHeight: 28,
    fontWeight: '900',
    textAlign: 'center',
  },

  performanceMiniValueSmall: {
    fontSize: 19,
    lineHeight: 24,
  },

  performanceChangeRow: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  performanceChangeText: {
    marginLeft: 3,
    color: COLORS.green,
    fontSize: 10.8,
    fontWeight: '900',
  },

  performanceChangeMuted: {
    marginLeft: 3,
    color: COLORS.muted,
    fontSize: 9.6,
    fontWeight: '600',
  },

  performanceChangeMutedSmall: {
    fontSize: 8.5,
  },

  sectionBlock: {
    marginTop: 2,
  },

  sectionHeaderRow: {
    marginTop: 20,
    minHeight: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  viewAllButton: {
    minHeight: 30,
    flexDirection: 'row',
    alignItems: 'center',
  },

  viewAllText: {
    color: COLORS.blue,
    fontSize: 13,
    fontWeight: '900',
    marginRight: 2,
  },

  activitiesCard: {
    marginTop: 8,
    borderRadius: 17,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 12,
    paddingVertical: 4,
    ...SHADOW,
  },

  activityRow: {
    minHeight: 66,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
    flexDirection: 'row',
    alignItems: 'center',
  },

  activityIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },

  activityTextBox: {
    flex: 1,
    minWidth: 0,
    paddingRight: 8,
  },

  activityTitle: {
    color: COLORS.text,
    fontSize: 13.5,
    lineHeight: 18,
    fontWeight: '900',
  },

  activityTitleSmall: {
    fontSize: 11.8,
  },

  activitySubtitle: {
    marginTop: 3,
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '600',
  },

  activitySubtitleSmall: {
    fontSize: 10.5,
  },

  activityStatusPill: {
    minHeight: 25,
    minWidth: 75,
    borderRadius: 7,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 7,
    marginRight: 8,
  },

  activityStatusText: {
    fontSize: 10.5,
    fontWeight: '900',
  },

  activityStatusTextSmall: {
    fontSize: 9.2,
  },

  activityDate: {
    width: 76,
    color: COLORS.muted,
    fontSize: 11.2,
    lineHeight: 15,
    fontWeight: '700',
    textAlign: 'right',
    marginRight: 5,
  },

  activityDateSmall: {
    display: 'none',
  },

  reviewCard: {
    marginTop: 9,
    borderRadius: 17,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 14,
    paddingVertical: 14,
    ...SHADOW,
  },

  reviewText: {
    color: COLORS.text,
    fontSize: 13.2,
    lineHeight: 20,
    fontWeight: '600',
  },

  reviewTextSmall: {
    fontSize: 12,
    lineHeight: 18,
  },

  reviewBottomRow: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  reviewBy: {
    flex: 1,
    color: COLORS.mutedDark,
    fontSize: 12.5,
    fontWeight: '800',
  },

  reviewBySmall: {
    fontSize: 11,
  },

  reviewDate: {
    color: COLORS.mutedDark,
    fontSize: 12,
    fontWeight: '700',
  },

  reviewDateSmall: {
    fontSize: 10.5,
  },

  reportsCard: {
    marginTop: 9,
    borderRadius: 17,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 12,
    paddingVertical: 4,
    ...SHADOW,
  },

  fileRow: {
    minHeight: 62,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
    flexDirection: 'row',
    alignItems: 'center',
  },

  fileIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  fileTextBox: {
    flex: 1,
    minWidth: 0,
    paddingRight: 8,
  },

  fileTitle: {
    color: COLORS.text,
    fontSize: 13.3,
    lineHeight: 17,
    fontWeight: '900',
  },

  fileTitleSmall: {
    fontSize: 11.8,
  },

  fileMeta: {
    marginTop: 4,
    color: COLORS.muted,
    fontSize: 11.5,
    lineHeight: 15,
    fontWeight: '700',
  },

  fileMetaSmall: {
    fontSize: 10.3,
  },

  fileDate: {
    width: 78,
    color: COLORS.mutedDark,
    fontSize: 11.3,
    fontWeight: '700',
    textAlign: 'right',
    marginRight: 8,
  },

  fileDateSmall: {
    display: 'none',
  },

  actionRow: {
    marginTop: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },

  primaryActionButton: {
    flex: 1,
    height: 52,
    borderRadius: 13,
    backgroundColor: COLORS.navy,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  primaryActionText: {
    marginLeft: 8,
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '900',
  },

  secondaryActionButton: {
    flex: 1,
    height: 52,
    borderRadius: 13,
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.navy,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  secondaryActionText: {
    marginLeft: 8,
    color: COLORS.navy,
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