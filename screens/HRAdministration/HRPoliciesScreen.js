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
  purpleSoft: '#F8E7FF',
  redSoft: '#FFE7E5',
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

const POLICIES = [
  {
    id: 'POL-001',
    title: 'HR Policy',
    version: 'CD wiwWhs',
    date: '10 Jun 2024',
    acknowledged: '92/128',
    icon: 'document-lock-outline',
    iconColor: COLORS.navy,
    iconBg: COLORS.redSoft,
  },
  {
    id: 'POL-002',
    title: 'Leave Policy',
    version: 'v1.4',
    date: '05 Jun 2024',
    acknowledged: '118/128',
    icon: 'document-text-outline',
    iconColor: COLORS.green,
    iconBg: COLORS.greenSoft,
  },
  {
    id: 'POL-003',
    title: 'Attendance Policy',
    version: '10 emweN',
    date: '01 Jun 2024',
    acknowledged: '125/128',
    icon: 'reader-outline',
    iconColor: COLORS.teal,
    iconBg: COLORS.tealSoft,
  },
  {
    id: 'POL-004',
    title: 'Code of Conduct',
    version: '30 May 2024',
    date: '28 May 2024',
    acknowledged: '100/128',
    icon: 'shield-checkmark-outline',
    iconColor: COLORS.teal,
    iconBg: COLORS.blueSoft,
  },
  {
    id: 'POL-005',
    title: 'Joining Policy',
    version: '20 May 2024',
    date: '20 May 2024',
    acknowledged: '115/128',
    icon: 'document-attach-outline',
    iconColor: COLORS.navy,
    iconBg: COLORS.redSoft,
  },
];

export default function HRPoliciesScreen({ navigation }) {
  const { width, height } = useWindowDimensions();
  const isSmallMobile = width <= 390;

  const openPolicy = policy => {
    navigation?.navigate?.('HRPolicyDetails', { policy });
  };

  const uploadPolicy = () => {
    navigation?.navigate?.('HRPolicyDetails', { mode: 'upload' });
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

          <View style={styles.titleRow}>
            <View style={styles.titleBlock}>
              <Text style={styles.title}>Policies</Text>
              <Text style={styles.subtitle}>Manage company policies</Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.9}
              style={styles.uploadBtn}
              onPress={uploadPolicy}
            >
              <Text style={styles.uploadText}>Upload</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.policyCard}>
            {POLICIES.map((policy, index) => (
              <TouchableOpacity
                key={policy.id}
                activeOpacity={0.9}
                style={[
                  styles.policyRow,
                  index < POLICIES.length - 1 && styles.policyBorder,
                ]}
                onPress={() => openPolicy(policy)}
              >
                <View style={[styles.policyIcon, { backgroundColor: policy.iconBg }]}>
                  <Ionicons
                    name={policy.icon}
                    size={21}
                    color={policy.iconColor}
                  />
                </View>

                <View style={styles.policyInfo}>
                  <Text style={styles.policyTitle}>{policy.title}</Text>

                  <View style={styles.versionRow}>
                    <Ionicons
                      name="ellipse-outline"
                      size={10}
                      color={COLORS.muted}
                    />
                    <Text style={styles.versionText}>{policy.version}</Text>
                  </View>
                </View>

                <Text style={styles.dateText}>{policy.date}</Text>

                <Text style={styles.ackText}>
                  Acknowledged: {policy.acknowledged}
                </Text>
              </TouchableOpacity>
            ))}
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
    minWidth: 150,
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
    marginBottom: 10,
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

  titleRow: {
    marginTop: 4,
    marginBottom: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  titleBlock: {
    flex: 1,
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

  uploadBtn: {
    width: 86,
    height: 38,
    borderRadius: 10,
    backgroundColor: COLORS.teal,
    alignItems: 'center',
    justifyContent: 'center',
    ...CARD_SHADOW,
  },

  uploadText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '900',
  },

  policyCard: {
    backgroundColor: COLORS.white,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: COLORS.line,
    overflow: 'hidden',
    ...CARD_SHADOW,
  },

  policyRow: {
    minHeight: 74,
    paddingHorizontal: 12,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
  },

  policyBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
  },

  policyIcon: {
    width: 38,
    height: 38,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },

  policyInfo: {
    flex: 1.15,
  },

  policyTitle: {
    color: COLORS.navy,
    fontSize: 12.7,
    fontWeight: '900',
  },

  versionRow: {
    marginTop: 9,
    flexDirection: 'row',
    alignItems: 'center',
  },

  versionText: {
    marginLeft: 6,
    color: COLORS.text,
    fontSize: 10.5,
    fontWeight: '800',
  },

  dateText: {
    flex: 0.9,
    color: COLORS.navy,
    fontSize: 10.8,
    fontWeight: '800',
    textAlign: 'center',
  },

  ackText: {
    flex: 1.12,
    color: COLORS.navy,
    fontSize: 10.8,
    fontWeight: '900',
    textAlign: 'right',
  },
});