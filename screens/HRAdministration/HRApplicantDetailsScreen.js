import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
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
  orange: '#F57C00',
  orangeSoft: '#FFF0DF',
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

const DEFAULT_APPLICANT = {
  id: 'APP-001',
  name: 'Suresh Kumar',
  appliedFor: 'Sales Executive',
  phone: '9876543310',
  email: 'suresh.kumar@email.com',
  experience: '2 Years',
  currentCompany: 'ABC Solutions',
  resume: 'suresh_kumar_resume.pdf',
  status: 'New',
  photo:
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop&crop=face',
};

export default function HRApplicantDetailsScreen({ navigation, route }) {
  const { width, height } = useWindowDimensions();
  const isSmallMobile = width <= 390;

  const applicant = route?.params?.applicant || DEFAULT_APPLICANT;
  const [status, setStatus] = useState(applicant.status || 'New');

  const statusMeta = getStatusMeta(status);

  const shortlistApplicant = () => {
    setStatus('Shortlisted');
  };

  const rejectApplicant = () => {
    setStatus('Rejected');
  };

  const scheduleInterview = () => {
    setStatus('Interview Scheduled');
    navigation?.navigate?.('HRApplicants', {
      applicant,
      action: 'scheduleInterview',
    });
  };

  const createEmployee = () => {
    navigation?.navigate?.('HRAddEmployee', {
      applicant: {
        ...applicant,
        status,
      },
    });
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

          <View style={styles.profileBlock}>
            <View style={styles.avatarWrap}>
              {applicant.photo ? (
                <Image source={{ uri: applicant.photo }} style={styles.avatarImage} />
              ) : (
                <View style={styles.avatarFallback}>
                  <Ionicons name="person" size={34} color={COLORS.teal} />
                </View>
              )}
            </View>

            <View style={styles.profileInfo}>
              <Text style={styles.name}>{applicant.name}</Text>
              <Text style={styles.appliedText}>
                Applied for: {applicant.appliedFor}
              </Text>

              <View style={styles.contactRow}>
                <Ionicons name="call-outline" size={15} color={COLORS.navy} />
                <Text style={styles.contactText}>{applicant.phone}</Text>
              </View>

              <View style={styles.contactRow}>
                <Ionicons name="mail-outline" size={15} color={COLORS.navy} />
                <Text style={styles.contactText}>{applicant.email}</Text>
              </View>
            </View>
          </View>

          <View style={styles.infoCard}>
            <InfoLine label="Experience" value={applicant.experience} />
            <InfoLine label="Current Company" value={applicant.currentCompany} />
          </View>

          <Text style={styles.sectionTitle}>Resume</Text>

          <TouchableOpacity activeOpacity={0.9} style={styles.resumeCard}>
            <Text style={styles.resumeText}>{applicant.resume}</Text>
            <View style={styles.downloadBtn}>
              <Ionicons name="download-outline" size={21} color={COLORS.navy} />
            </View>
          </TouchableOpacity>

          <Text style={styles.sectionTitle}>Status</Text>

          <View style={styles.statusBox}>
            <View style={[styles.statusPill, { backgroundColor: statusMeta.bg }]}>
              <Text style={[styles.statusText, { color: statusMeta.color }]}>
                {status}
              </Text>
            </View>
          </View>

          <View style={styles.actionGrid}>
            <TouchableOpacity
              activeOpacity={0.9}
              style={styles.primaryBtn}
              onPress={shortlistApplicant}
            >
              <Text style={styles.primaryBtnText}>Shortlist</Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.9}
              style={styles.outlineBtn}
              onPress={scheduleInterview}
            >
              <Text style={styles.outlineBtnText}>Schedule Interview</Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.9}
              style={styles.rejectBtn}
              onPress={rejectApplicant}
            >
              <Text style={styles.rejectBtnText}>Reject</Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.9}
              style={styles.outlineBtn}
              onPress={createEmployee}
            >
              <Text style={styles.outlineBtnText}>Create Employee</Text>
            </TouchableOpacity>
          </View>

          <View style={{ height: 105 }} />
        </ScrollView>

        <HRBottomNavigation navigation={navigation} active="More" />
      </View>
    </SafeAreaView>
  );
}

