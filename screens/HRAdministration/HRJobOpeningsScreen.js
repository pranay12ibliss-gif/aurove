import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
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
  red: '#D92D20',
  redSoft: '#FFE7E5',
  blue: '#0C65A8',
  blueSoft: '#E9F4FF',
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

const JOBS = [
  {
    id: 'JOB-001',
    title: 'Sales Executive',
    department: 'Sales Department',
    experience: '1-3 Years',
    location: 'Hyderabad',
    applicants: '12',
    status: 'Open',
  },
  {
    id: 'JOB-002',
    title: 'HR Executive',
    department: 'HR Department',
    experience: '2-4 Years',
    location: 'Hyderabad',
    applicants: '08',
    status: 'Open',
  },
  {
    id: 'JOB-003',
    title: 'CRM Executive',
    department: 'CRM Department',
    experience: '1-3 Years',
    location: 'Hyderabad',
    applicants: '15',
    status: 'Open',
  },
  {
    id: 'JOB-004',
    title: 'Marketing Executive',
    department: 'Marketing Department',
    experience: '1-3 Years',
    location: 'Hyderabad',
    applicants: '06',
    status: 'Closed',
  },
];

const TABS = [
  { key: 'All', label: 'All (5)' },
  { key: 'Open', label: 'Open (4)' },
  { key: 'Closed', label: 'Closed (1)' },
];

