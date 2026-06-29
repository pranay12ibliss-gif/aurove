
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
  muted: '#596174',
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
  teal: '#00A394',
  tealSoft: '#E7F8F7',
  purple: '#8A42E8',
  purpleSoft: '#F3EAFE',
  chartBlue: '#1248D8',
  track: '#E1E4EB',
};

const SHADOW = {
  shadowColor: '#0B1F3D',
  shadowOpacity: 0.08,
  shadowRadius: 10,
  shadowOffset: { width: 0, height: 5 },
  elevation: 4,
};

const performanceCards = [
  {
    title: 'Productivity',
    value: '81%',
    change: '7%',
    icon: 'analytics-outline',
    color: COLORS.chartBlue,
    bg: COLORS.blueSoft,
  },
  {
    title: 'Task Completion',
    value: '78%',
    change: '6%',
    icon: 'checkbox-outline',
    color: COLORS.green,
    bg: COLORS.greenSoft,
  },
  {
    title: 'Quality Score',
    value: '92%',
    change: '4%',
    icon: 'ribbon-outline',
    color: COLORS.orange,
    bg: COLORS.orangeSoft,
  },
  {
    title: 'Attendance',
    value: '94%',
    change: '3%',
    icon: 'person-outline',
    color: COLORS.teal,
    bg: COLORS.tealSoft,
  },
];

const trendData = [
  { day: 'Mon', value: 72 },
  { day: 'Tue', value: 76 },
  { day: 'Wed', value: 82 },
  { day: 'Thu', value: 85 },
  { day: 'Fri', value: 80 },
];

const topTeams = [
  {
    name: 'Sales Support',
    score: 92,
    change: '8%',
    color: COLORS.chartBlue,
    bg: COLORS.blueSoft,
  },
  {
    name: 'CRM',
    score: 88,
    change: '6%',
    color: COLORS.green,
    bg: COLORS.greenSoft,
  },
  {
    name: 'Operations',
    score: 84,
    change: '5%',
    color: COLORS.orange,
    bg: COLORS.orangeSoft,
  },
  {
    name: 'Telecalling',
    score: 76,
    change: '4%',
    color: COLORS.teal,
    bg: COLORS.tealSoft,
  },
];

const kpiCards = [
  {
    title: 'Lead Follow-up Rate',
    value: '88%',
    change: '8%',
    icon: 'locate-outline',
    color: COLORS.blue,
    bg: COLORS.blueSoft,
  },
  {
    title: 'Report Turnaround',
    value: '95%',
    change: '5%',
    icon: 'time-outline',
    color: COLORS.green,
    bg: COLORS.greenSoft,
  },
  {
    title: 'Issue Resolution',
    value: '90%',
    change: '6%',
    icon: 'construct-outline',
    color: COLORS.orange,
    bg: COLORS.orangeSoft,
  },
  {
    title: 'Coordination Success',
    value: '92%',
    change: '7%',
    icon: 'people',
    color: COLORS.teal,
    bg: COLORS.tealSoft,
  },
];

const kpiRows = [
  {
    name: 'Lead Follow-up Rate',
    target: '80%',
    achieved: '88%',
    status: 'On Track',
    icon: 'locate-outline',
    color: COLORS.blue,
    bg: COLORS.blueSoft,
  },
  {
    name: 'Report Turnaround Time',
    target: '90%',
    achieved: '95%',
    status: 'On Track',
    icon: 'time-outline',
    color: COLORS.green,
    bg: COLORS.greenSoft,
  },
  {
    name: 'Issue Resolution Rate',
    target: '85%',
    achieved: '90%',
    status: 'On Track',
    icon: 'construct-outline',
    color: COLORS.orange,
    bg: COLORS.orangeSoft,
  },
  {
    name: 'Coordination Success Rate',
    target: '90%',
    achieved: '92%',
    status: 'On Track',
    icon: 'people',
    color: COLORS.teal,
    bg: COLORS.tealSoft,
  },
  {
    name: 'Team KPI Score',
    target: '85%',
    achieved: '87%',
    status: 'On Track',
    icon: 'bar-chart',
    color: COLORS.purple,
    bg: COLORS.purpleSoft,
  },
];