function InfoLine({ label, value }) {
  return (
    <View style={styles.infoLine}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

function getStatusMeta(status) {
  if (status === 'Shortlisted') {
    return { color: COLORS.green, bg: COLORS.greenSoft };
  }

  if (status === 'Rejected') {
    return { color: COLORS.red, bg: COLORS.redSoft };
  }

  if (status === 'Interview Scheduled') {
    return { color: COLORS.orange, bg: COLORS.orangeSoft };
  }

  return { color: COLORS.blue, bg: COLORS.blueSoft };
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
    minWidth: 210,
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
    marginBottom: 12,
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

  profileBlock: {
    marginTop: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatarWrap: {
    width: 86,
    height: 86,
    borderRadius: 43,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    ...CARD_SHADOW,
  },

  avatarImage: {
    width: 86,
    height: 86,
    borderRadius: 43,
  },

  avatarFallback: {
    width: 86,
    height: 86,
    borderRadius: 43,
    backgroundColor: COLORS.tealSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },

  profileInfo: {
    flex: 1,
    marginLeft: 16,
  },

  name: {
    color: COLORS.navy,
    fontSize: 20,
    fontWeight: '900',
  },

  appliedText: {
    marginTop: 6,
    color: COLORS.navy,
    fontSize: 12.3,
    fontWeight: '900',
  },

  contactRow: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },

  contactText: {
    marginLeft: 8,
    color: COLORS.text,
    fontSize: 11.8,
    fontWeight: '800',
  },

  infoCard: {
    marginTop: 24,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 12,
    paddingVertical: 4,
    ...CARD_SHADOW,
  },

  infoLine: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  infoLabel: {
    color: COLORS.navy,
    fontSize: 12.3,
    fontWeight: '900',
  },

  infoValue: {
    color: COLORS.navy,
    fontSize: 12.3,
    fontWeight: '900',
    textAlign: 'right',
  },

  sectionTitle: {
    marginTop: 15,
    marginBottom: 8,
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: '900',
  },

  resumeCard: {
    minHeight: 46,
    backgroundColor: COLORS.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingLeft: 14,
    paddingRight: 8,
    flexDirection: 'row',
    alignItems: 'center',
    ...CARD_SHADOW,
  },

  resumeText: {
    flex: 1,
    color: COLORS.navy,
    fontSize: 11.8,
    fontWeight: '800',
  },

  downloadBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  statusBox: {
    alignItems: 'flex-start',
  },

  statusPill: {
    minHeight: 28,
    borderRadius: 10,
    paddingHorizontal: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },

  statusText: {
    fontSize: 11,
    fontWeight: '900',
  },

  actionGrid: {
    marginTop: 22,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  primaryBtn: {
    width: '48%',
    height: 47,
    borderRadius: 10,
    backgroundColor: COLORS.teal,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    ...CARD_SHADOW,
  },

  primaryBtnText: {
    color: COLORS.white,
    fontSize: 12.3,
    fontWeight: '900',
  },

  outlineBtn: {
    width: '48%',
    height: 47,
    borderRadius: 10,
    backgroundColor: COLORS.white,
    borderWidth: 2,
    borderColor: '#A7DCDA',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },

  outlineBtnText: {
    color: COLORS.teal,
    fontSize: 12.3,
    fontWeight: '900',
  },

  rejectBtn: {
    width: '48%',
    height: 47,
    borderRadius: 10,
    backgroundColor: '#E91E3A',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    ...CARD_SHADOW,
  },

  rejectBtnText: {
    color: COLORS.white,
    fontSize: 12.3,
    fontWeight: '900',
  },
});