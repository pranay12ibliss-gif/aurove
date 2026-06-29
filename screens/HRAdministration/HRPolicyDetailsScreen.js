import React, { useMemo, useState } from 'react';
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

const DEFAULT_POLICY = {
  id: 'POL-002',
  title: 'Leave Policy',
  version: '1.1',
  uploadedDate: '05 Jun 2024',
  uploadedBy: 'HR Admin',
  visibility: 'All Employees',
  acknowledged: 110,
  total: 126,
  file: 'leave_policy.pdf',
  status: 'Active',
};

const PENDING_USERS = [
  {
    id: 'EMP-001',
    name: 'Priya',
    photo:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&crop=face',
  },
  {
    id: 'EMP-002',
    name: 'Rahul',
    photo:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=face',
  },
  {
    id: 'EMP-003',
    name: 'Sneha',
    photo:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&fit=crop&crop=face',
  },
  {
    id: 'EMP-004',
    name: 'Arjun',
    photo:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&h=120&fit=crop&crop=face',
  },
];

export default function HRPolicyDetailsScreen({ navigation, route }) {
  const { width, height } = useWindowDimensions();
  const isSmallMobile = width <= 390;

  const policy = useMemo(() => {
    const item = route?.params?.policy || {};

    return {
      ...DEFAULT_POLICY,
      ...item,
      title: item.title || DEFAULT_POLICY.title,
      version: normalizeVersion(item.version || DEFAULT_POLICY.version),
      uploadedDate:
        item.uploadedDate || item.date || DEFAULT_POLICY.uploadedDate,
      uploadedBy: item.uploadedBy || DEFAULT_POLICY.uploadedBy,
      visibility: item.visibility || DEFAULT_POLICY.visibility,
      acknowledged: normalizeNumber(item.acknowledged, DEFAULT_POLICY.acknowledged),
      total: normalizeNumber(item.total, DEFAULT_POLICY.total),
      file: item.file || DEFAULT_POLICY.file,
    };
  }, [route?.params?.policy]);

  const [reminderSent, setReminderSent] = useState(false);
  const pendingCount = Math.max(policy.total - policy.acknowledged, 0);

  const viewDocument = () => {
    navigation?.navigate?.('HRPolicyDocument', { policy });
  };

  const editPolicy = () => {
    navigation?.navigate?.('HRPolicies', {
      mode: 'edit',
      policy,
    });
  };

  const sendReminder = () => {
    setReminderSent(true);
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

          <Text style={styles.title}>{policy.title}</Text>
          <Text style={styles.versionText}>Version {policy.version}</Text>

          <View style={styles.detailCard}>
            <InfoRow label="Uploaded Date" value={policy.uploadedDate} />
            <InfoRow label="Uploaded By" value={policy.uploadedBy} />
            <InfoRow label="Visibility" value={policy.visibility} />
            <InfoRow
              label="Acknowledged"
              value={`${policy.acknowledged} / ${policy.total} Employees`}
            />
          </View>

          <TouchableOpacity
            activeOpacity={0.9}
            style={styles.documentBtn}
            onPress={viewDocument}
          >
            <Text style={styles.documentBtnText}>View Policy Document</Text>
          </TouchableOpacity>

          <Text style={styles.sectionTitle}>
            Pending Acknowledgement ({pendingCount})
          </Text>

          <View style={styles.pendingRow}>
            {PENDING_USERS.map(user => (
              <View key={user.id} style={styles.avatarWrap}>
                <Image source={{ uri: user.photo }} style={styles.avatarImage} />
              </View>
            ))}

            <View style={styles.moreAvatar}>
              <Text style={styles.moreAvatarText}>+4</Text>
            </View>
          </View>

          {reminderSent ? (
            <View style={styles.successCard}>
              <Ionicons
                name="checkmark-circle-outline"
                size={18}
                color={COLORS.green}
              />
              <Text style={styles.successText}>
                Reminder sent to pending employees.
              </Text>
            </View>
          ) : null}

          <View style={styles.bottomActions}>
            <TouchableOpacity
              activeOpacity={0.9}
              style={styles.outlineBtn}
              onPress={editPolicy}
            >
              <Text style={styles.outlineBtnText}>Edit Policy</Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.9}
              style={styles.outlineBtn}
              onPress={sendReminder}
            >
              <Text style={styles.outlineBtnText}>
                {reminderSent ? 'Reminder Sent' : 'Send Reminder'}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={{ height: 105 }} />
        </ScrollView>

        <HRBottomNavigation navigation={navigation} active="More" />
      </View>
    </SafeAreaView>
  );
}

function InfoRow({ label, value }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

function normalizeVersion(value) {
  if (!value) return '1.1';

  const text = String(value).trim();

  if (text.toLowerCase().startsWith('v')) {
    return text.replace(/^v/i, '');
  }

  return text;
}

function normalizeNumber(value, fallback) {
  if (typeof value === 'number') return value;

  const parsed = Number(String(value || '').replace(/[^0-9]/g, ''));

  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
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
    minWidth: 178,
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

  title: {
    marginTop: 3,
    color: COLORS.navy,
    fontSize: 21,
    fontWeight: '900',
  },

  versionText: {
    marginTop: 5,
    color: COLORS.navy,
    fontSize: 11.5,
    fontWeight: '800',
  },

  detailCard: {
    marginTop: 22,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 14,
    paddingVertical: 12,
    ...CARD_SHADOW,
  },

  infoRow: {
    minHeight: 34,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  infoLabel: {
    flex: 1,
    color: COLORS.navy,
    fontSize: 11,
    fontWeight: '800',
  },

  infoValue: {
    flex: 1,
    color: COLORS.navy,
    fontSize: 11,
    fontWeight: '900',
    textAlign: 'left',
  },

  documentBtn: {
    marginTop: 20,
    height: 43,
    borderRadius: 7,
    backgroundColor: COLORS.teal,
    alignItems: 'center',
    justifyContent: 'center',
    ...CARD_SHADOW,
  },

  documentBtnText: {
    color: COLORS.white,
    fontSize: 12.2,
    fontWeight: '900',
  },

  sectionTitle: {
    marginTop: 16,
    marginBottom: 10,
    color: COLORS.navy,
    fontSize: 12.8,
    fontWeight: '900',
  },

  pendingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 42,
  },

  avatarWrap: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    borderColor: COLORS.white,
    backgroundColor: COLORS.white,
    overflow: 'hidden',
    marginRight: -3,
    ...CARD_SHADOW,
  },

  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 17,
  },

  moreAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    borderColor: COLORS.white,
    backgroundColor: COLORS.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 3,
    ...CARD_SHADOW,
  },

  moreAvatarText: {
    color: COLORS.navy,
    fontSize: 10,
    fontWeight: '900',
  },

  successCard: {
    marginTop: 13,
    minHeight: 40,
    borderRadius: 12,
    backgroundColor: COLORS.greenSoft,
    borderWidth: 1,
    borderColor: '#BDE8B7',
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },

  successText: {
    flex: 1,
    marginLeft: 8,
    color: COLORS.green,
    fontSize: 11.5,
    fontWeight: '900',
  },

  bottomActions: {
    marginTop: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  outlineBtn: {
    width: '48%',
    height: 42,
    borderRadius: 8,
    backgroundColor: COLORS.white,
    borderWidth: 2,
    borderColor: '#A7DCDA',
    alignItems: 'center',
    justifyContent: 'center',
  },

  outlineBtnText: {
    color: COLORS.teal,
    fontSize: 12,
    fontWeight: '900',
  },
});