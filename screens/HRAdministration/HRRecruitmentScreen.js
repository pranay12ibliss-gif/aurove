import React from 'react';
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
  orange: '#F57C00',
  orangeSoft: '#FFF0DF',
  purple: '#B832E6',
  purpleSoft: '#F8E7FF',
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

const STATS = [
  { id: '1', label: 'Open Jobs', value: '05' },
  { id: '2', label: 'New Applications', value: '28' },
  { id: '3', label: 'Interviews Today', value: '06' },
  { id: '4', label: 'Selected Candidates', value: '04' },
  { id: '5', label: 'Rejected Candidates', value: '09' },
  { id: '6', label: 'On Hold', value: '03' },
];

const ACTIONS = [
  {
    id: 'A1',
    title: 'Add Job Opening',
    icon: 'briefcase-outline',
    iconColor: COLORS.teal,
    iconBg: COLORS.tealSoft,
    route: 'HRJobOpenings',
  },
  {
    id: 'A2',
    title: 'View Applicants',
    icon: 'people-outline',
    iconColor: COLORS.blue,
    iconBg: COLORS.blueSoft,
    route: 'HRApplicants',
  },
  {
    id: 'A3',
    title: 'Schedule Interview',
    icon: 'calendar-outline',
    iconColor: COLORS.purple,
    iconBg: COLORS.purpleSoft,
    route: 'HRApplicants',
  },
  {
    id: 'A4',
    title: 'Create Employee (From Selected)',
    icon: 'person-add-outline',
    iconColor: COLORS.teal,
    iconBg: COLORS.tealSoft,
    route: 'HRAddEmployee',
  },
];

export default function HRRecruitmentScreen({ navigation }) {
  const { width, height } = useWindowDimensions();
  const isSmallMobile = width <= 390;

  const openRoute = routeName => {
    if (routeName) {
      navigation?.navigate?.(routeName);
    }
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

          <Text style={styles.title}>Recruitment</Text>
          <Text style={styles.subtitle}>Manage hiring and applicants</Text>

          <View style={styles.statsGrid}>
            {STATS.map(item => (
              <View key={item.id} style={styles.statCard}>
                <Text style={styles.statLabel}>{item.label}</Text>
                <Text style={styles.statValue}>{item.value}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.sectionTitle}>Quick Actions</Text>

          <View style={styles.actionsWrap}>
            {ACTIONS.map(item => (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.9}
                style={styles.actionCard}
                onPress={() => openRoute(item.route)}
              >
                <View style={[styles.actionIconBox, { backgroundColor: item.iconBg }]}>
                  <Ionicons name={item.icon} size={18} color={item.iconColor} />
                </View>

                <Text style={styles.actionTitle}>{item.title}</Text>

                <Ionicons name="chevron-forward" size={19} color={COLORS.navy} />
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.noticeCard}>
            <Ionicons name="shield-checkmark-outline" size={18} color={COLORS.teal} />
            <Text style={styles.noticeText}>
              HR & Administration access only. Recruitment, applicants,
              interviews and employee creation are allowed.
            </Text>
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
    minWidth: 224,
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
    marginBottom: 16,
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

  title: {
    color: COLORS.navy,
    fontSize: 20,
    fontWeight: '900',
  },

  subtitle: {
    marginTop: 5,
    color: COLORS.text,
    fontSize: 12.5,
    lineHeight: 18,
    fontWeight: '700',
  },

  statsGrid: {
    marginTop: 18,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  statCard: {
    width: '48%',
    minHeight: 72,
    backgroundColor: COLORS.white,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 14,
    paddingVertical: 13,
    marginBottom: 14,
    justifyContent: 'center',
    ...CARD_SHADOW,
  },

  statLabel: {
    color: COLORS.navy,
    fontSize: 11.5,
    fontWeight: '900',
  },

  statValue: {
    marginTop: 8,
    color: COLORS.navy,
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 0.2,
  },

  sectionTitle: {
    marginTop: 3,
    marginBottom: 10,
    color: COLORS.navy,
    fontSize: 15,
    fontWeight: '900',
  },

  actionsWrap: {
    gap: 10,
  },

  actionCard: {
    minHeight: 48,
    backgroundColor: COLORS.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    ...CARD_SHADOW,
  },

  actionIconBox: {
    width: 26,
    height: 26,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },

  actionTitle: {
    flex: 1,
    color: COLORS.navy,
    fontSize: 12.5,
    fontWeight: '900',
  },

  noticeCard: {
    marginTop: 16,
    backgroundColor: COLORS.white,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    ...CARD_SHADOW,
  },

  noticeText: {
    flex: 1,
    marginLeft: 9,
    color: COLORS.muted,
    fontSize: 11,
    lineHeight: 16,
    fontWeight: '700',
  },
});