const highlights = [
  {
    title: 'CRM follow-up target exceeded by 8%',
    subtitle: "Your team's lead follow-up rate is above the target this week.",
    icon: 'trending-up-outline',
    color: COLORS.green,
    bg: COLORS.greenSoft,
    route: 'DepartmentPerformance',
  },
  {
    title: 'Operations response time improved',
    subtitle: 'Report turnaround time has improved by 5% compared to last week.',
    icon: 'flash-outline',
    color: COLORS.blue,
    bg: COLORS.blueSoft,
    route: 'DepartmentReports',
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

  safeNavigate(navigation, 'DepartmentManagerDashboard');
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

export function DepartmentPerformanceScreen({ navigation }) {
  const { width } = useWindowDimensions();
  const { isSmall, pagePadding, contentWidth, gap, useTwoColumns } =
    useMobileLayout(width);

  const cardWidth = useMemo(() => {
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
              paddingBottom: Platform.OS === 'ios' ? 116 : 102,
            },
          ]}
        >
          <Header navigation={navigation} pagePadding={pagePadding} />

          <View style={styles.titleBlock}>
            <Text
              style={[styles.pageTitle, isSmall && styles.pageTitleSmall]}
              numberOfLines={2}
            >
              Performance Overview
            </Text>

            <View style={styles.rolePill}>
              <Text style={styles.rolePillText}>Department Manager</Text>
            </View>

            <Text style={[styles.subtitle, isSmall && styles.subtitleSmall]}>
              Monitor team output, task completion and department efficiency.
            </Text>
          </View>

          <View style={styles.gridRow}>
            {performanceCards.map((item, index) => {
              const marginRight = useTwoColumns
                ? index % 2 === 0
                  ? gap
                  : 0
                : index === performanceCards.length - 1
                  ? 0
                  : gap;

              return (
                <MetricCard
                  key={item.title}
                  item={item}
                  width={cardWidth}
                  marginRight={marginRight}
                  isSmall={isSmall}
                  useTwoColumns={useTwoColumns}
                  onPress={() =>
                    safeNavigate(navigation, 'DepartmentTeamKPIs', {
                      metric: item,
                    })
                  }
                />
              );
            })}
          </View>

          <PerformanceTrendCard
            contentWidth={contentWidth}
            navigation={navigation}
            isSmall={isSmall}
          />

          <TopPerformingTeamsCard navigation={navigation} isSmall={isSmall} />
        </ScrollView>

        <DepartmentManagerBottomNavigation
          navigation={navigation}
          activeTab="KPIs"
        />
      </View>
    </SafeAreaView>
  );
}

