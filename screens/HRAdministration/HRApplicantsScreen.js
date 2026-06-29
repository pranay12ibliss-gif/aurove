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
  orange: '#F57C00',
  orangeSoft: '#FFF0DF',
  red: '#D92D20',
  redSoft: '#FFE7E5',
  blue: '#0C65A8',
  blueSoft: '#E9F4FF',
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

const INITIAL_APPLICANTS = [
  {
    id: 'APP-001',
    name: 'Suresh Kumar',
    phone: '9876543210',
    email: 'suresh@gmail.com',
    experience: '2 Years',
    appliedFor: 'Sales Executive',
    currentCompany: 'ABC Realty',
    resume: 'suresh_resume.pdf',
    status: 'New',
    initials: 'SK',
  },
  {
    id: 'APP-002',
    name: 'Anjali Reddy',
    phone: '9876543211',
    email: 'anjali@gmail.com',
    experience: '1 Year',
    appliedFor: 'Tele Caller',
    currentCompany: 'Fresh Candidate',
    resume: 'anjali_resume.pdf',
    status: 'Shortlisted',
    initials: 'AR',
  },
  {
    id: 'APP-003',
    name: 'Rohit Sharma',
    phone: '9876543212',
    email: 'rohit@gmail.com',
    experience: '3 Years',
    appliedFor: 'CRM Executive',
    currentCompany: 'XYZ Services',
    resume: 'rohit_resume.pdf',
    status: 'Interview',
    initials: 'RS',
  },
  {
    id: 'APP-004',
    name: 'Meena Kumari',
    phone: '9876543213',
    email: 'meena@gmail.com',
    experience: '4 Years',
    appliedFor: 'Marketing Executive',
    currentCompany: 'Digital Ads Co',
    resume: 'meena_resume.pdf',
    status: 'Selected',
    initials: 'MK',
  },
  {
    id: 'APP-005',
    name: 'Vamsi Krishna',
    phone: '9876543214',
    email: 'vamsi@gmail.com',
    experience: '1.5 Years',
    appliedFor: 'Sales Executive',
    currentCompany: 'Local Agency',
    resume: 'vamsi_resume.pdf',
    status: 'Rejected',
    initials: 'VK',
  },
];

const FILTERS = ['All', 'New', 'Shortlisted', 'Interview', 'Selected', 'Rejected'];

