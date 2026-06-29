import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  COLORS,
  OperationsShell,
  PageTitle,
  SHADOW,
} from './OperationsShared';

const REPORT_DATA = {
  'Lead Source Report': {
    metricTitle: 'Top Channels',
    totalCount: '985 Total Leads',
    growth: '+14.2% MoM',
    breakdown: [
      { name: 'Google Ads Search', count: 425, pct: '43.1%', color: '#1A79C6' },
      { name: 'Meta Advertising', count: 286, pct: '29.0%', color: '#6E45C1' },
      { name: 'Offline & Referral', count: 184, pct: '18.7%', color: '#0BA16D' },
      { name: 'Direct Website traffic', count: 90, pct: '9.2%', color: '#F18F35' },
    ],
  },
  'Deal Conversion Report': {
    metricTitle: 'Conversion Stages',
    totalCount: '68 Conversions',
    growth: '+8.4% MoM',
    breakdown: [
      { name: 'Lead to Contact', count: 420, pct: '84.0%', color: '#0BA16D' },
      { name: 'Contact to Proposal', count: 180, pct: '42.8%', color: '#1A79C6' },
      { name: 'Proposal to Negotiation', count: 96, pct: '53.3%', color: '#6E45C1' },
      { name: 'Negotiation to Closed', count: 68, pct: '70.8%', color: '#089975' },
    ],
  },
  'Customer Activity Report': {
    metricTitle: 'Agent Actions Logged',
    totalCount: '1,420 Actions',
    growth: '+18.6% MoM',
    breakdown: [
      { name: 'Outbound Voice Calls', count: 720, pct: '50.7%', color: '#1A79C6' },
      { name: 'WhatsApp Updates', count: 480, pct: '33.8%', color: '#0BA16D' },
      { name: 'Corporate Meetings', count: 154, pct: '10.8%', color: '#6E45C1' },
      { name: 'Site Visits Arranged', count: 66, pct: '4.7%', color: '#F18F35' },
    ],
  },
};

export default function OperationsCRReportDetailsScreen({ navigation, route }) {
  const report = route?.params?.report || {
    label: 'CRM Report',
    icon: 'pie-chart-outline',
    color: COLORS.navy,
    bg: COLORS.track,
  };

  const details = REPORT_DATA[report.label] || {
    metricTitle: 'General Breakdowns',
    totalCount: '0 Items',
    growth: '0% growth',
    breakdown: [],
  };

  return (
    <OperationsShell navigation={navigation} active="Systems" hideProfile={true} showBack={true}>
      <PageTitle
        title={report.label}
        subtitle="Analytic breakdown of metrics, targets and growth trajectories."
      />

      <View style={localStyles.container}>
        {/* Metric Summary Header */}
        <View style={localStyles.headerCard}>
          <View style={[localStyles.iconWrap, { backgroundColor: report.bg }]}>
            <Ionicons name={report.icon} size={28} color={report.color} />
          </View>
          <View style={localStyles.headerMeta}>
            <Text style={localStyles.title}>{details.totalCount}</Text>
            <Text style={localStyles.subtitle}>{details.metricTitle}</Text>
          </View>
          <View style={localStyles.growthBadge}>
            <Ionicons name="trending-up-outline" size={14} color={COLORS.green} />
            <Text style={localStyles.growthText}>{details.growth}</Text>
          </View>
        </View>

        {/* Detailed Breakdown List */}
        <Text style={localStyles.sectionTitle}>Performance Breakdowns</Text>
        <View style={localStyles.breakdownCard}>
          {details.breakdown.map((item, idx) => (
            <View key={idx} style={localStyles.itemRow}>
              <View style={localStyles.itemInfo}>
                <View style={[localStyles.bullet, { backgroundColor: item.color }]} />
                <Text style={localStyles.itemName}>{item.name}</Text>
              </View>
              <View style={localStyles.itemMeta}>
                <Text style={localStyles.itemCount}>{item.count}</Text>
                <Text style={localStyles.itemPct}>{item.pct}</Text>
              </View>
              {/* Progress bar track */}
              <View style={localStyles.barContainer}>
                <View style={localStyles.barTrack}>
                  <View style={[localStyles.barFill, { width: item.pct, backgroundColor: item.color }]} />
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>
    </OperationsShell>
  );
}

const localStyles = StyleSheet.create({
  container: {
    marginTop: 10,
    paddingBottom: 20,
  },
  headerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: COLORS.white,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.line,
    ...SHADOW,
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerMeta: {
    flex: 1,
    marginLeft: 14,
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.navy,
  },
  subtitle: {
    fontSize: 12.5,
    fontWeight: '600',
    color: COLORS.muted,
    marginTop: 2,
  },
  growthBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.greenSoft,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  growthText: {
    fontSize: 11,
    color: COLORS.green,
    fontWeight: '800',
    marginLeft: 4,
  },
  sectionTitle: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.navy,
    marginTop: 10,
    marginBottom: 12,
  },
  breakdownCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 16,
    ...SHADOW,
  },
  itemRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.track,
  },
  itemInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '70%',
  },
  bullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  itemName: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.navy,
  },
  itemMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '30%',
    justifyContent: 'flex-end',
  },
  itemCount: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.navy,
    marginRight: 8,
  },
  itemPct: {
    fontSize: 11.5,
    color: COLORS.muted,
    fontWeight: '600',
  },
  barContainer: {
    width: '100%',
    marginTop: 8,
    paddingLeft: 16,
  },
  barTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.track,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 3,
  },
});