function DepartmentTeamKPIsScreen({ navigation }) {
  const { width } = useWindowDimensions();
  const { isSmall, pagePadding, contentWidth, gap, useTwoColumns } =
    useMobileLayout(width);

  const cardWidth = useMemo(() => {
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
              paddingBottom: Platform.OS === 'ios' ? 116 : 102,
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
              Team KPIs
            </Text>

            <Text style={[styles.subtitle, isSmall && styles.subtitleSmall]}>
              Track department KPI targets and achievement status.
            </Text>
          </View>

          <View style={styles.gridRow}>
            {kpiCards.map((item, index) => {
              const marginRight = useTwoColumns
                ? index % 2 === 0
                  ? gap
                  : 0
                : index === kpiCards.length - 1
                  ? 0
                  : gap;

              return (
                <MetricCard
                  key={item.title}
                  item={item}
                  width={cardWidth}
                  marginRight={marginRight}
                  isSmall={isSmall}
                  useTwoColumns={useTwoColumns}
                  onPress={() =>
                    safeNavigate(navigation, 'DepartmentPerformance', {
                      metric: item,
                    })
                  }
                />
              );
            })}
          </View>

          <KpiOverviewCard isSmall={isSmall} />

          <KpiHighlightsCard navigation={navigation} isSmall={isSmall} />
        </ScrollView>

        <DepartmentManagerBottomNavigation
          navigation={navigation}
          activeTab="KPIs"
        />
      </View>
    </SafeAreaView>
  );
}

export default DepartmentTeamKPIsScreen;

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
        style={styles.backButton}
        onPress={() => safeGoBack(navigation)}
      >
        <Ionicons name="arrow-back" size={25} color={COLORS.navy} />
      </TouchableOpacity>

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
        <Ionicons name="notifications-outline" size={28} color={COLORS.navy} />

        <View style={styles.notificationBadge}>
          <Text style={styles.notificationBadgeText}>3</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

function MetricCard({
  item,
  width,
  marginRight,
  isSmall,
  useTwoColumns,
  onPress,
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.88}
      style={[
        styles.metricCard,
        {
          width,
          marginRight,
        },
        useTwoColumns && styles.metricCardTwoColumn,
      ]}
      onPress={onPress}
    >
      <View
        style={[
          styles.metricIconCircle,
          isSmall && styles.metricIconCircleSmall,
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
          styles.metricTitle,
          isSmall && styles.metricTitleSmall,
          useTwoColumns && styles.metricTitleTwoColumn,
        ]}
        numberOfLines={2}
        adjustsFontSizeToFit
        minimumFontScale={0.78}
      >
        {item.title}
      </Text>

      <Text
        style={[
          styles.metricValue,
          isSmall && styles.metricValueSmall,
          useTwoColumns && styles.metricValueTwoColumn,
        ]}
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.78}
      >
        {item.value}
      </Text>

      <View style={styles.metricChangeRow}>
        <Ionicons name="arrow-up" size={13} color={COLORS.green} />

        <Text style={[styles.metricChange, isSmall && styles.metricChangeSmall]}>
          {item.change}
        </Text>

        <Text
          style={[
            styles.metricChangeMuted,
            isSmall && styles.metricChangeMutedSmall,
          ]}
          numberOfLines={1}
        >
          vs last week
        </Text>
      </View>
    </TouchableOpacity>
  );
}

function PerformanceTrendCard({ contentWidth, navigation, isSmall }) {
  const chartWidth = Math.max(contentWidth - 52, 248);
  const chartHeight = isSmall ? 195 : 212;

  return (
    <View style={styles.trendCard}>
      <View style={styles.cardHeaderRow}>
        <View style={styles.cardTitleRow}>
          <Text
            style={[styles.cardTitle, isSmall && styles.cardTitleSmall]}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.78}
          >
            Performance Trend
          </Text>

          <Text
            style={[styles.cardTitleMuted, isSmall && styles.cardTitleMutedSmall]}
            numberOfLines={1}
          >
            (This Week)
          </Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.86}
          style={styles.viewButton}
          onPress={() => safeNavigate(navigation, 'DepartmentTeamKPIs')}
        >
          <Text style={styles.viewButtonText}>View</Text>
          <Ionicons name="chevron-forward" size={15} color={COLORS.navy} />
        </TouchableOpacity>
      </View>

      <View style={styles.chartOuter}>
        <View style={[styles.yLabels, { height: chartHeight }]}>
          {['100%', '80%', '60%', '40%', '20%', '0%'].map((label, index) => (
            <Text
              key={label}
              style={[
                styles.yLabel,
                {
                  top: 10 + index * ((chartHeight - 52) / 5) - 8,
                },
              ]}
            >
              {label}
            </Text>
          ))}
        </View>

        <LineChart width={chartWidth} height={chartHeight} isSmall={isSmall} />
      </View>

      <View style={styles.legendRow}>
        <View style={styles.legendLine} />
        <Text style={[styles.legendText, isSmall && styles.legendTextSmall]}>
          Overall Performance (%)
        </Text>
      </View>
    </View>
  );
}