export default function HRApplicantsScreen({ navigation }) {
  const { width, height } = useWindowDimensions();
  const isSmallMobile = width <= 390;

  const [applicants, setApplicants] = useState(INITIAL_APPLICANTS);
  const [activeFilter, setActiveFilter] = useState('All');
  const [search, setSearch] = useState('');

  const filteredApplicants = useMemo(() => {
    const q = search.trim().toLowerCase();

    return applicants.filter(item => {
      const searchMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.phone.includes(q) ||
        item.appliedFor.toLowerCase().includes(q) ||
        item.status.toLowerCase().includes(q);

      const filterMatch = activeFilter === 'All' || item.status === activeFilter;

      return searchMatch && filterMatch;
    });
  }, [applicants, activeFilter, search]);

  const getCount = status => {
    if (status === 'All') return applicants.length;
    return applicants.filter(item => item.status === status).length;
  };

  const updateStatus = (id, status) => {
    setApplicants(prev =>
      prev.map(item => (item.id === id ? { ...item, status } : item)),
    );
  };

  const openDetails = applicant => {
    navigation?.navigate?.('HRApplicantDetails', { applicant });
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
              style={styles.backButton}
              onPress={() => navigation?.goBack?.()}
            >
              <Ionicons name="chevron-back" size={23} color={COLORS.navy} />
            </TouchableOpacity>

            <Image source={LOGO} style={styles.logoImage} resizeMode="contain" />

            <TouchableOpacity activeOpacity={0.85} style={styles.menuButton}>
              <Ionicons name="menu" size={21} color={COLORS.navy} />
            </TouchableOpacity>
          </View>

          <Text style={styles.title}>Applicants</Text>
          <Text style={styles.subtitle}>
            Shortlist candidates, schedule interviews and create employee records.
          </Text>

          <View style={styles.searchBox}>
            <Ionicons name="search-outline" size={19} color={COLORS.muted} />

            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search candidate, phone or position"
              placeholderTextColor={COLORS.muted}
              style={styles.searchInput}
            />
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterContent}
          >
            {FILTERS.map(filter => {
              const active = activeFilter === filter;

              return (
                <TouchableOpacity
                  key={filter}
                  activeOpacity={0.85}
                  style={[styles.filterPill, active && styles.filterPillActive]}
                  onPress={() => setActiveFilter(filter)}
                >
                  <Text style={[styles.filterText, active && styles.filterTextActive]}>
                    {filter} ({getCount(filter)})
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {filteredApplicants.map(applicant => (
            <ApplicantCard
              key={applicant.id}
              applicant={applicant}
              onView={() => openDetails(applicant)}
              onShortlist={() => updateStatus(applicant.id, 'Shortlisted')}
              onReject={() => updateStatus(applicant.id, 'Rejected')}
            />
          ))}

          {!filteredApplicants.length ? (
            <View style={styles.emptyCard}>
              <Ionicons name="people-outline" size={34} color={COLORS.teal} />
              <Text style={styles.emptyTitle}>No applicants found</Text>
              <Text style={styles.emptyText}>
                Try another search or applicant status.
              </Text>
            </View>
          ) : null}

          <View style={styles.restrictedCard}>
            <Ionicons name="lock-closed-outline" size={18} color={COLORS.red} />
            <Text style={styles.restrictedText}>
              Applicant data is HR recruitment data only. Sales pipeline,
              customer data and company finance reports are not visible.
            </Text>
          </View>

          <View style={{ height: 100 }} />
        </ScrollView>

        <HRBottomNavigation navigation={navigation} active="More" />
      </View>
    </SafeAreaView>
  );
}

function ApplicantCard({ applicant, onView, onShortlist, onReject }) {
  const meta = getStatusMeta(applicant.status);
  const canShortlist = applicant.status === 'New';

  return (
    <View style={styles.applicantCard}>
      <View style={styles.applicantTop}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{applicant.initials}</Text>
        </View>

        <View style={styles.applicantInfo}>
          <Text style={styles.applicantName}>{applicant.name}</Text>
          <Text style={styles.applicantSub}>
            Applied For: {applicant.appliedFor}
          </Text>
        </View>

        <View style={[styles.statusPill, { backgroundColor: meta.bg }]}>
          <Text style={[styles.statusText, { color: meta.color }]}>
            {applicant.status}
          </Text>
        </View>
      </View>

      <View style={styles.infoGrid}>
        <InfoItem icon="call-outline" text={applicant.phone} />
        <InfoItem icon="time-outline" text={applicant.experience} />
        <InfoItem icon="document-text-outline" text={applicant.resume} />
        <InfoItem icon="business-outline" text={applicant.currentCompany} />
      </View>

      <View style={styles.actionRow}>
        <TouchableOpacity activeOpacity={0.85} style={styles.outlineBtn} onPress={onView}>
          <Text style={styles.outlineText}>View</Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.85}
          style={[styles.tealBtn, !canShortlist && styles.disabledBtn]}
          onPress={onShortlist}
          disabled={!canShortlist}
        >
          <Text style={styles.whiteText}>Shortlist</Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.85}
          style={[
            styles.redBtn,
            applicant.status === 'Rejected' && styles.disabledBtn,
          ]}
          onPress={onReject}
          disabled={applicant.status === 'Rejected'}
        >
          <Text style={styles.whiteText}>Reject</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function InfoItem({ icon, text }) {
  return (
    <View style={styles.infoItem}>
      <Ionicons name={icon} size={13} color={COLORS.navy} />
      <Text numberOfLines={1} style={styles.infoText}>{text}</Text>
    </View>
  );
}

function getStatusMeta(status) {
  if (status === 'Selected') return { color: COLORS.green, bg: COLORS.greenSoft };
  if (status === 'Rejected') return { color: COLORS.red, bg: COLORS.redSoft };
  if (status === 'Interview') return { color: COLORS.purple, bg: COLORS.purpleSoft };
  if (status === 'Shortlisted') return { color: COLORS.blue, bg: COLORS.blueSoft };
  return { color: COLORS.orange, bg: COLORS.orangeSoft };
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },

  page: {
    flex: 1,
    backgroundColor: COLORS.bg,
    overflow: 'hidden',
  },

  scroll: { flex: 1 },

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
  },

  backButton: {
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

  logoImage: {
    width: 154,
    height: 40,
    marginLeft: 10,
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

  searchBox: {
    marginTop: 15,
    height: 50,
    borderRadius: 15,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
    ...CARD_SHADOW,
  },

  searchInput: {
    flex: 1,
    height: '100%',
    marginLeft: 9,
    color: COLORS.text,
    fontSize: 12.8,
    fontWeight: '700',
  },

  filterContent: {
    paddingTop: 14,
    paddingBottom: 11,
  },

  filterPill: {
    height: 32,
    borderRadius: 11,
    paddingHorizontal: 13,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    marginRight: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },

  filterPillActive: {
    backgroundColor: COLORS.teal,
    borderColor: COLORS.teal,
  },

  filterText: {
    color: COLORS.navy,
    fontSize: 10.5,
    fontWeight: '900',
  },

  filterTextActive: {
    color: COLORS.white,
  },

  applicantCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 12,
    marginBottom: 11,
    ...CARD_SHADOW,
  },

  applicantTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 42,
    height: 42,
    borderRadius: 15,
    backgroundColor: COLORS.tealSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  avatarText: {
    color: COLORS.teal,
    fontSize: 13,
    fontWeight: '900',
  },

  applicantInfo: {
    flex: 1,
  },

  applicantName: {
    color: COLORS.navy,
    fontSize: 13.5,
    fontWeight: '900',
  },

  applicantSub: {
    marginTop: 4,
    color: COLORS.text,
    fontSize: 10.8,
    fontWeight: '700',
  },

  statusPill: {
    minHeight: 25,
    borderRadius: 13,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  statusText: {
    fontSize: 9.8,
    fontWeight: '900',
  },

  infoGrid: {
    marginTop: 11,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  infoItem: {
    width: '50%',
    marginBottom: 7,
    flexDirection: 'row',
    alignItems: 'center',
  },

  infoText: {
    flex: 1,
    marginLeft: 5,
    color: COLORS.text,
    fontSize: 10.5,
    fontWeight: '800',
  },

  actionRow: {
    marginTop: 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  outlineBtn: {
    width: '31.5%',
    height: 35,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.teal,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
  },

  outlineText: {
    color: COLORS.teal,
    fontSize: 10.8,
    fontWeight: '900',
  },

  tealBtn: {
    width: '31.5%',
    height: 35,
    borderRadius: 10,
    backgroundColor: COLORS.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },

  redBtn: {
    width: '31.5%',
    height: 35,
    borderRadius: 10,
    backgroundColor: '#E91E3A',
    alignItems: 'center',
    justifyContent: 'center',
  },

  whiteText: {
    color: COLORS.white,
    fontSize: 10.8,
    fontWeight: '900',
  },

  disabledBtn: {
    opacity: 0.45,
  },

  emptyCard: {
    marginTop: 10,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 18,
    alignItems: 'center',
    ...CARD_SHADOW,
  },

  emptyTitle: {
    marginTop: 8,
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: '900',
  },

  emptyText: {
    marginTop: 4,
    color: COLORS.muted,
    fontSize: 11.5,
    fontWeight: '700',
    textAlign: 'center',
  },

  restrictedCard: {
    marginTop: 3,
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