export default function HRJobOpeningsScreen({ navigation }) {
  const { width, height } = useWindowDimensions();
  const isSmallMobile = width <= 390;

  const [activeTab, setActiveTab] = useState('All');
  const [searchText, setSearchText] = useState('');

  const filteredJobs = useMemo(() => {
    const keyword = searchText.trim().toLowerCase();

    return JOBS.filter(job => {
      const tabMatch = activeTab === 'All' || job.status === activeTab;

      const searchMatch =
        !keyword ||
        job.title.toLowerCase().includes(keyword) ||
        job.department.toLowerCase().includes(keyword) ||
        job.location.toLowerCase().includes(keyword);

      return tabMatch && searchMatch;
    });
  }, [activeTab, searchText]);

  const openJob = job => {
    navigation?.navigate?.('HRApplicants', { job });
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
            <TouchableOpacity
              activeOpacity={0.85}
              style={styles.iconButton}
              onPress={() => navigation?.goBack?.()}
            >
              <Ionicons name="arrow-back" size={22} color={COLORS.navy} />
            </TouchableOpacity>

            <Image source={LOGO} style={styles.logoImage} resizeMode="contain" />

            <TouchableOpacity activeOpacity={0.85} style={styles.menuButton}>
              <Ionicons name="menu" size={22} color={COLORS.navy} />
            </TouchableOpacity>
          </View>

          <View style={styles.searchBox}>
            <Ionicons name="search-outline" size={20} color={COLORS.muted} />

            <TextInput
              value={searchText}
              onChangeText={setSearchText}
              placeholder="Search job openings"
              placeholderTextColor={COLORS.muted}
              style={styles.searchInput}
            />

            <TouchableOpacity activeOpacity={0.85} style={styles.filterButton}>
              <Ionicons name="options-outline" size={21} color={COLORS.navy} />
            </TouchableOpacity>
          </View>

          <View style={styles.tabsRow}>
            {TABS.map(tab => {
              const active = activeTab === tab.key;

              return (
                <TouchableOpacity
                  key={tab.key}
                  activeOpacity={0.9}
                  style={[styles.tabButton, active && styles.activeTabButton]}
                  onPress={() => setActiveTab(tab.key)}
                >
                  <Text style={[styles.tabText, active && styles.activeTabText]}>
                    {tab.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.jobsCard}>
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job, index) => (
                <TouchableOpacity
                  key={job.id}
                  activeOpacity={0.9}
                  style={[
                    styles.jobRow,
                    index < filteredJobs.length - 1 && styles.jobBorder,
                  ]}
                  onPress={() => openJob(job)}
                >
                  <View style={styles.jobLeft}>
                    <Text style={styles.jobTitle}>{job.title}</Text>
                    <Text style={styles.jobDepartment}>{job.department}</Text>
                    <Text style={styles.jobInfo}>
                      Experience {job.experience}
                    </Text>
                    <Text style={styles.jobInfo}>{job.location}</Text>
                  </View>

                  <View style={styles.jobRight}>
                    <View
                      style={[
                        styles.statusPill,
                        job.status === 'Open'
                          ? styles.openPill
                          : styles.closedPill,
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusText,
                          job.status === 'Open'
                            ? styles.openText
                            : styles.closedText,
                        ]}
                      >
                        {job.status}
                      </Text>
                    </View>

                    <Text style={styles.applicantsText}>
                      Applicants: {job.applicants}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))
            ) : (
              <View style={styles.emptyCard}>
                <Ionicons name="briefcase-outline" size={24} color={COLORS.muted} />
                <Text style={styles.emptyTitle}>No job openings found</Text>
                <Text style={styles.emptySub}>
                  Try changing the search text or selected status.
                </Text>
              </View>
            )}
          </View>

          <View style={{ height: 105 }} />
        </ScrollView>

        <HRBottomNavigation navigation={navigation} active="More" />
      </View>
    </SafeAreaView>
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
    paddingTop: Platform.OS === 'android' ? 18 : 12,
  },

  scrollContentMobile: {
    paddingHorizontal: 12,
  },

  bgBlobOne: {
    position: 'absolute',
    top: -44,
    right: -54,
    width: 190,
    height: 162,
    borderBottomLeftRadius: 140,
    backgroundColor: '#DDF5F6',
    opacity: 0.75,
  },

  topBadge: {
    position: 'absolute',
    top: 0,
    alignSelf: 'center',
    minWidth: 190,
    height: 28,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    backgroundColor: COLORS.teal,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 5,
    ...CARD_SHADOW,
  },

  topBadgeText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '900',
  },

  header: {
    marginTop: 18,
    marginBottom: 13,
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconButton: {
    width: 38,
    height: 38,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },

  logoImage: {
    width: 158,
    height: 42,
    marginLeft: 8,
  },

  menuButton: {
    marginLeft: 'auto',
    width: 40,
    height: 40,
    borderRadius: 15,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    alignItems: 'center',
    justifyContent: 'center',
    ...CARD_SHADOW,
  },

  searchBox: {
    height: 48,
    backgroundColor: COLORS.white,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingLeft: 13,
    paddingRight: 8,
    flexDirection: 'row',
    alignItems: 'center',
    ...CARD_SHADOW,
  },

  searchInput: {
    flex: 1,
    height: 46,
    marginLeft: 9,
    color: COLORS.text,
    fontSize: 12.5,
    fontWeight: '700',
  },

  filterButton: {
    width: 34,
    height: 34,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  tabsRow: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },

  tabButton: {
    minWidth: 78,
    height: 36,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
    marginRight: 10,
    ...CARD_SHADOW,
  },

  activeTabButton: {
    backgroundColor: COLORS.teal,
    borderColor: COLORS.teal,
  },

  tabText: {
    color: COLORS.navy,
    fontSize: 11.5,
    fontWeight: '900',
  },

  activeTabText: {
    color: COLORS.white,
  },

  jobsCard: {
    marginTop: 12,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.line,
    overflow: 'hidden',
    ...CARD_SHADOW,
  },

  jobRow: {
    minHeight: 101,
    paddingHorizontal: 13,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  jobBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
  },

  jobLeft: {
    flex: 1,
    paddingRight: 10,
  },

  jobTitle: {
    color: COLORS.navy,
    fontSize: 13,
    fontWeight: '900',
  },

  jobDepartment: {
    marginTop: 7,
    color: COLORS.text,
    fontSize: 11.4,
    fontWeight: '800',
  },

  jobInfo: {
    marginTop: 4,
    color: COLORS.navy,
    fontSize: 11.1,
    lineHeight: 15,
    fontWeight: '800',
  },

  jobRight: {
    width: 104,
    minHeight: 72,
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },

  statusPill: {
    minHeight: 25,
    borderRadius: 13,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  openPill: {
    backgroundColor: COLORS.greenSoft,
  },

  closedPill: {
    backgroundColor: COLORS.redSoft,
  },

  statusText: {
    fontSize: 10,
    fontWeight: '900',
  },

  openText: {
    color: COLORS.green,
  },

  closedText: {
    color: COLORS.red,
  },

  applicantsText: {
    color: COLORS.navy,
    fontSize: 11.3,
    fontWeight: '900',
    textAlign: 'right',
  },

  emptyCard: {
    minHeight: 170,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
  },

  emptyTitle: {
    marginTop: 8,
    color: COLORS.navy,
    fontSize: 13,
    fontWeight: '900',
  },

  emptySub: {
    marginTop: 5,
    color: COLORS.muted,
    fontSize: 11,
    lineHeight: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
});