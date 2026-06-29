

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
import DepartmentManagerBottomNavigation from '../../navigation/DepartmentManagerBottomNavigation';

const LOGO = require('../../assets/images/homelogo.png');

const COLORS = {
  navy: '#082B5F',
  navyDark: '#061B3E',
  text: '#17213B',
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
  purple: '#8A42E8',
  purpleSoft: '#F2EAFE',
  red: '#E94157',
  redSoft: '#FFECEF',
  gray: '#7A8496',
  graySoft: '#F2F4F7',
};

const SHADOW = {
  shadowColor: '#0B1F3D',
  shadowOpacity: 0.08,
  shadowRadius: 10,
  shadowOffset: { width: 0, height: 5 },
  elevation: 4,
};

const filterTabs = ['All', 'Pending', 'Reviewed', 'Completed'];

const reportStats = [
  {
    value: '48',
    label: 'Total Reports',
    icon: 'document-text',
    color: COLORS.blue,
    bg: COLORS.blueSoft,
  },
  {
    value: '12',
    label: 'Pending Review',
    icon: 'time-outline',
    color: COLORS.orange,
    bg: COLORS.orangeSoft,
  },
  {
    value: '20',
    label: 'Approved',
    icon: 'checkmark-circle-outline',
    color: COLORS.green,
    bg: COLORS.greenSoft,
  },
  {
    value: '16',
    label: 'Completed',
    icon: 'pie-chart',
    color: COLORS.teal,
    bg: COLORS.tealSoft,
  },
];

const reportsData = [
  {
    id: '1',
    title: 'Sales Follow-up Review',
    submittedBy: 'Amit Verma',
    date: 'May 16, 2025',
    time: '09:45 AM',
    status: 'Completed',
    department: 'Sales Team',
    priority: 'High',
    listIcon: 'document-text-outline',
    detailIcon: 'document-text-outline',
    color: COLORS.blue,
    bg: COLORS.blueSoft,
  },
  {
    id: '2',
    title: 'Site Team Weekly Report',
    submittedBy: 'Rahul Singh',
    date: 'May 15, 2025',
    time: '10:30 AM',
    status: 'Reviewed',
    department: 'Site Team',
    priority: 'Medium',
    listIcon: 'bar-chart-outline',
    detailIcon: 'bar-chart',
    color: COLORS.green,
    bg: COLORS.greenSoft,
  },
  {
    id: '3',
    title: 'CRM Activity Summary',
    submittedBy: 'Neha Sharma',
    date: 'May 15, 2025',
    time: '11:20 AM',
    status: 'Pending',
    department: 'CRM Team',
    priority: 'Medium',
    listIcon: 'people',
    detailIcon: 'people',
    color: COLORS.orange,
    bg: COLORS.orangeSoft,
  },
  {
    id: '4',
    title: 'Marketing Campaign Follow-up',
    submittedBy: 'Priya Mehta',
    date: 'May 14, 2025',
    time: '03:15 PM',
    status: 'Reviewed',
    department: 'Marketing Team',
    priority: 'Low',
    listIcon: 'megaphone',
    detailIcon: 'megaphone',
    color: COLORS.purple,
    bg: COLORS.purpleSoft,
  },
  {
    id: '5',
    title: 'Operations Checklist Review',
    submittedBy: 'Sandeep Yadav',
    date: 'May 14, 2025',
    time: '04:10 PM',
    status: 'Completed',
    department: 'Operations Team',
    priority: 'High',
    listIcon: 'clipboard-outline',
    detailIcon: 'clipboard-outline',
    color: COLORS.teal,
    bg: COLORS.tealSoft,
  },
  {
    id: '6',
    title: 'Telecaller Daily Summary',
    submittedBy: 'Kavita Joshi',
    date: 'May 13, 2025',
    time: '06:30 PM',
    status: 'Pending',
    department: 'Telecaller Team',
    priority: 'Medium',
    listIcon: 'headset',
    detailIcon: 'headset',
    color: COLORS.red,
    bg: COLORS.redSoft,
  },
];

const overviewBullets = [
  'Overall team performance is on track across key activities.',
  'Site inspections improved by 12% compared to last week.',
  'Timely issue resolution and coordination across sites continued.',
  'Documentation and reporting compliance is above 90%.',
];

const performanceNotes = [
  'Site inspections increased with better team coordination.',
  'Delayed material approvals impacted one site timeline.',
  'Team attendance and reporting accuracy remain strong.',
];

