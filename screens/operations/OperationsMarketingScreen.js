

import React, { useCallback, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Image,
  ScrollView,
  Linking,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { OperationsShell, SectionTitle, COLORS, SHADOW } from './OperationsShared';

const AVATAR_MALE = 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png';
const AVATAR_FEMALE = 'https://cdn-icons-png.flaticon.com/512/4140/4140047.png';

export const MARKETING_MANAGER_REPORTS_KEY = 'MARKETING_MANAGER_UPLOADED_REPORTS';

const REPORT_STORAGE_KEYS = [
  MARKETING_MANAGER_REPORTS_KEY,
  'MM_UPLOADED_REPORTS',
  'AUR_OV_MARKETING_MANAGER_REPORTS',
  'AUR_OV_MARKETING_PDF_REPORTS',
];

const PRESETS = [
  { key: 'today', label: 'Today' },
  { key: 'yesterday', label: 'Yesterday' },
  { key: 'thisWeek', label: 'This Week' },
  { key: 'thisMonth', label: 'This Month' },
];

const PERIOD_FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'daily', label: 'Daily' },
  { key: 'weekly', label: 'Weekly' },
  { key: 'monthly', label: 'Monthly' },
];

const CALENDAR_DAYS = [
  null, null, null, null, 1, 2, 3,
  4, 5, 6, 7, 8, 9, 10,
  11, 12, 13, 14, 15, 16, 17,
  18, 19, 20, 21, 22, 23, 24,
  25, 26, 27, 28, 29, 30, 31,
];

const MARKETING_EXECUTIVES = [
  {
    name: 'Anjali Mehta',
    role: 'Marketing Executive',
    phone: '+91 90909 12345',
    email: 'anjali.mehta@aurov.com',
    leads: '486 Leads',
    growth: '18.6%',
    avatar: AVATAR_FEMALE,
  },
  {
    name: 'Rohit Gupta',
    role: 'Marketing Executive',
    phone: '+91 93456 78901',
    email: 'rohit.gupta@aurov.com',
    leads: '362 Leads',
    growth: '16.4%',
    avatar: AVATAR_MALE,
  },
  {
    name: 'Sneha Reddy',
    role: 'Marketing Executive',
    phone: '+91 98760 12345',
    email: 'sneha.reddy@aurov.com',
    leads: '284 Leads',
    growth: '14.9%',
    avatar: AVATAR_FEMALE,
  },
  {
    name: 'Karan Shah',
    role: 'Marketing Executive',
    phone: '+91 99881 22334',
    email: 'karan.shah@aurov.com',
    leads: '218 Leads',
    growth: '12.7%',
    avatar: AVATAR_MALE,
  },
  {
    name: 'Priya Nair',
    role: 'Marketing Executive',
    phone: '+91 93210 44556',
    email: 'priya.nair@aurov.com',
    leads: '186 Leads',
    growth: '11.3%',
    avatar: AVATAR_FEMALE,
  },
  {
    name: 'Manish Rao',
    role: 'Marketing Executive',
    phone: '+91 91234 77889',
    email: 'manish.rao@aurov.com',
    leads: '154 Leads',
    growth: '10.2%',
    avatar: AVATAR_MALE,
  },
];

const REPORT_DATA = {
  default: {
    label: 'This Month',
    chartTitle: 'Campaign Performance (This Month)',
    chartRange: 'This Month',
    maxVal: 800,
    chartData: [
      { label: 'Digital Ads', value: 720, color: '#1A79C6' },
      { label: 'Social Media', value: 540, color: '#0BA16D' },
      { label: 'Email', value: 210, color: '#6E45C1' },
      { label: 'Events', value: 98, color: '#F18F35' },
    ],
  },
  today: {
    label: 'Today',
    chartTitle: 'Campaign Performance (Today)',
    chartRange: 'Today',
    maxVal: 250,
    chartData: [
      { label: 'Digital Ads', value: 112, color: '#1A79C6' },
      { label: 'Social Media', value: 74, color: '#0BA16D' },
      { label: 'Email', value: 32, color: '#6E45C1' },
      { label: 'Events', value: 18, color: '#F18F35' },
    ],
  },
  yesterday: {
    label: 'Yesterday',
    chartTitle: 'Campaign Performance (Yesterday)',
    chartRange: 'Yesterday',
    maxVal: 300,
    chartData: [
      { label: 'Digital Ads', value: 128, color: '#1A79C6' },
      { label: 'Social Media', value: 88, color: '#0BA16D' },
      { label: 'Email', value: 43, color: '#6E45C1' },
      { label: 'Events', value: 25, color: '#F18F35' },
    ],
  },
  thisWeek: {
    label: 'May 12 - May 17, 2025',
    chartTitle: 'Campaign Performance (May 12 - May 17, 2025)',
    chartRange: 'This Week',
    maxVal: 500,
    chartData: [
      { label: 'Digital Ads', value: 486, color: '#1A79C6' },
      { label: 'Social Media', value: 362, color: '#0BA16D' },
      { label: 'Email', value: 158, color: '#6E45C1' },
      { label: 'Events', value: 80, color: '#F18F35' },
    ],
  },
};

REPORT_DATA.thisMonth = REPORT_DATA.default;

function createCustomReport(startDay, endDay) {
  const days = Math.max(1, endDay - startDay + 1);
  const leads = days * 176;

  return {
    label: `May ${startDay} - May ${endDay}, 2025`,
    chartTitle: `Campaign Performance (May ${startDay} - May ${endDay}, 2025)`,
    chartRange: `May ${startDay} - ${endDay}`,
    maxVal: Math.max(500, leads),
    chartData: [
      { label: 'Digital Ads', value: Math.round(leads * 0.46), color: '#1A79C6' },
      { label: 'Social Media', value: Math.round(leads * 0.34), color: '#0BA16D' },
      { label: 'Email', value: Math.round(leads * 0.14), color: '#6E45C1' },
      { label: 'Events', value: Math.round(leads * 0.06), color: '#F18F35' },
    ],
  };
}