function LineChart({ width, height, isSmall }) {
  const top = 12;
  const bottom = 44;
  const leftInset = isSmall ? 22 : 27;
  const rightInset = isSmall ? 16 : 22;
  const plotHeight = height - top - bottom;
  const plotWidth = width - leftInset - rightInset;
  const bottomY = top + plotHeight;

  const points = trendData.map((item, index) => {
    const x = leftInset + (plotWidth / (trendData.length - 1)) * index;
    const y = top + ((100 - item.value) / 100) * plotHeight;

    return {
      ...item,
      x,
      y,
    };
  });

  const minPointY = Math.min(...points.map(point => point.y));
  const firstPoint = points[0];
  const lastPoint = points[points.length - 1];

  return (
    <View style={[styles.chartArea, { width, height }]}>
      {[100, 80, 60, 40, 20, 0].map(value => {
        const y = top + ((100 - value) / 100) * plotHeight;

        return (
          <View
            key={value}
            style={[
              styles.gridLine,
              {
                top: y,
                left: 0,
                width,
              },
            ]}
          />
        );
      })}

      <View
        style={[
          styles.chartFill,
          {
            left: firstPoint.x,
            width: lastPoint.x - firstPoint.x,
            top: minPointY + 8,
            height: bottomY - minPointY - 8,
          },
        ]}
      />

      {points.slice(0, -1).map((point, index) => {
        const next = points[index + 1];

        return (
          <View
            key={`${point.day}-${next.day}`}
            style={[styles.trendLine, getLineSegmentStyle(point, next)]}
          />
        );
      })}

      {points.map(point => (
        <View key={point.day}>
          <Text
            style={[
              styles.pointValue,
              isSmall && styles.pointValueSmall,
              {
                left: point.x - 19,
                top: point.y - 25,
              },
            ]}
          >
            {point.value}%
          </Text>

          <View
            style={[
              styles.pointDot,
              {
                left: point.x - 5,
                top: point.y - 5,
              },
            ]}
          />
        </View>
      ))}

      {points.map(point => (
        <Text
          key={`${point.day}-label`}
          style={[
            styles.xLabel,
            isSmall && styles.xLabelSmall,
            {
              left: point.x - 20,
              top: bottomY + 14,
            },
          ]}
        >
          {point.day}
        </Text>
      ))}

      <View
        style={[
          styles.xAxisLine,
          {
            left: 0,
            top: bottomY,
            width,
          },
        ]}
      />
    </View>
  );
}

function getLineSegmentStyle(start, end) {
  const lineHeight = 3;
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const length = Math.sqrt(dx * dx + dy * dy);
  const angle = Math.atan2(dy, dx);

  return {
    left: (start.x + end.x - length) / 2,
    top: (start.y + end.y - lineHeight) / 2,
    width: length,
    height: lineHeight,
    transform: [{ rotate: `${angle}rad` }],
  };
}

function TopPerformingTeamsCard({ navigation, isSmall }) {
  return (
    <View style={styles.teamsCard}>
      <View style={styles.cardHeaderRow}>
        <Text
          style={[styles.cardTitle, isSmall && styles.cardTitleSmall]}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.78}
        >
          Top Performing Teams
        </Text>

        <TouchableOpacity
          activeOpacity={0.86}
          style={styles.viewButton}
          onPress={() => safeNavigate(navigation, 'DepartmentTeamKPIs')}
        >
          <Text style={styles.viewButtonText}>View All</Text>
          <Ionicons name="chevron-forward" size={15} color={COLORS.navy} />
        </TouchableOpacity>
      </View>

      <View style={styles.teamList}>
        {topTeams.map((team, index) => (
          <TeamRow
            key={team.name}
            team={team}
            isSmall={isSmall}
            isLast={index === topTeams.length - 1}
          />
        ))}
      </View>
    </View>
  );
}