const attachmentFiles = [
  {
    name: 'Weekly_Report.pdf',
    size: '1.2 MB',
  },
  {
    name: 'Site_Inspection_Summary.xlsx',
    size: '980 KB',
  },
  {
    name: 'Photo_Log.zip',
    size: '3.4 MB',
  },
];

const timelineItems = [
  {
    title: 'Submitted',
    subtitle: 'May 15, 2025 • 10:30 AM',
    by: 'by Rahul Singh',
    icon: 'checkmark',
    color: COLORS.green,
  },
  {
    title: 'Under Review',
    subtitle: 'May 15, 2025 • 11:15 AM',
    by: 'by Department Manager',
    icon: 'time-outline',
    color: COLORS.blue,
  },
  {
    title: 'Manager Comments',
    subtitle: 'Pending',
    by: '-',
    icon: 'chatbox-ellipses-outline',
    color: COLORS.gray,
  },
  {
    title: 'Closed',
    subtitle: 'Pending',
    by: '-',
    icon: 'ellipse',
    color: COLORS.gray,
  },
];

function safeNavigate(navigation, route, params) {
  if (!route) return;

  try {
    navigation?.navigate?.(route, params);
  } catch (error) {
    console.log('Navigation route missing:', route);
  }
}

export default function DepartmentReportsScreen({ navigation }) {
  const { width } = useWindowDimensions();

  const [activeFilter, setActiveFilter] = useState('All');
  const [searchText, setSearchText] = useState('');
  const [reverseOrder, setReverseOrder] = useState(false);

  const pagePadding = width <= 360 ? 10 : 16;
  const isSmall = width <= 360;

  const contentWidth = Math.min(width || 390, 520) - pagePadding * 2;
  const statGap = width <= 360 ? 6 : 8;
  const statWidth = Math.floor((contentWidth - statGap * 3) / 4);

  const filteredReports = useMemo(() => {
    let list = [...reportsData];

    if (activeFilter !== 'All') {
      list = list.filter(item => item.status === activeFilter);
    }

    if (searchText.trim()) {
      const search = searchText.trim().toLowerCase();

      list = list.filter(
        item =>
          item.title.toLowerCase().includes(search) ||
          item.submittedBy.toLowerCase().includes(search) ||
          item.status.toLowerCase().includes(search) ||
          item.department.toLowerCase().includes(search),
      );
    }

    if (reverseOrder) {
      list.reverse();
    }

    return list;
  }, [activeFilter, searchText, reverseOrder]);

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
          <MainHeader navigation={navigation} pagePadding={pagePadding} />

          <View style={styles.titleBlock}>
            <Text
              style={[styles.pageTitle, isSmall && styles.pageTitleSmall]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.82}
            >
              Department Reports
            </Text>

            <Text style={[styles.pageSubtitle, isSmall && styles.pageSubtitleSmall]}>
              View submitted, pending and reviewed department reports.
            </Text>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            bounces={false}
            style={styles.filtersScroll}
            contentContainerStyle={styles.filtersRow}
          >
            {filterTabs.map(tab => {
              const active = activeFilter === tab;

              return (
                <TouchableOpacity
                  key={tab}
                  activeOpacity={0.86}
                  style={[
                    styles.filterPill,
                    active && styles.filterPillActive,
                    isSmall && styles.filterPillSmall,
                  ]}
                  onPress={() => setActiveFilter(tab)}
                >
                  <Text
                    style={[
                      styles.filterText,
                      active && styles.filterTextActive,
                      isSmall && styles.filterTextSmall,
                    ]}
                  >
                    {tab}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <View style={styles.searchRow}>
            <View style={styles.searchBox}>
              <Ionicons
                name="search-outline"
                size={isSmall ? 21 : 24}
                color={COLORS.muted}
              />

              <TextInput
                value={searchText}
                onChangeText={setSearchText}
                placeholder="Search reports by title or submitted by..."
                placeholderTextColor={COLORS.muted}
                style={[styles.searchInput, isSmall && styles.searchInputSmall]}
                returnKeyType="search"
              />

              {searchText ? (
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => setSearchText('')}
                  style={styles.clearButton}
                >
                  <Ionicons name="close-circle" size={19} color={COLORS.muted} />
                </TouchableOpacity>
              ) : null}
            </View>

            <TouchableOpacity
              activeOpacity={0.86}
              style={styles.filterButton}
              onPress={() => setReverseOrder(prev => !prev)}
            >
              <Ionicons name="options-outline" size={26} color={COLORS.muted} />
            </TouchableOpacity>
          </View>

          <ReportsStatsCard
            statWidth={statWidth}
            statGap={statGap}
            isSmall={isSmall}
          />

          <View style={styles.reportsCard}>
            {filteredReports.length > 0 ? (
              filteredReports.map((item, index) => (
                <ReportRow
                  key={item.id}
                  item={item}
                  isLast={index === filteredReports.length - 1}
                  isSmall={isSmall}
                  onPress={() =>
                    safeNavigate(navigation, 'DepartmentReportDetails', {
                      report: item,
                    })
                  }
                />
              ))
            ) : (
              <View style={styles.emptyBox}>
                <View style={styles.emptyIconCircle}>
                  <Ionicons
                    name="document-text-outline"
                    size={30}
                    color={COLORS.blue}
                  />
                </View>

                <Text style={styles.emptyTitle}>No reports found</Text>

                <Text style={styles.emptyText}>
                  Try changing the filter or search text.
                </Text>
              </View>
            )}
          </View>
        </ScrollView>

        <DepartmentManagerBottomNavigation
          navigation={navigation}
          activeTab="Reports"
        />
      </View>
    </SafeAreaView>
  );
}

export function DepartmentReportDetailsScreen({ navigation, route }) {
  const { width } = useWindowDimensions();

  const isSmall = width <= 360;
  const pagePadding = width <= 360 ? 10 : 16;

  const report = route?.params?.report || reportsData[1];

  const detailStatus = getDetailStatusStyle(report.status);
  const priorityStatus = getPriorityStyle(report.priority);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <View style={styles.screen}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          bounces={false}
          contentContainerStyle={[
            styles.detailScrollContent,
            {
              paddingHorizontal: pagePadding,
              paddingBottom: Platform.OS === 'ios' ? 112 : 100,
            },
          ]}
        >
          <DetailHeader navigation={navigation} pagePadding={pagePadding} />

          <View style={styles.detailTitleBlock}>
            <Text
              style={[
                styles.detailPageTitle,
                isSmall && styles.detailPageTitleSmall,
              ]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.82}
            >
              Report Details
            </Text>

            <Text
              style={[
                styles.detailPageSubtitle,
                isSmall && styles.detailPageSubtitleSmall,
              ]}
            >
              Department weekly review report.
            </Text>
          </View>

          <View style={styles.detailHeroCard}>
            <View style={styles.detailHeroTop}>
              <View style={[styles.detailHeroIcon, { backgroundColor: report.bg }]}>
                <Ionicons
                  name={report.detailIcon || report.listIcon}
                  size={isSmall ? 28 : 34}
                  color={report.color}
                />
              </View>

              <View style={styles.detailHeroTextBox}>
                <Text
                  style={[
                    styles.detailReportTitle,
                    isSmall && styles.detailReportTitleSmall,
                  ]}
                  numberOfLines={2}
                >
                  {report.title}
                </Text>

                <Text
                  style={[
                    styles.detailAuthor,
                    isSmall && styles.detailAuthorSmall,
                  ]}
                  numberOfLines={1}
                >
                  by {report.submittedBy}
                </Text>
              </View>
            </View>

            <View style={styles.mobileInfoGrid}>
              <InfoBox
                label="Department"
                value={report.department}
                isSmall={isSmall}
              />

              <InfoBox
                label="Submitted On"
                value={`${report.date}\n${report.time}`}
                isSmall={isSmall}
              />

              <InfoBox
                label="Status"
                customValue={
                  <View
                    style={[
                      styles.detailStatusPill,
                      {
                        backgroundColor: detailStatus.bg,
                        borderColor: detailStatus.border,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.detailStatusText,
                        isSmall && styles.detailStatusTextSmall,
                        { color: detailStatus.color },
                      ]}
                    >
                      {detailStatus.label}
                    </Text>
                  </View>
                }
                isSmall={isSmall}
              />

              <InfoBox
                label="Review Priority"
                customValue={
                  <View
                    style={[
                      styles.detailStatusPill,
                      {
                        backgroundColor: priorityStatus.bg,
                        borderColor: priorityStatus.border,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.detailStatusText,
                        isSmall && styles.detailStatusTextSmall,
                        { color: priorityStatus.color },
                      ]}
                    >
                      {report.priority}
                    </Text>
                  </View>
                }
                isSmall={isSmall}
              />
            </View>
          </View>

          <DetailSection
            title="Report Overview"
            icon="document-text-outline"
            iconColor={COLORS.blue}
            iconBg={COLORS.blueSoft}
            bullets={overviewBullets}
            isSmall={isSmall}
          />

          <DetailSection
            title="Performance Notes"
            icon="people"
            iconColor={COLORS.green}
            iconBg={COLORS.greenSoft}
            bullets={performanceNotes}
            isSmall={isSmall}
          />

          <AttachmentsCard isSmall={isSmall} />

          <TimelineCard isSmall={isSmall} />
        </ScrollView>

        <View style={styles.detailActions}>
          <TouchableOpacity
            activeOpacity={0.88}
            style={styles.commentButton}
            onPress={() =>
              safeNavigate(navigation, 'DepartmentReportComments', { report })
            }
          >
            <Ionicons
              name="chatbubble-outline"
              size={isSmall ? 21 : 25}
              color={COLORS.navy}
            />

            <Text
              style={[
                styles.commentButtonText,
                isSmall && styles.actionButtonTextSmall,
              ]}
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              Add Comments
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.88}
            style={styles.approveButton}
            onPress={() =>
              safeNavigate(navigation, 'DepartmentApproveReview', { report })
            }
          >
            <Ionicons
              name="checkmark-circle-outline"
              size={isSmall ? 21 : 25}
              color={COLORS.white}
            />

            <Text
              style={[
                styles.approveButtonText,
                isSmall && styles.actionButtonTextSmall,
              ]}
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              Approve Review
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

function MainHeader({ navigation, pagePadding }) {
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
        activeOpacity={0.85}
        style={styles.logoWrap}
        onPress={() => safeNavigate(navigation, 'DepartmentManagerDashboard')}
      >
        <Image source={LOGO} style={styles.logo} resizeMode="contain" />
      </TouchableOpacity>

      <NotificationButton navigation={navigation} />
    </View>
  );
}

function DetailHeader({ navigation, pagePadding }) {
  return (
    <View
      style={[
        styles.detailHeader,
        {
          marginHorizontal: -pagePadding,
          paddingHorizontal: pagePadding,
        },
      ]}
    >
      <TouchableOpacity
        activeOpacity={0.85}
        style={styles.backButton}
        onPress={() => navigation?.goBack?.()}
      >
        <Ionicons name="arrow-back" size={27} color={COLORS.navy} />
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={0.85}
        style={styles.detailLogoWrap}
        onPress={() => safeNavigate(navigation, 'DepartmentManagerDashboard')}
      >
        <Image source={LOGO} style={styles.logo} resizeMode="contain" />
      </TouchableOpacity>

      <NotificationButton navigation={navigation} />
    </View>
  );
}

function NotificationButton({ navigation }) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      style={styles.notificationButton}
      onPress={() => safeNavigate(navigation, 'DepartmentNotifications')}
    >
      <Ionicons name="notifications-outline" size={27} color={COLORS.navy} />

      <View style={styles.notificationBadge}>
        <Text style={styles.notificationBadgeText}>3</Text>
      </View>
    </TouchableOpacity>
  );
}

function ReportsStatsCard({ statWidth, statGap, isSmall }) {
  return (
    <View style={styles.statsCard}>
      {reportStats.map((item, index) => (
        <View
          key={item.label}
          style={[
            styles.statItem,
            {
              width: statWidth,
              marginRight: index === reportStats.length - 1 ? 0 : statGap,
            },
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
              size={isSmall ? 20 : 23}
              color={item.color}
            />
          </View>

          <Text
            style={[styles.statValue, isSmall && styles.statValueSmall]}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.72}
          >
            {item.value}
          </Text>

          <Text
            style={[styles.statLabel, isSmall && styles.statLabelSmall]}
            numberOfLines={2}
            adjustsFontSizeToFit
            minimumFontScale={0.72}
          >
            {item.label}
          </Text>
        </View>
      ))}
    </View>
  );
}

function ReportRow({ item, isLast, isSmall, onPress }) {
  const statusStyle = getStatusStyle(item.status);

  return (
    <TouchableOpacity
      activeOpacity={0.86}
      style={[styles.reportRow, isLast && styles.reportRowLast]}
      onPress={onPress}
    >
      <View style={[styles.reportIconCircle, { backgroundColor: item.bg }]}>
        <Ionicons
          name={item.listIcon}
          size={isSmall ? 21 : 24}
          color={item.color}
        />
      </View>

      <View style={styles.reportBody}>
        <View style={styles.reportTopRow}>
          <View style={styles.reportContent}>
            <Text
              style={[styles.reportTitle, isSmall && styles.reportTitleSmall]}
              numberOfLines={1}
            >
              {item.title}
            </Text>

            <Text
              style={[
                styles.reportSubtitle,
                isSmall && styles.reportSubtitleSmall,
              ]}
              numberOfLines={1}
            >
              Submitted by {item.submittedBy}
            </Text>
          </View>

          <Ionicons name="chevron-forward" size={21} color={COLORS.muted} />
        </View>

        <View style={styles.reportMetaRow}>
          <Text
            style={[styles.reportDate, isSmall && styles.reportDateSmall]}
            numberOfLines={1}
          >
            {item.date}
          </Text>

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
        </View>
      </View>
    </TouchableOpacity>
  );
}

function InfoBox({ label, value, customValue, isSmall }) {
  return (
    <View style={styles.infoBox}>
      <Text
        style={[styles.infoBoxLabel, isSmall && styles.infoBoxLabelSmall]}
        numberOfLines={1}
      >
        {label}
      </Text>

      {customValue || (
        <Text
          style={[styles.infoBoxValue, isSmall && styles.infoBoxValueSmall]}
          numberOfLines={2}
        >
          {value}
        </Text>
      )}
    </View>
  );
}

function DetailSection({ title, icon, iconColor, iconBg, bullets, isSmall }) {
  return (
    <View style={styles.detailSectionCard}>
      <View style={styles.detailSectionHeader}>
        <Text
          style={[
            styles.detailSectionTitle,
            isSmall && styles.detailSectionTitleSmall,
          ]}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.82}
        >
          {title}
        </Text>

        <View style={[styles.sectionIconBox, { backgroundColor: iconBg }]}>
          <Ionicons name={icon} size={23} color={iconColor} />
        </View>
      </View>

      <View style={styles.bulletList}>
        {bullets.map((item, index) => (
          <View key={`${title}-${index}`} style={styles.bulletRow}>
            <Text style={styles.bulletDot}>•</Text>

            <Text
              style={[styles.bulletText, isSmall && styles.bulletTextSmall]}
            >
              {item}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

function AttachmentsCard({ isSmall }) {
  return (
    <View style={styles.detailSectionCard}>
      <View style={styles.detailSectionHeader}>
        <Text
          style={[
            styles.detailSectionTitle,
            isSmall && styles.detailSectionTitleSmall,
          ]}
        >
          Attachments
        </Text>

        <View style={[styles.sectionIconBox, { backgroundColor: COLORS.purpleSoft }]}>
          <Ionicons name="attach" size={24} color={COLORS.purple} />
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        bounces={false}
        contentContainerStyle={styles.attachmentsScroll}
      >
        {attachmentFiles.map((item, index) => (
          <TouchableOpacity
            key={item.name}
            activeOpacity={0.85}
            style={[
              styles.attachmentCard,
              isSmall && styles.attachmentCardSmall,
              index === attachmentFiles.length - 1 && styles.attachmentCardLast,
            ]}
          >
            <Ionicons name="document-outline" size={23} color={COLORS.muted} />

            <View style={styles.attachmentTextBox}>
              <Text
                style={[
                  styles.attachmentName,
                  isSmall && styles.attachmentNameSmall,
                ]}
                numberOfLines={1}
              >
                {item.name}
              </Text>

              <Text style={styles.attachmentSize}>{item.size}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

function TimelineCard({ isSmall }) {
  return (
    <View style={styles.timelineCard}>
      <View style={styles.detailSectionHeader}>
        <Text
          style={[
            styles.detailSectionTitle,
            isSmall && styles.detailSectionTitleSmall,
          ]}
        >
          Review Timeline
        </Text>

        <View style={[styles.sectionIconBox, { backgroundColor: COLORS.orangeSoft }]}>
          <Ionicons name="time-outline" size={24} color={COLORS.orange} />
        </View>
      </View>

      <View style={styles.timelineBody}>
        {timelineItems.map((item, index) => (
          <View key={item.title} style={styles.timelineRow}>
            <View style={styles.timelineLeft}>
              <View style={[styles.timelineIcon, { borderColor: item.color }]}>
                <Ionicons name={item.icon} size={15} color={item.color} />
              </View>

              {index !== timelineItems.length - 1 ? (
                <View
                  style={[
                    styles.timelineLine,
                    {
                      backgroundColor: index <= 1 ? item.color : COLORS.line,
                    },
                  ]}
                />
              ) : null}
            </View>

            <View style={styles.timelineMiddle}>
              <Text
                style={[
                  styles.timelineTitle,
                  isSmall && styles.timelineTitleSmall,
                ]}
                numberOfLines={1}
              >
                {item.title}
              </Text>

              <Text
                style={[
                  styles.timelineSubtitle,
                  isSmall && styles.timelineSubtitleSmall,
                ]}
                numberOfLines={1}
              >
                {item.subtitle}
              </Text>
            </View>

            <Text
              style={[styles.timelineBy, isSmall && styles.timelineBySmall]}
              numberOfLines={1}
            >
              {item.by}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

function getStatusStyle(status) {
  if (status === 'Completed') {
    return {
      color: COLORS.green,
      bg: COLORS.greenSoft,
      border: '#A7E3AD',
    };
  }

  if (status === 'Reviewed') {
    return {
      color: COLORS.blue,
      bg: COLORS.blueSoft,
      border: '#BBD5FF',
    };
  }

  return {
    color: COLORS.orange,
    bg: COLORS.orangeSoft,
    border: '#F7C99F',
  };
}

function getDetailStatusStyle(status) {
  if (status === 'Completed') {
    return {
      label: 'Completed',
      color: COLORS.green,
      bg: COLORS.greenSoft,
      border: '#A7E3AD',
    };
  }

  if (status === 'Reviewed') {
    return {
      label: 'In Review',
      color: COLORS.blue,
      bg: COLORS.blueSoft,
      border: '#BBD5FF',
    };
  }

  return {
    label: 'Pending',
    color: COLORS.orange,
    bg: COLORS.orangeSoft,
    border: '#F7C99F',
  };
}

function getPriorityStyle(priority) {
  if (priority === 'High') {
    return {
      color: COLORS.red,
      bg: COLORS.redSoft,
      border: '#FFC3CC',
    };
  }

  if (priority === 'Low') {
    return {
      color: COLORS.green,
      bg: COLORS.greenSoft,
      border: '#A7E3AD',
    };
  }

  return {
    color: COLORS.orange,
    bg: COLORS.orangeSoft,
    border: '#F7C99F',
  };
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

  detailScrollContent: {
    paddingTop: Platform.OS === 'android' ? 6 : 2,
  },

  header: {
    minHeight: 64,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  detailHeader: {
    minHeight: 66,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
    flexDirection: 'row',
    alignItems: 'center',
  },

  backButton: {
    width: 42,
    height: 50,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },

  logoWrap: {
    flex: 1,
    height: 60,
    justifyContent: 'center',
  },

  detailLogoWrap: {
    flex: 1,
    height: 60,
    justifyContent: 'center',
  },

  logo: {
    width: 170,
    height: 42,
  },

  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },

  notificationBadge: {
    position: 'absolute',
    top: 3,
    right: 0,
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: COLORS.navy,
    borderWidth: 2,
    borderColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },

  notificationBadgeText: {
    color: COLORS.white,
    fontSize: 11.5,
    fontWeight: '900',
  },

  titleBlock: {
    paddingTop: 23,
  },

  pageTitle: {
    color: COLORS.navy,
    fontSize: 31,
    lineHeight: 37,
    fontWeight: '900',
  },

  pageTitleSmall: {
    fontSize: 25,
    lineHeight: 31,
  },

  pageSubtitle: {
    marginTop: 7,
    color: COLORS.muted,
    fontSize: 15,
    lineHeight: 21,
    fontWeight: '600',
  },

  pageSubtitleSmall: {
    fontSize: 13,
    lineHeight: 19,
  },

  filtersScroll: {
    marginTop: 25,
  },

  filtersRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 4,
  },

  filterPill: {
    height: 42,
    minWidth: 84,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    paddingHorizontal: 16,
  },

  filterPillSmall: {
    height: 38,
    minWidth: 72,
    paddingHorizontal: 12,
    marginRight: 8,
  },

  filterPillActive: {
    backgroundColor: COLORS.navy,
    borderColor: COLORS.navy,
  },

  filterText: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '800',
  },

  filterTextSmall: {
    fontSize: 12.5,
  },

  filterTextActive: {
    color: COLORS.white,
    fontWeight: '900',
  },

  searchRow: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },

  searchBox: {
    flex: 1,
    height: 52,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.line,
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
    fontSize: 14.5,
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
    borderRadius: 14,
    marginLeft: 9,
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },

  statsCard: {
    marginTop: 22,
    minHeight: 128,
    borderRadius: 16,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 8,
    ...SHADOW,
  },

  statItem: {
    minHeight: 100,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 2,
  },

  statIconCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },

  statIconCircleSmall: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginBottom: 6,
  },

  statValue: {
    color: COLORS.navy,
    fontSize: 25,
    lineHeight: 29,
    fontWeight: '900',
    textAlign: 'center',
  },

  statValueSmall: {
    fontSize: 21,
    lineHeight: 25,
  },

  statLabel: {
    marginTop: 5,
    color: COLORS.muted,
    fontSize: 11.5,
    lineHeight: 15,
    fontWeight: '700',
    textAlign: 'center',
  },

  statLabelSmall: {
    fontSize: 9.5,
    lineHeight: 13,
  },

  reportsCard: {
    marginTop: 22,
    borderRadius: 16,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 12,
    paddingVertical: 7,
    ...SHADOW,
  },

  reportRow: {
    minHeight: 82,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
    paddingVertical: 10,
  },

  reportRowLast: {
    borderBottomWidth: 0,
  },

  reportIconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },

  reportBody: {
    flex: 1,
    minWidth: 0,
  },

  reportTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  reportContent: {
    flex: 1,
    minWidth: 0,
    paddingRight: 8,
  },

  reportTitle: {
    color: COLORS.text,
    fontSize: 14.4,
    lineHeight: 19,
    fontWeight: '900',
  },

  reportTitleSmall: {
    fontSize: 13,
    lineHeight: 18,
  },

  reportSubtitle: {
    marginTop: 3,
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 17,
    fontWeight: '600',
  },

  reportSubtitleSmall: {
    fontSize: 11,
    lineHeight: 16,
  },

  reportMetaRow: {
    marginTop: 7,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  reportDate: {
    color: COLORS.muted,
    fontSize: 11.5,
    fontWeight: '800',
  },

  reportDateSmall: {
    fontSize: 10.5,
  },

  statusPill: {
    minWidth: 82,
    height: 27,
    borderRadius: 7,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },

  statusPillSmall: {
    minWidth: 74,
    height: 25,
    paddingHorizontal: 6,
  },

  statusText: {
    fontSize: 11,
    fontWeight: '900',
  },

  statusTextSmall: {
    fontSize: 10,
  },

  emptyBox: {
    minHeight: 190,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 26,
  },

  emptyIconCircle: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: COLORS.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 13,
  },

  emptyTitle: {
    color: COLORS.navy,
    fontSize: 17,
    fontWeight: '900',
  },

  emptyText: {
    marginTop: 6,
    color: COLORS.muted,
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },

  detailTitleBlock: {
    paddingTop: 22,
  },

  detailPageTitle: {
    color: COLORS.navy,
    fontSize: 31,
    lineHeight: 37,
    fontWeight: '900',
  },

  detailPageTitleSmall: {
    fontSize: 26,
    lineHeight: 32,
  },

  detailPageSubtitle: {
    marginTop: 6,
    color: COLORS.muted,
    fontSize: 15,
    lineHeight: 21,
    fontWeight: '600',
  },

  detailPageSubtitleSmall: {
    fontSize: 13,
    lineHeight: 19,
  },

  detailHeroCard: {
    marginTop: 22,
    borderRadius: 16,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 14,
    paddingVertical: 16,
    ...SHADOW,
  },

  detailHeroTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  detailHeroIcon: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  detailHeroTextBox: {
    flex: 1,
    minWidth: 0,
  },

  detailReportTitle: {
    color: COLORS.text,
    fontSize: 20,
    lineHeight: 25,
    fontWeight: '900',
  },

  detailReportTitleSmall: {
    fontSize: 17,
    lineHeight: 22,
  },

  detailAuthor: {
    marginTop: 4,
    color: COLORS.text,
    fontSize: 16,
    lineHeight: 21,
    fontWeight: '600',
  },

  detailAuthorSmall: {
    fontSize: 14,
    lineHeight: 19,
  },

  mobileInfoGrid: {
    marginTop: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -4,
  },

  infoBox: {
    width: '50%',
    paddingHorizontal: 4,
    marginBottom: 8,
  },

  infoBoxLabel: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '800',
  },

  infoBoxLabelSmall: {
    fontSize: 10.8,
    lineHeight: 15,
  },

  infoBoxValue: {
    marginTop: 5,
    color: COLORS.text,
    fontSize: 14,
    lineHeight: 19,
    fontWeight: '900',
  },

  infoBoxValueSmall: {
    fontSize: 12.5,
    lineHeight: 17,
  },

  detailStatusPill: {
    alignSelf: 'flex-start',
    marginTop: 6,
    minHeight: 28,
    borderRadius: 7,
    borderWidth: 1,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  detailStatusText: {
    fontSize: 11.5,
    fontWeight: '900',
  },

  detailStatusTextSmall: {
    fontSize: 10.5,
  },

  detailSectionCard: {
    marginTop: 16,
    borderRadius: 16,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 15,
    paddingTop: 15,
    paddingBottom: 14,
    ...SHADOW,
  },

  detailSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  detailSectionTitle: {
    flex: 1,
    color: COLORS.navy,
    fontSize: 18,
    lineHeight: 23,
    fontWeight: '900',
  },

  detailSectionTitleSmall: {
    fontSize: 16,
    lineHeight: 21,
  },

  sectionIconBox: {
    width: 42,
    height: 42,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },

  bulletList: {
    marginTop: 8,
  },

  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 8,
  },

  bulletDot: {
    color: COLORS.navy,
    fontSize: 20,
    lineHeight: 20,
    fontWeight: '900',
    marginRight: 10,
  },

  bulletText: {
    flex: 1,
    color: COLORS.text,
    fontSize: 14.2,
    lineHeight: 20,
    fontWeight: '600',
  },

  bulletTextSmall: {
    fontSize: 12.5,
    lineHeight: 18,
  },

  attachmentsScroll: {
    paddingTop: 12,
    paddingRight: 6,
  },

  attachmentCard: {
    width: 172,
    minHeight: 56,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D4DAE5',
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    marginRight: 10,
  },

  attachmentCardSmall: {
    width: 150,
  },

  attachmentCardLast: {
    marginRight: 0,
  },

  attachmentTextBox: {
    flex: 1,
    minWidth: 0,
    marginLeft: 8,
  },

  attachmentName: {
    color: COLORS.text,
    fontSize: 12.2,
    fontWeight: '800',
  },

  attachmentNameSmall: {
    fontSize: 11,
  },

  attachmentSize: {
    marginTop: 3,
    color: COLORS.muted,
    fontSize: 11,
    fontWeight: '600',
  },

  timelineCard: {
    marginTop: 16,
    borderRadius: 16,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 15,
    paddingTop: 15,
    paddingBottom: 14,
    ...SHADOW,
  },

  timelineBody: {
    marginTop: 12,
  },

  timelineRow: {
    flexDirection: 'row',
    minHeight: 50,
  },

  timelineLeft: {
    width: 43,
    alignItems: 'center',
  },

  timelineIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },

  timelineLine: {
    width: 2,
    flex: 1,
  },

  timelineMiddle: {
    flex: 1,
    minWidth: 0,
    paddingRight: 8,
  },

  timelineTitle: {
    color: COLORS.text,
    fontSize: 13.2,
    fontWeight: '900',
  },

  timelineTitleSmall: {
    fontSize: 12,
  },

  timelineSubtitle: {
    marginTop: 3,
    color: COLORS.text,
    fontSize: 11.4,
    fontWeight: '600',
  },

  timelineSubtitleSmall: {
    fontSize: 10.3,
  },

  timelineBy: {
    width: 134,
    color: COLORS.muted,
    fontSize: 11.5,
    fontWeight: '700',
    textAlign: 'right',
  },

  timelineBySmall: {
    width: 92,
    fontSize: 10,
  },

  detailActions: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    minHeight: Platform.OS === 'ios' ? 92 : 82,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.line,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: Platform.OS === 'ios' ? 22 : 12,
  },

  commentButton: {
    flex: 1,
    height: 56,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.navy,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginRight: 10,
  },

  commentButtonText: {
    marginLeft: 8,
    color: COLORS.navy,
    fontSize: 15,
    fontWeight: '900',
  },

  approveButton: {
    flex: 1,
    height: 56,
    borderRadius: 10,
    backgroundColor: COLORS.navy,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },

  approveButtonText: {
    marginLeft: 8,
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '900',
  },

  actionButtonTextSmall: {
    fontSize: 12.5,
  },
});