function formatDate(value) {
  const date = value ? new Date(value) : new Date();

  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function getPeriodType(item = {}) {
  const raw = String(
    item.periodType ||
      item.period ||
      item.reportType ||
      item.type ||
      item.frequency ||
      item.rangeKey ||
      ''
  ).toLowerCase();

  if (raw.includes('daily') || raw.includes('today') || raw.includes('yesterday')) {
    return 'daily';
  }

  if (raw.includes('week')) {
    return 'weekly';
  }

  if (raw.includes('month')) {
    return 'monthly';
  }

  return 'daily';
}

function getRangeKey(item = {}, periodType = 'daily') {
  const raw = String(item.rangeKey || item.range || item.periodKey || '').toLowerCase();

  if (raw === 'today') return 'today';
  if (raw === 'yesterday') return 'yesterday';
  if (raw === 'thisweek' || raw === 'weekly') return 'thisWeek';
  if (raw === 'thismonth' || raw === 'monthly') return 'thisMonth';

  if (periodType === 'daily') return 'today';
  if (periodType === 'weekly') return 'thisWeek';

  return 'thisMonth';
}

function getReadableSize(item = {}) {
  if (item.size) {
    return String(item.size);
  }

  const bytes = Number(item.fileSize || item.bytes || 0);

  if (!bytes) {
    return 'PDF file';
  }

  const mb = bytes / (1024 * 1024);

  if (mb >= 1) {
    return `${mb.toFixed(1)} MB`;
  }

  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

function normalizeUploadedReport(item = {}, index = 0, storageKey = MARKETING_MANAGER_REPORTS_KEY) {
  const periodType = getPeriodType(item);
  const rangeKey = getRangeKey(item, periodType);

  const uri =
    item.uri ||
    item.fileUri ||
    item.documentUri ||
    item.pdfUri ||
    item.localUri ||
    item.url ||
    item.fileUrl ||
    '';

  const fallbackTitle =
    periodType === 'daily'
      ? 'Daily Marketing Manager Report.pdf'
      : periodType === 'weekly'
      ? 'Weekly Marketing Manager Report.pdf'
      : 'Monthly Marketing Manager Report.pdf';

  return {
    id: String(item.id || item.reportId || `${storageKey}-${index}-${uri || Date.now()}`),
    title: String(item.title || item.fileName || item.name || fallbackTitle),
    date: String(item.date || item.reportDate || formatDate(item.uploadedAt || item.createdAt)),
    size: getReadableSize(item),
    rangeKey,
    periodType,
    activeCampaigns: String(item.activeCampaigns || item.campaigns || item.totalCampaigns || '-'),
    leadsGenerated: String(item.leadsGenerated || item.leads || item.totalLeads || '-'),
    campaignROI: String(item.campaignROI || item.roi || item.returnOnInvestment || '-'),
    budgetUsed: String(item.budgetUsed || item.budget || item.amount || '-'),
    note: String(
      item.note ||
        item.remarks ||
        item.description ||
        'Uploaded PDF report from Marketing Manager. Open the uploaded PDF to view full report details.'
    ),
    uploadedBy: String(item.uploadedBy || item.managerName || 'Marketing Manager'),
    uploadedAt: item.uploadedAt || item.createdAt || new Date().toISOString(),
    uri,
    source: 'uploaded',
    storageKey,
  };
}

async function readUploadedReportsFromStorage() {
  const finalReports = [];

  for (const storageKey of REPORT_STORAGE_KEYS) {
    const raw = await AsyncStorage.getItem(storageKey);

    if (!raw) {
      continue;
    }

    let parsed = null;

    try {
      parsed = JSON.parse(raw);
    } catch (error) {
      parsed = null;
    }

    if (!parsed) {
      continue;
    }

    let list = [];

    if (Array.isArray(parsed)) {
      list = parsed;
    } else if (Array.isArray(parsed.reports)) {
      list = parsed.reports;
    } else if (Array.isArray(parsed.files)) {
      list = parsed.files;
    } else if (Array.isArray(parsed.data)) {
      list = parsed.data;
    } else {
      list = [parsed];
    }

    list.forEach((item, index) => {
      finalReports.push(normalizeUploadedReport(item, index, storageKey));
    });
  }

  const seen = new Set();

  return finalReports.filter(item => {
    const key = `${item.title}-${item.uri}-${item.uploadedAt}`;

    if (seen.has(key)) {
      return false;
    }

    seen.add(key);
    return true;
  });
}

function reportMatchesPreset(item, selectedPreset, customReport) {
  if (customReport) {
    return true;
  }

  if (!selectedPreset || selectedPreset === 'default' || selectedPreset === 'thisMonth') {
    return true;
  }

  if (selectedPreset === 'today') {
    return item.rangeKey === 'today' || item.periodType === 'daily';
  }

  if (selectedPreset === 'yesterday') {
    return item.rangeKey === 'yesterday' || item.periodType === 'daily';
  }

  if (selectedPreset === 'thisWeek') {
    return item.rangeKey === 'thisWeek' || item.periodType === 'weekly' || item.periodType === 'daily';
  }

  return true;
}

function reportMatchesPeriod(item, periodFilter) {
  if (!periodFilter || periodFilter === 'all') {
    return true;
  }

  return item.periodType === periodFilter;
}

function sortReports(list = []) {
  return [...list].sort((a, b) => {
    const aDate = new Date(a.uploadedAt || a.date).getTime();
    const bDate = new Date(b.uploadedAt || b.date).getTime();

    if (!Number.isNaN(aDate) && !Number.isNaN(bDate)) {
      return bDate - aDate;
    }

    return String(b.title).localeCompare(String(a.title));
  });
}

function periodLabel(periodType) {
  if (periodType === 'daily') return 'Daily';
  if (periodType === 'weekly') return 'Weekly';
  if (periodType === 'monthly') return 'Monthly';
  return 'Report';
}

function periodColor(periodType) {
  if (periodType === 'daily') return '#1A79C6';
  if (periodType === 'weekly') return '#6E45C1';
  if (periodType === 'monthly') return '#0BA16D';
  return '#1A79C6';
}

export default function OperationsMarketingScreen({ navigation }) {
  const [calendarVisible, setCalendarVisible] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState('default');
  const [periodFilter, setPeriodFilter] = useState('all');
  const [customReport, setCustomReport] = useState(null);
  const [tempStart, setTempStart] = useState(12);
  const [tempEnd, setTempEnd] = useState(17);
  const [allExecutivesVisible, setAllExecutivesVisible] = useState(false);
  const [allReportsVisible, setAllReportsVisible] = useState(false);
  const [selectedPdf, setSelectedPdf] = useState(null);
  const [uploadedReports, setUploadedReports] = useState([]);
  const [loadingReports, setLoadingReports] = useState(false);
  const [syncMessage, setSyncMessage] = useState('');
  const [openError, setOpenError] = useState('');

  const report = customReport || REPORT_DATA[selectedPreset] || REPORT_DATA.default;

  const loadUploadedReports = useCallback(async () => {
    setLoadingReports(true);
    setOpenError('');

    try {
      const reports = await readUploadedReportsFromStorage();
      setUploadedReports(reports);

      if (reports.length > 0) {
        setSyncMessage(`${reports.length} uploaded PDF report${reports.length > 1 ? 's' : ''} received from Marketing Manager.`);
      } else {
        setSyncMessage('No Marketing Manager uploaded PDF found. Upload daily, weekly, or monthly PDF from Marketing Manager screen.');
      }
    } catch (error) {
      setSyncMessage('PDF reports could not be loaded. Please upload again from Marketing Manager screen.');
    } finally {
      setLoadingReports(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadUploadedReports();
    }, [loadUploadedReports])
  );

  const filteredReports = useMemo(() => {
    const sorted = sortReports(uploadedReports);

    return sorted.filter(item => {
      return reportMatchesPreset(item, selectedPreset, customReport) &&
        reportMatchesPeriod(item, periodFilter);
    });
  }, [uploadedReports, selectedPreset, customReport, periodFilter]);

  const visibleManagerReports = filteredReports.slice(0, 3);
  const allManagerReports = filteredReports;

  const uploadedCounts = useMemo(() => {
    return {
      daily: uploadedReports.filter(item => item.periodType === 'daily').length,
      weekly: uploadedReports.filter(item => item.periodType === 'weekly').length,
      monthly: uploadedReports.filter(item => item.periodType === 'monthly').length,
      total: uploadedReports.length,
    };
  }, [uploadedReports]);

  const handlePreset = key => {
    setSelectedPreset(key);
    setCustomReport(null);

    if (key === 'today') {
      setTempStart(17);
      setTempEnd(17);
    } else if (key === 'yesterday') {
      setTempStart(16);
      setTempEnd(16);
    } else if (key === 'thisWeek') {
      setTempStart(12);
      setTempEnd(17);
    } else {
      setTempStart(1);
      setTempEnd(31);
    }
  };

  const handleDayPress = day => {
    if (!day) return;

    if (!tempStart || tempEnd) {
      setTempStart(day);
      setTempEnd(null);
      return;
    }

    if (day < tempStart) {
      setTempEnd(tempStart);
      setTempStart(day);
      return;
    }

    setTempEnd(day);
  };

  const handleApplyDate = () => {
    const start = tempStart || 1;
    const end = tempEnd || tempStart || 1;
    setCustomReport(createCustomReport(start, end));
    setSelectedPreset('custom');
    setCalendarVisible(false);
  };

  const clearDate = () => {
    setSelectedPreset('default');
    setCustomReport(null);
    setTempStart(12);
    setTempEnd(17);
    setCalendarVisible(false);
  };

  const openUploadedPdf = async reportItem => {
    setOpenError('');

    if (!reportItem) return;

    if (!reportItem.uri) {
      setSelectedPdf(reportItem);
      setOpenError('This report does not have a PDF file URI. Please upload the PDF again from Marketing Manager screen.');
      return;
    }

    try {
      if (Platform.OS === 'web' && typeof window !== 'undefined') {
        window.open(reportItem.uri, '_blank');
        return;
      }

      await Linking.openURL(reportItem.uri);
    } catch (error) {
      setSelectedPdf(reportItem);
      setOpenError('Unable to open uploaded PDF. Please upload the file again with copyToCacheDirectory enabled.');
    }
  };

  return (
    <OperationsShell navigation={navigation} active="Systems">
      <View style={styles.pageHeaderRow}>
        <View style={styles.pageTitleBlock}>
          <Text style={styles.pageTitle}>Marketing System</Text>
          <Text style={styles.pageSubtitle}>
            Campaign performance, lead generation and uploaded Marketing Manager PDF reports.
          </Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.calendarButton}
          onPress={() => setCalendarVisible(true)}
        >
          <Ionicons name="calendar-outline" size={22} color="#1A79C6" />
        </TouchableOpacity>
      </View>

      {selectedPreset !== 'default' || customReport ? (
        <View style={styles.selectedDateChip}>
          <Ionicons name="calendar-outline" size={14} color="#1A79C6" />
          <Text style={styles.selectedDateText}>{report.label}</Text>
          <TouchableOpacity activeOpacity={0.7} onPress={clearDate}>
            <Ionicons name="close" size={16} color="#1A79C6" />
          </TouchableOpacity>
        </View>
      ) : null}

      <SectionTitle title={report.chartTitle} />

      <View style={styles.chartCard}>
        <View style={styles.chartHeader}>
          <View style={styles.legendRow}>
            <View style={styles.legendDot} />
            <Text style={styles.chartLegendLabel}>Leads</Text>
          </View>

          <Text style={styles.chartTarget}>{report.chartRange}</Text>
        </View>

        <View style={styles.chartArea}>
          <View style={styles.yAxis}>
            <Text style={styles.yText}>{report.maxVal}</Text>
            <Text style={styles.yText}>{Math.round(report.maxVal * 0.75)}</Text>
            <Text style={styles.yText}>{Math.round(report.maxVal * 0.5)}</Text>
            <Text style={styles.yText}>{Math.round(report.maxVal * 0.25)}</Text>
            <Text style={styles.yText}>0</Text>
          </View>

          <View style={styles.chartBars}>
            {[1, 0.75, 0.5, 0.25, 0].map(val => (
              <View
                key={String(val)}
                style={[styles.gridLine, { bottom: `${val * 100}%` }]}
              />
            ))}

            {report.chartData.map((item, index) => {
              const heightPct = `${(item.value / report.maxVal) * 100}%`;

              return (
                <View key={`${item.label}-${index}`} style={styles.barGroup}>
                  <View style={styles.barCol}>
                    <Text style={[styles.barValueText, { color: item.color }]}>
                      {item.value}
                    </Text>

                    <View
                      style={[
                        styles.barRect,
                        { height: heightPct, backgroundColor: item.color },
                      ]}
                    />
                  </View>

                  <Text style={styles.xLabel} numberOfLines={1}>
                    {item.label}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>
      </View>

      <SectionTitle
        title="Top Marketing Team"
        action="View All"
        onAction={() => setAllExecutivesVisible(true)}
      />

      <View style={styles.listCard}>
        {MARKETING_EXECUTIVES.slice(0, 3).map((person, index) => (
          <ExecutiveRow
            key={person.email}
            person={person}
            showDivider={index !== 2}
          />
        ))}
      </View>

      <SectionTitle
        title="Marketing Manager Reports"
        action="View All"
        onAction={() => setAllReportsVisible(true)}
      />

      <View style={styles.syncCard}>
        <View style={styles.syncIconBox}>
          <Ionicons name="cloud-done-outline" size={20} color="#1A79C6" />
        </View>

        <View style={styles.syncInfo}>
          <Text style={styles.syncTitle}>Uploaded PDF Sync</Text>
          <Text style={styles.syncText}>
            {loadingReports ? 'Checking latest uploaded PDFs...' : syncMessage}
          </Text>

          <View style={styles.countRow}>
            <Text style={styles.countChip}>Daily {uploadedCounts.daily}</Text>
            <Text style={styles.countChip}>Weekly {uploadedCounts.weekly}</Text>
            <Text style={styles.countChip}>Monthly {uploadedCounts.monthly}</Text>
          </View>
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.refreshBtn}
          onPress={loadUploadedReports}
        >
          <Ionicons name="refresh" size={19} color="#1A79C6" />
        </TouchableOpacity>
      </View>

      <View style={styles.periodRow}>
        {PERIOD_FILTERS.map(item => (
          <TouchableOpacity
            key={item.key}
            activeOpacity={0.8}
            style={[
              styles.periodBtn,
              periodFilter === item.key && styles.periodBtnActive,
            ]}
            onPress={() => setPeriodFilter(item.key)}
          >
            <Text
              style={[
                styles.periodBtnText,
                periodFilter === item.key && styles.periodBtnTextActive,
              ]}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.listCard}>
        {visibleManagerReports.length > 0 ? (
          visibleManagerReports.map((item, index) => (
            <PdfReportRow
              key={item.id}
              item={item}
              showDivider={index !== visibleManagerReports.length - 1}
              onOpen={() => openUploadedPdf(item)}
              onPreview={() => setSelectedPdf(item)}
            />
          ))
        ) : (
          <EmptyReports />
        )}

        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.viewAllReportsBtn}
          onPress={() => setAllReportsVisible(true)}
        >
          <Text style={styles.viewAllReportsText}>View All Uploaded Reports</Text>
        </TouchableOpacity>
      </View>

      <Modal
        visible={allExecutivesVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setAllExecutivesVisible(false)}
      >
        <View style={styles.fullModalOverlay}>
          <View style={styles.fullModalSheet}>
            <View style={styles.fullModalHeader}>
              <TouchableOpacity
                style={styles.backSmallBtn}
                activeOpacity={0.75}
                onPress={() => setAllExecutivesVisible(false)}
              >
                <Ionicons name="arrow-back" size={22} color={COLORS.navy} />
              </TouchableOpacity>

              <Text style={styles.fullModalTitle}>Top Marketing Team</Text>

              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.miniCalendarButton}
                onPress={() => setCalendarVisible(true)}
              >
                <Ionicons name="calendar-outline" size={20} color="#1A79C6" />
              </TouchableOpacity>
            </View>

            <View style={styles.selectedDateChip}>
              <Ionicons name="calendar-outline" size={14} color="#1A79C6" />
              <Text style={styles.selectedDateText}>{report.label}</Text>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.listCard}>
                {MARKETING_EXECUTIVES.map((person, index) => (
                  <ExecutiveRow
                    key={person.email}
                    person={person}
                    showDivider={index !== MARKETING_EXECUTIVES.length - 1}
                    detailed
                  />
                ))}
              </View>
              <View style={{ height: 24 }} />
            </ScrollView>
          </View>
        </View>
      </Modal>

      <Modal
        visible={allReportsVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setAllReportsVisible(false)}
      >
        <View style={styles.fullModalOverlay}>
          <View style={styles.fullModalSheet}>
            <View style={styles.fullModalHeader}>
              <TouchableOpacity
                style={styles.backSmallBtn}
                activeOpacity={0.75}
                onPress={() => setAllReportsVisible(false)}
              >
                <Ionicons name="arrow-back" size={22} color={COLORS.navy} />
              </TouchableOpacity>

              <Text style={styles.fullModalTitle}>Uploaded PDF Reports</Text>

              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.miniCalendarButton}
                onPress={loadUploadedReports}
              >
                <Ionicons name="refresh" size={20} color="#1A79C6" />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.reportDateDropdown}
              onPress={() => setCalendarVisible(true)}
            >
              <Ionicons name="calendar-outline" size={16} color="#1A79C6" />
              <Text style={styles.reportDateDropdownText}>{report.label}</Text>
              <Ionicons name="chevron-down" size={16} color="#1A79C6" />
            </TouchableOpacity>

            <View style={styles.periodRow}>
              {PERIOD_FILTERS.map(item => (
                <TouchableOpacity
                  key={item.key}
                  activeOpacity={0.8}
                  style={[
                    styles.periodBtn,
                    periodFilter === item.key && styles.periodBtnActive,
                  ]}
                  onPress={() => setPeriodFilter(item.key)}
                >
                  <Text
                    style={[
                      styles.periodBtnText,
                      periodFilter === item.key && styles.periodBtnTextActive,
                    ]}
                  >
                    {item.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.listCard}>
                {allManagerReports.length > 0 ? (
                  allManagerReports.map((item, index) => (
                    <PdfReportRow
                      key={item.id}
                      item={item}
                      showDivider={index !== allManagerReports.length - 1}
                      onOpen={() => openUploadedPdf(item)}
                      onPreview={() => setSelectedPdf(item)}
                    />
                  ))
                ) : (
                  <EmptyReports />
                )}
              </View>

              <View style={{ height: 24 }} />
            </ScrollView>
          </View>
        </View>
      </Modal>

      <PdfPreviewModal
        visible={!!selectedPdf}
        report={selectedPdf}
        openError={openError}
        onOpenPdf={() => openUploadedPdf(selectedPdf)}
        onClose={() => {
          setSelectedPdf(null);
          setOpenError('');
        }}
      />

      <CalendarModal
        visible={calendarVisible}
        onClose={() => setCalendarVisible(false)}
        onClear={clearDate}
        selectedPreset={selectedPreset}
        customReport={customReport}
        handlePreset={handlePreset}
        tempStart={tempStart}
        tempEnd={tempEnd}
        handleDayPress={handleDayPress}
        handleApplyDate={handleApplyDate}
      />
    </OperationsShell>
  );
}

function ExecutiveRow({ person, showDivider, detailed }) {
  return (
    <TouchableOpacity
      activeOpacity={0.75}
      style={[styles.executiveRow, showDivider && styles.listDivider]}
    >
      <Image source={{ uri: person.avatar }} style={styles.executiveAvatar} />

      <View style={styles.executiveInfo}>
        <Text style={styles.executiveName}>{person.name}</Text>
        <Text style={styles.executiveRole}>{person.role}</Text>

        {detailed ? (
          <>
            <View style={styles.executiveContactRow}>
              <Ionicons name="call-outline" size={12} color={COLORS.muted} />
              <Text style={styles.executiveContactText}>{person.phone}</Text>
            </View>
            <View style={styles.executiveContactRow}>
              <Ionicons name="mail-outline" size={12} color={COLORS.muted} />
              <Text style={styles.executiveContactText}>{person.email}</Text>
            </View>
          </>
        ) : null}
      </View>

      <View style={styles.executiveRight}>
        <Text style={styles.executiveLeads}>{person.leads}</Text>
        <View style={styles.growthBadge}>
          <Ionicons name="arrow-up" size={12} color="#0BA16D" />
          <Text style={styles.growthText}>{person.growth}</Text>
        </View>
      </View>

      <Ionicons name="chevron-forward" size={16} color={COLORS.muted} />
    </TouchableOpacity>
  );
}

function PdfReportRow({ item, showDivider, onOpen, onPreview }) {
  const color = periodColor(item.periodType);

  return (
    <TouchableOpacity
      activeOpacity={0.75}
      style={[styles.pdfRow, showDivider && styles.listDivider]}
      onPress={onOpen}
    >
      <TouchableOpacity activeOpacity={0.8} style={styles.pdfIconBox} onPress={onOpen}>
        <Ionicons name="document-text-outline" size={24} color="#EF4444" />
        <Text style={styles.pdfMiniText}>PDF</Text>
      </TouchableOpacity>

      <View style={styles.pdfInfo}>
        <Text style={styles.pdfTitle}>{item.title}</Text>

        <Text style={styles.pdfMeta}>
          {item.date} • {item.size}
        </Text>

        <View style={styles.reportBadgeRow}>
          <View style={[styles.periodBadge, { backgroundColor: `${color}15` }]}>
            <Text style={[styles.periodBadgeText, { color }]}>
              {periodLabel(item.periodType)}
            </Text>
          </View>

          <View style={styles.sourceBadge}>
            <Text style={styles.sourceBadgeText}>Uploaded File</Text>
          </View>
        </View>

        <Text style={styles.pdfOpenText}>Tap PDF to open uploaded file</Text>
      </View>

      <View style={styles.pdfActions}>
        <TouchableOpacity
          activeOpacity={0.75}
          style={styles.previewBtn}
          onPress={e => {
            e.stopPropagation?.();
            onPreview?.();
          }}
        >
          <Ionicons name="eye-outline" size={18} color="#1A79C6" />
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.75}
          style={styles.downloadBtn}
          onPress={e => {
            e.stopPropagation?.();
            onOpen?.();
          }}
        >
          <Ionicons name="open-outline" size={19} color="#1A79C6" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

function PdfPreviewModal({ visible, report, onClose, onOpenPdf, openError }) {
  if (!report) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.pdfPreviewOverlay}>
        <View style={styles.pdfPreviewSheet}>
          <View style={styles.pdfPreviewHeader}>
            <TouchableOpacity
              activeOpacity={0.75}
              style={styles.backSmallBtn}
              onPress={onClose}
            >
              <Ionicons name="arrow-back" size={22} color={COLORS.navy} />
            </TouchableOpacity>

            <View style={styles.pdfHeaderTitleWrap}>
              <Text style={styles.pdfPreviewTitle}>Report Preview</Text>
              <Text style={styles.pdfPreviewSubTitle}>{report.date}</Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.75}
              style={styles.miniCalendarButton}
              onPress={onOpenPdf}
            >
              <Ionicons name="open-outline" size={20} color="#1A79C6" />
            </TouchableOpacity>
          </View>

          {openError ? (
            <View style={styles.errorCard}>
              <Ionicons name="warning-outline" size={17} color="#EF4444" />
              <Text style={styles.errorText}>{openError}</Text>
            </View>
          ) : null}

          <TouchableOpacity
            activeOpacity={0.82}
            style={styles.pdfDocumentCard}
            onPress={onOpenPdf}
          >
            <View style={styles.pdfDocumentTop}>
              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.pdfLargeIconBox}
                onPress={onOpenPdf}
              >
                <Ionicons name="document-text-outline" size={42} color="#EF4444" />
                <Text style={styles.pdfLargeMiniText}>PDF</Text>
              </TouchableOpacity>

              <View style={styles.pdfDocumentInfo}>
                <Text style={styles.pdfDocumentTitle}>{report.title}</Text>
                <Text style={styles.pdfDocumentMeta}>
                  {report.date} • {report.size}
                </Text>
                <Text style={styles.pdfUploadedText}>
                  Uploaded by {report.uploadedBy || 'Marketing Manager'}
                </Text>

                <View style={styles.reportBadgeRow}>
                  <View
                    style={[
                      styles.periodBadge,
                      { backgroundColor: `${periodColor(report.periodType)}15` },
                    ]}
                  >
                    <Text
                      style={[
                        styles.periodBadgeText,
                        { color: periodColor(report.periodType) },
                      ]}
                    >
                      {periodLabel(report.periodType)}
                    </Text>
                  </View>

                  <View style={styles.sourceBadge}>
                    <Text style={styles.sourceBadgeText}>Uploaded File</Text>
                  </View>
                </View>
              </View>
            </View>

            <View style={styles.pdfPreviewBody}>
              <Text style={styles.pdfPreviewSectionTitle}>
                Marketing Report Summary
              </Text>

              <View style={styles.pdfSummaryRow}>
                <Text style={styles.pdfSummaryLabel}>Active Campaigns</Text>
                <Text style={styles.pdfSummaryValue}>{report.activeCampaigns}</Text>
              </View>

              <View style={styles.pdfSummaryRow}>
                <Text style={styles.pdfSummaryLabel}>Leads Generated</Text>
                <Text style={styles.pdfSummaryValue}>{report.leadsGenerated}</Text>
              </View>

              <View style={styles.pdfSummaryRow}>
                <Text style={styles.pdfSummaryLabel}>Campaign ROI</Text>
                <Text style={styles.pdfSummaryValue}>{report.campaignROI}</Text>
              </View>

              <View style={styles.pdfSummaryRow}>
                <Text style={styles.pdfSummaryLabel}>Budget Used</Text>
                <Text style={styles.pdfSummaryValue}>{report.budgetUsed}</Text>
              </View>

              <View style={styles.pdfNoteBox}>
                <Text style={styles.pdfNoteTitle}>Manager Note</Text>
                <Text style={styles.pdfNoteText}>{report.note}</Text>
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.openOriginalBtn}
            onPress={onOpenPdf}
          >
            <Ionicons name="open-outline" size={18} color={COLORS.white} />
            <Text style={styles.openOriginalText}>Open Uploaded PDF</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.closePreviewBtn}
            onPress={onClose}
          >
            <Text style={styles.closePreviewText}>Close Preview</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

function EmptyReports() {
  return (
    <View style={styles.emptyReports}>
      <Ionicons name="document-text-outline" size={30} color="#8CA0BC" />
      <Text style={styles.emptyTitle}>No uploaded PDF reports found</Text>
      <Text style={styles.emptyText}>
        Upload daily, weekly, or monthly PDF from Marketing Manager. Then it will appear here automatically.
      </Text>
    </View>
  );
}

function CalendarModal({
  visible,
  onClose,
  onClear,
  selectedPreset,
  customReport,
  handlePreset,
  tempStart,
  tempEnd,
  handleDayPress,
  handleApplyDate,
}) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.calendarSheet}>
          <View style={styles.modalHeader}>
            <TouchableOpacity
              activeOpacity={0.7}
              style={styles.modalIconBtn}
              onPress={onClose}
            >
              <Ionicons name="close" size={22} color="#1A79C6" />
            </TouchableOpacity>

            <Text style={styles.modalTitle}>Select Date Range</Text>

            <TouchableOpacity activeOpacity={0.7} onPress={onClear}>
              <Text style={styles.clearText}>Clear</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.presetRow}>
            {PRESETS.map(item => (
              <TouchableOpacity
                key={item.key}
                activeOpacity={0.8}
                style={[
                  styles.presetBtn,
                  selectedPreset === item.key && !customReport && styles.presetBtnActive,
                ]}
                onPress={() => handlePreset(item.key)}
              >
                <Text
                  style={[
                    styles.presetText,
                    selectedPreset === item.key && !customReport && styles.presetTextActive,
                  ]}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.monthRow}>
            <Ionicons name="chevron-back" size={22} color="#1A79C6" />
            <Text style={styles.monthTitle}>May 2025</Text>
            <Ionicons name="chevron-forward" size={22} color="#1A79C6" />
          </View>

          <View style={styles.weekRow}>
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <Text key={day} style={styles.weekText}>
                {day}
              </Text>
            ))}
          </View>

          <View style={styles.daysGrid}>
            {CALENDAR_DAYS.map((day, index) => {
              const isStart = day && day === tempStart;
              const isEnd = day && day === tempEnd;
              const isBetween =
                day &&
                tempStart &&
                tempEnd &&
                day > tempStart &&
                day < tempEnd;

              return (
                <TouchableOpacity
                  key={`${day || 'empty'}-${index}`}
                  activeOpacity={day ? 0.75 : 1}
                  style={[styles.dayCell, isBetween && styles.dayCellBetween]}
                  disabled={!day}
                  onPress={() => handleDayPress(day)}
                >
                  {day ? (
                    <View
                      style={[
                        styles.dayCircle,
                        (isStart || isEnd) && styles.dayCircleActive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.dayText,
                          (isStart || isEnd) && styles.dayTextActive,
                        ]}
                      >
                        {day}
                      </Text>
                    </View>
                  ) : null}
                </TouchableOpacity>
              );
            })}
          </View>

          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.applyBtn}
            onPress={handleApplyDate}
          >
            <Text style={styles.applyText}>Apply</Text>
          </TouchableOpacity>

          <Text style={styles.rangeHint}>
            May {tempStart || '-'} {tempEnd ? `- May ${tempEnd}` : ''}, 2025
          </Text>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  pageHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  pageTitleBlock: {
    flex: 1,
    paddingRight: 14,
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: COLORS.navy,
  },
  pageSubtitle: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
    marginTop: 6,
    lineHeight: 18,
  },
  calendarButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: '#BFD9FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    ...SHADOW,
  },
  selectedDateChip: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EAF4FF',
    borderRadius: 999,
    paddingVertical: 7,
    paddingHorizontal: 10,
    marginTop: 6,
    marginBottom: 10,
  },
  selectedDateText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#1A79C6',
    marginHorizontal: 6,
  },
  chartCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 16,
    ...SHADOW,
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
    alignItems: 'center',
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 18,
    height: 6,
    borderRadius: 999,
    backgroundColor: '#1A79C6',
    marginRight: 6,
  },
  chartLegendLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.text,
  },
  chartTarget: {
    fontSize: 15,
    fontWeight: '900',
    color: COLORS.navy,
  },
  chartArea: {
    flexDirection: 'row',
    height: 180,
  },
  yAxis: {
    width: 34,
    justifyContent: 'space-between',
    paddingRight: 6,
    paddingBottom: 20,
    alignItems: 'flex-end',
  },
  yText: {
    fontSize: 10,
    color: COLORS.muted,
    fontWeight: '600',
  },
  chartBars: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingBottom: 20,
    position: 'relative',
    borderLeftWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.line,
  },
  gridLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: '#F0F3F8',
  },
  barGroup: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    width: '20%',
    zIndex: 2,
  },
  barCol: {
    flex: 1,
    width: '55%',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  barValueText: {
    fontSize: 10,
    fontWeight: '800',
    marginBottom: 4,
  },
  barRect: {
    width: '100%',
    borderRadius: 4,
  },
  xLabel: {
    fontSize: 9.5,
    fontWeight: '600',
    color: COLORS.muted,
    marginTop: 6,
    position: 'absolute',
    bottom: -18,
    width: 70,
    textAlign: 'center',
  },
  listCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 14,
    ...SHADOW,
  },
  listDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#F0F3F8',
  },
  executiveRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  executiveAvatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#EAF4FF',
    marginRight: 11,
  },
  executiveInfo: {
    flex: 1,
  },
  executiveName: {
    fontSize: 13.5,
    fontWeight: '900',
    color: COLORS.navy,
  },
  executiveRole: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1A79C6',
    marginTop: 2,
  },
  executiveContactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  executiveContactText: {
    fontSize: 10.5,
    fontWeight: '600',
    color: COLORS.muted,
    marginLeft: 5,
  },
  executiveRight: {
    alignItems: 'flex-end',
    marginRight: 8,
  },
  executiveLeads: {
    fontSize: 13,
    fontWeight: '900',
    color: COLORS.navy,
    marginBottom: 5,
  },
  growthBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E7F8EE',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 7,
  },
  growthText: {
    fontSize: 10.5,
    color: '#0BA16D',
    fontWeight: '800',
    marginLeft: 2,
  },
  syncCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#BFD9FF',
    padding: 12,
    marginBottom: 10,
    ...SHADOW,
  },
  syncIconBox: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: '#EAF4FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  syncInfo: {
    flex: 1,
  },
  syncTitle: {
    fontSize: 13,
    fontWeight: '900',
    color: COLORS.navy,
  },
  syncText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 3,
    lineHeight: 16,
  },
  countRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  countChip: {
    fontSize: 10.5,
    fontWeight: '900',
    color: '#1A79C6',
    backgroundColor: '#EAF4FF',
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 6,
    marginBottom: 6,
    overflow: 'hidden',
  },
  refreshBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#EAF4FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  periodRow: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  periodBtn: {
    flex: 1,
    height: 38,
    borderRadius: 10,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  periodBtnActive: {
    backgroundColor: '#1A79C6',
    borderColor: '#1A79C6',
  },
  periodBtnText: {
    fontSize: 11.5,
    fontWeight: '900',
    color: COLORS.text,
  },
  periodBtnTextActive: {
    color: COLORS.white,
  },
  pdfRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
  },
  pdfIconBox: {
    width: 38,
    height: 44,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FECACA',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    backgroundColor: '#FFF7F7',
  },
  pdfMiniText: {
    fontSize: 8,
    fontWeight: '900',
    color: '#EF4444',
    marginTop: -2,
  },
  pdfInfo: {
    flex: 1,
  },
  pdfTitle: {
    fontSize: 13,
    fontWeight: '900',
    color: COLORS.navy,
    lineHeight: 17,
  },
  pdfMeta: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.muted,
    marginTop: 3,
  },
  reportBadgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    marginTop: 7,
  },
  periodBadge: {
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginRight: 6,
    marginBottom: 4,
  },
  periodBadgeText: {
    fontSize: 9.5,
    fontWeight: '900',
  },
  sourceBadge: {
    backgroundColor: '#F1F5F9',
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginBottom: 4,
  },
  sourceBadgeText: {
    fontSize: 9.5,
    fontWeight: '900',
    color: COLORS.muted,
  },
  pdfOpenText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#1A79C6',
    marginTop: 5,
  },
  pdfActions: {
    alignItems: 'center',
    marginLeft: 8,
  },
  previewBtn: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: '#F1F8FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 7,
  },
  downloadBtn: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: '#EAF4FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewAllReportsBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
  },
  viewAllReportsText: {
    fontSize: 14,
    fontWeight: '900',
    color: '#1A79C6',
  },
  fullModalOverlay: {
    flex: 1,
    backgroundColor: '#F6F8FC',
  },
  fullModalSheet: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 22,
  },
  fullModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  backSmallBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  fullModalTitle: {
    flex: 1,
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.navy,
  },
  miniCalendarButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: '#BFD9FF',
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOW,
  },
  reportDateDropdown: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EAF4FF',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#BFD9FF',
  },
  reportDateDropdownText: {
    fontSize: 13,
    fontWeight: '900',
    color: '#1A79C6',
    marginHorizontal: 7,
  },
  pdfPreviewOverlay: {
    flex: 1,
    backgroundColor: '#F6F8FC',
  },
  pdfPreviewSheet: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 22,
  },
  pdfPreviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  pdfHeaderTitleWrap: {
    flex: 1,
  },
  pdfPreviewTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.navy,
  },
  pdfPreviewSubTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.muted,
    marginTop: 2,
  },
  errorCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  errorText: {
    flex: 1,
    fontSize: 11.5,
    fontWeight: '700',
    color: '#B91C1C',
    lineHeight: 17,
    marginLeft: 8,
  },
  pdfDocumentCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 16,
    ...SHADOW,
  },
  pdfDocumentTop: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F3F8',
  },
  pdfLargeIconBox: {
    width: 62,
    height: 72,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FECACA',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
    backgroundColor: '#FFF7F7',
  },
  pdfLargeMiniText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#EF4444',
    marginTop: -4,
  },
  pdfDocumentInfo: {
    flex: 1,
  },
  pdfDocumentTitle: {
    fontSize: 15,
    fontWeight: '900',
    color: COLORS.navy,
    lineHeight: 20,
  },
  pdfDocumentMeta: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.muted,
    marginTop: 5,
  },
  pdfUploadedText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#1A79C6',
    marginTop: 5,
  },
  pdfPreviewBody: {
    paddingTop: 16,
  },
  pdfPreviewSectionTitle: {
    fontSize: 15,
    fontWeight: '900',
    color: COLORS.navy,
    marginBottom: 10,
  },
  pdfSummaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F3F8',
  },
  pdfSummaryLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.text,
  },
  pdfSummaryValue: {
    fontSize: 13,
    fontWeight: '900',
    color: COLORS.navy,
  },
  pdfNoteBox: {
    backgroundColor: '#EAF4FF',
    borderRadius: 12,
    padding: 12,
    marginTop: 14,
  },
  pdfNoteTitle: {
    fontSize: 13,
    fontWeight: '900',
    color: COLORS.navy,
    marginBottom: 5,
  },
  pdfNoteText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: COLORS.text,
    lineHeight: 18,
  },
  openOriginalBtn: {
    height: 46,
    borderRadius: 12,
    backgroundColor: '#0BA16D',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
    flexDirection: 'row',
  },
  openOriginalText: {
    fontSize: 15,
    fontWeight: '900',
    color: COLORS.white,
    marginLeft: 8,
  },
  closePreviewBtn: {
    height: 46,
    borderRadius: 12,
    backgroundColor: '#1A79C6',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  closePreviewText: {
    fontSize: 15,
    fontWeight: '900',
    color: COLORS.white,
  },
  emptyReports: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 26,
  },
  emptyTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: COLORS.navy,
    marginTop: 8,
  },
  emptyText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.muted,
    textAlign: 'center',
    lineHeight: 18,
    marginTop: 4,
    paddingHorizontal: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(5, 16, 35, 0.45)',
    justifyContent: 'flex-end',
  },
  calendarSheet: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 18,
    paddingTop: 16,
    paddingBottom: 24,
    borderWidth: 1,
    borderColor: COLORS.line,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  modalIconBtn: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 15,
    fontWeight: '900',
    color: COLORS.navy,
  },
  clearText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#EF4444',
  },
  presetRow: {
    flexDirection: 'row',
    marginBottom: 18,
  },
  presetBtn: {
    flex: 1,
    height: 40,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: COLORS.line,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    marginRight: 8,
  },
  presetBtnActive: {
    backgroundColor: '#1A79C6',
    borderColor: '#1A79C6',
  },
  presetText: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.text,
  },
  presetTextActive: {
    color: COLORS.white,
  },
  monthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  monthTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: COLORS.navy,
  },
  weekRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  weekText: {
    width: `${100 / 7}%`,
    textAlign: 'center',
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.muted,
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: `${100 / 7}%`,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayCellBetween: {
    backgroundColor: '#EAF4FF',
  },
  dayCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayCircleActive: {
    backgroundColor: '#1A79C6',
  },
  dayText: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.navy,
  },
  dayTextActive: {
    color: COLORS.white,
  },
  applyBtn: {
    height: 46,
    borderRadius: 10,
    backgroundColor: '#1A79C6',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
  },
  applyText: {
    fontSize: 15,
    fontWeight: '900',
    color: COLORS.white,
  },
  rangeHint: {
    textAlign: 'center',
    marginTop: 10,
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.muted,
  },
});