function TeamRow({ team, isSmall, isLast }) {
  return (
    <TouchableOpacity
      activeOpacity={0.87}
      style={[styles.teamRow, isLast && styles.noBorder]}
    >
      <View style={[styles.teamIconCircle, { backgroundColor: team.bg }]}>
        <Ionicons
          name="people-outline"
          size={isSmall ? 19 : 21}
          color={team.color}
        />
      </View>

      <View style={styles.teamMiddle}>
        <Text
          style={[styles.teamName, isSmall && styles.teamNameSmall]}
          numberOfLines={1}
        >
          {team.name}
        </Text>

        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${team.score}%` }]} />
        </View>
      </View>

      <View style={styles.teamRight}>
        <Text
          style={[styles.teamScore, isSmall && styles.teamScoreSmall]}
          numberOfLines={1}
        >
          {team.score}%
        </Text>

        <View style={styles.teamChangeBox}>
          <Ionicons name="arrow-up" size={12} color={COLORS.green} />

          <Text style={[styles.teamChange, isSmall && styles.teamChangeSmall]}>
            {team.change}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

function KpiOverviewCard({ isSmall }) {
  const targetWidth = isSmall ? 46 : 58;
  const achievedWidth = isSmall ? 54 : 64;
  const statusWidth = isSmall ? 67 : 78;

  return (
    <View style={styles.overviewCard}>
      <View style={styles.overviewHeader}>
        <Text
          style={[styles.cardTitle, isSmall && styles.cardTitleSmall]}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.78}
        >
          Team KPI Overview
        </Text>

        <View style={styles.dateRow}>
          <Ionicons name="calendar-outline" size={15} color={COLORS.muted} />
          <Text style={[styles.dateText, isSmall && styles.dateTextSmall]}>
            May 16, 2025
          </Text>
        </View>
      </View>

      <View style={styles.tableHeader}>
        <Text style={[styles.kpiHeaderText, styles.kpiColumn]}>KPI</Text>

        <Text style={[styles.tableHeadText, { width: targetWidth }]}>
          Target
        </Text>

        <Text style={[styles.tableHeadText, { width: achievedWidth }]}>
          Achieved
        </Text>

        <Text style={[styles.tableHeadText, { width: statusWidth }]}>
          Status
        </Text>
      </View>

      {kpiRows.map((item, index) => (
        <KpiOverviewRow
          key={item.name}
          item={item}
          isLast={index === kpiRows.length - 1}
          isSmall={isSmall}
          targetWidth={targetWidth}
          achievedWidth={achievedWidth}
          statusWidth={statusWidth}
        />
      ))}
    </View>
  );
}

function KpiOverviewRow({
  item,
  isLast,
  isSmall,
  targetWidth,
  achievedWidth,
  statusWidth,
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.88}
      style={[styles.tableRow, isLast && styles.noBorder]}
    >
      <View style={styles.kpiColumn}>
        <View
          style={[
            styles.tableIconCircle,
            isSmall && styles.tableIconCircleSmall,
            { backgroundColor: item.bg },
          ]}
        >
          <Ionicons
            name={item.icon}
            size={isSmall ? 18 : 21}
            color={item.color}
          />
        </View>

        <Text
          style={[styles.kpiName, isSmall && styles.kpiNameSmall]}
          numberOfLines={2}
        >
          {item.name}
        </Text>
      </View>

      <Text
        style={[
          styles.tableValue,
          isSmall && styles.tableValueSmall,
          { width: targetWidth },
        ]}
        numberOfLines={1}
      >
        {item.target}
      </Text>

      <Text
        style={[
          styles.tableValue,
          isSmall && styles.tableValueSmall,
          { width: achievedWidth },
        ]}
        numberOfLines={1}
      >
        {item.achieved}
      </Text>

      <View style={[styles.statusBox, { width: statusWidth }]}>
        <View style={[styles.statusPill, isSmall && styles.statusPillSmall]}>
          <Text
            style={[styles.statusText, isSmall && styles.statusTextSmall]}
            numberOfLines={1}
          >
            {item.status}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

function KpiHighlightsCard({ navigation, isSmall }) {
  return (
    <View style={styles.highlightsCard}>
      <View style={styles.highlightsHeader}>
        <Text style={[styles.cardTitle, isSmall && styles.cardTitleSmall]}>
          KPI Highlights
        </Text>
      </View>

      {highlights.map((item, index) => (
        <TouchableOpacity
          key={item.title}
          activeOpacity={0.88}
          style={[
            styles.highlightRow,
            index === highlights.length - 1 && styles.noBorder,
          ]}
          onPress={() => safeNavigate(navigation, item.route, { highlight: item })}
        >
          <View style={[styles.highlightIconCircle, { backgroundColor: item.bg }]}>
            <Ionicons
              name={item.icon}
              size={isSmall ? 21 : 24}
              color={item.color}
            />
          </View>

          <View style={styles.highlightTextBox}>
            <Text
              style={[styles.highlightTitle, isSmall && styles.highlightTitleSmall]}
              numberOfLines={2}
            >
              {item.title}
            </Text>

            <Text
              style={[
                styles.highlightSubtitle,
                isSmall && styles.highlightSubtitleSmall,
              ]}
              numberOfLines={2}
            >
              {item.subtitle}
            </Text>
          </View>

          <Ionicons name="chevron-forward" size={23} color={COLORS.muted} />
        </TouchableOpacity>
      ))}
    </View>
  );
}

function DepartmentManagerBottomNavigation({ navigation, activeTab = 'KPIs' }) {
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
              size={active ? 26 : 25}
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
    minHeight: 68,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
  },

  backButton: {
    width: 39,
    height: 52,
    borderRadius: 20,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },

  logoWrap: {
    flex: 1,
    height: 66,
    justifyContent: 'center',
  },

  logo: {
    width: 164,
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
    top: 2,
    right: 0,
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: COLORS.navy,
    borderWidth: 2.5,
    borderColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },

  notificationBadgeText: {
    color: COLORS.white,
    fontSize: 11.5,
    lineHeight: 14,
    fontWeight: '900',
  },

  titleBlock: {
    paddingTop: 16,
  },

  pageTitle: {
    color: COLORS.navy,
    fontSize: 29,
    lineHeight: 35,
    fontWeight: '900',
    letterSpacing: -0.4,
  },

  pageTitleSmall: {
    fontSize: 24.5,
    lineHeight: 30,
  },

  rolePill: {
    marginTop: 9,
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
    fontSize: 14.5,
    lineHeight: 21,
    fontWeight: '600',
    maxWidth: 345,
  },

  subtitleSmall: {
    fontSize: 12.8,
    lineHeight: 18.5,
  },

  gridRow: {
    marginTop: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  metricCard: {
    minHeight: 128,
    borderRadius: 16,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 5,
    paddingVertical: 12,
    marginBottom: 10,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOW,
  },

  metricCardTwoColumn: {
    minHeight: 132,
    paddingHorizontal: 9,
  },

  metricIconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },

  metricIconCircleSmall: {
    width: 45,
    height: 45,
    borderRadius: 23,
  },

  metricTitle: {
    marginTop: 10,
    minHeight: 32,
    color: COLORS.text,
    fontSize: 11.7,
    lineHeight: 15,
    fontWeight: '900',
    textAlign: 'center',
  },

  metricTitleSmall: {
    fontSize: 10.8,
    lineHeight: 14,
  },

  metricTitleTwoColumn: {
    fontSize: 13.2,
    lineHeight: 17,
  },

  metricValue: {
    marginTop: 4,
    color: COLORS.navy,
    fontSize: 29,
    lineHeight: 34,
    fontWeight: '900',
    letterSpacing: -0.4,
  },

  metricValueSmall: {
    fontSize: 25,
    lineHeight: 30,
  },

  metricValueTwoColumn: {
    fontSize: 31,
    lineHeight: 36,
  },

  metricChangeRow: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  metricChange: {
    marginLeft: 4,
    color: COLORS.green,
    fontSize: 12,
    lineHeight: 15,
    fontWeight: '900',
  },

  metricChangeSmall: {
    fontSize: 10.8,
  },

  metricChangeMuted: {
    marginLeft: 4,
    color: COLORS.muted,
    fontSize: 10.2,
    lineHeight: 14,
    fontWeight: '600',
  },

  metricChangeMutedSmall: {
    fontSize: 9.2,
  },

  trendCard: {
    marginTop: 12,
    borderRadius: 17,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 12,
    paddingTop: 14,
    paddingBottom: 15,
    ...SHADOW,
  },

  teamsCard: {
    marginTop: 15,
    borderRadius: 17,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 12,
    paddingTop: 14,
    paddingBottom: 7,
    ...SHADOW,
  },

  cardHeaderRow: {
    minHeight: 39,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  cardTitleRow: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 6,
  },

  cardTitle: {
    flex: 1,
    color: COLORS.navy,
    fontSize: 18.5,
    lineHeight: 23,
    fontWeight: '900',
  },

  cardTitleSmall: {
    fontSize: 16,
    lineHeight: 20,
  },

  cardTitleMuted: {
    marginLeft: 3,
    color: COLORS.text,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '700',
  },

  cardTitleMutedSmall: {
    fontSize: 11.5,
  },

  viewButton: {
    minHeight: 32,
    borderRadius: 16,
    backgroundColor: '#EEF4FF',
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  viewButtonText: {
    color: COLORS.navy,
    fontSize: 12,
    fontWeight: '900',
    marginRight: 2,
  },

  chartOuter: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  yLabels: {
    width: 34,
    position: 'relative',
  },

  yLabel: {
    position: 'absolute',
    right: 6,
    color: COLORS.mutedDark,
    fontSize: 10.8,
    lineHeight: 14,
    fontWeight: '700',
  },

  chartArea: {
    position: 'relative',
  },

  gridLine: {
    position: 'absolute',
    height: 1,
    borderTopWidth: 1,
    borderTopColor: '#DDE4EF',
    borderStyle: 'dashed',
  },

  chartFill: {
    position: 'absolute',
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    backgroundColor: 'rgba(18, 72, 216, 0.08)',
  },

  trendLine: {
    position: 'absolute',
    borderRadius: 10,
    backgroundColor: COLORS.chartBlue,
  },

  pointDot: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.chartBlue,
  },

  pointValue: {
    position: 'absolute',
    width: 38,
    textAlign: 'center',
    color: COLORS.text,
    fontSize: 12,
    lineHeight: 15,
    fontWeight: '900',
  },

  pointValueSmall: {
    fontSize: 10.5,
  },

  xLabel: {
    position: 'absolute',
    width: 40,
    textAlign: 'center',
    color: COLORS.mutedDark,
    fontSize: 12,
    lineHeight: 15,
    fontWeight: '700',
  },

  xLabelSmall: {
    fontSize: 10.8,
  },

  xAxisLine: {
    position: 'absolute',
    height: 1,
    backgroundColor: '#D6DCE7',
  },

  legendRow: {
    marginTop: -4,
    minHeight: 23,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  legendLine: {
    width: 22,
    height: 4,
    borderRadius: 8,
    backgroundColor: COLORS.chartBlue,
    marginRight: 8,
  },

  legendText: {
    color: COLORS.muted,
    fontSize: 12,
    fontWeight: '700',
  },

  legendTextSmall: {
    fontSize: 10.8,
  },

  teamList: {
    marginTop: 4,
  },

  teamRow: {
    minHeight: 66,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
    flexDirection: 'row',
    alignItems: 'center',
  },

  teamIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  teamMiddle: {
    flex: 1,
    minWidth: 0,
    paddingRight: 9,
  },

  teamName: {
    color: COLORS.text,
    fontSize: 13.8,
    lineHeight: 18,
    fontWeight: '900',
  },

  teamNameSmall: {
    fontSize: 12.3,
  },

  progressTrack: {
    marginTop: 7,
    height: 6,
    borderRadius: 10,
    backgroundColor: COLORS.track,
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    borderRadius: 10,
    backgroundColor: COLORS.navy,
  },

  teamRight: {
    width: 55,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },

  teamScore: {
    color: COLORS.navy,
    fontSize: 19,
    lineHeight: 23,
    fontWeight: '900',
  },

  teamScoreSmall: {
    fontSize: 16,
  },

  teamChangeBox: {
    marginTop: 3,
    flexDirection: 'row',
    alignItems: 'center',
  },

  teamChange: {
    marginLeft: 3,
    color: COLORS.green,
    fontSize: 12,
    fontWeight: '900',
  },

  teamChangeSmall: {
    fontSize: 10.8,
  },

  overviewCard: {
    marginTop: 12,
    borderRadius: 17,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 11,
    paddingTop: 14,
    paddingBottom: 8,
    ...SHADOW,
  },

  overviewHeader: {
    minHeight: 38,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 6,
  },

  dateText: {
    marginLeft: 5,
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 15,
    fontWeight: '700',
  },

  dateTextSmall: {
    fontSize: 10.3,
  },

  tableHeader: {
    minHeight: 42,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
    flexDirection: 'row',
    alignItems: 'center',
  },

  kpiHeaderText: {
    color: COLORS.text,
    fontSize: 12.4,
    fontWeight: '800',
  },

  tableHeadText: {
    color: COLORS.text,
    fontSize: 11.4,
    fontWeight: '800',
    textAlign: 'center',
  },

  tableRow: {
    minHeight: 65,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
    flexDirection: 'row',
    alignItems: 'center',
  },

  noBorder: {
    borderBottomWidth: 0,
  },

  kpiColumn: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
  },

  tableIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },

  tableIconCircleSmall: {
    width: 33,
    height: 33,
    borderRadius: 17,
    marginRight: 6,
  },

  kpiName: {
    flex: 1,
    color: COLORS.text,
    fontSize: 13.6,
    lineHeight: 18,
    fontWeight: '900',
  },

  kpiNameSmall: {
    fontSize: 11.1,
    lineHeight: 14.5,
  },

  tableValue: {
    color: COLORS.text,
    fontSize: 16.5,
    lineHeight: 22,
    fontWeight: '800',
    textAlign: 'center',
  },

  tableValueSmall: {
    fontSize: 13.2,
    lineHeight: 18,
  },

  statusBox: {
    alignItems: 'center',
  },

  statusPill: {
    minHeight: 27,
    minWidth: 67,
    borderRadius: 8,
    backgroundColor: COLORS.greenSoft,
    borderWidth: 1,
    borderColor: '#BFE9C6',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 7,
  },

  statusPillSmall: {
    minHeight: 25,
    minWidth: 60,
    paddingHorizontal: 5,
  },

  statusText: {
    color: COLORS.green,
    fontSize: 11.2,
    lineHeight: 14,
    fontWeight: '900',
  },

  statusTextSmall: {
    fontSize: 9.5,
  },

  highlightsCard: {
    marginTop: 15,
    borderRadius: 17,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 12,
    paddingTop: 14,
    paddingBottom: 4,
    ...SHADOW,
  },

  highlightsHeader: {
    minHeight: 34,
    justifyContent: 'center',
  },

  highlightRow: {
    minHeight: 74,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
    flexDirection: 'row',
    alignItems: 'center',
  },

  highlightIconCircle: {
    width: 45,
    height: 45,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },

  highlightTextBox: {
    flex: 1,
    minWidth: 0,
    paddingRight: 8,
  },

  highlightTitle: {
    color: COLORS.text,
    fontSize: 14.4,
    lineHeight: 18.5,
    fontWeight: '900',
  },

  highlightTitleSmall: {
    fontSize: 12.2,
    lineHeight: 16,
  },

  highlightSubtitle: {
    marginTop: 3,
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '600',
  },

  highlightSubtitleSmall: {
    fontSize: 10.8,
    lineHeight: 14.5,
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