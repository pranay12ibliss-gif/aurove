


import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { CommonActions, useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';

import { ManagerShell, COLORS, MANAGER_PROFILE_IMAGE } from './TMShared';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const isTinyPhone = SCREEN_WIDTH <= 340;

const PROFILE_KEY = 'TM_MANAGER_PROFILE';

const DEFAULT_USER = {
  name: 'TeleCalling Manager',
  phone: '+91 98765 43210',
  email: 'telecalling.manager@aurov.com',
  avatar: MANAGER_PROFILE_IMAGE,
  employeeId: 'MKT-MGR-001',
  department: 'TeleCalling',
  designation: 'TeleCalling Manager',
  location: 'Hyderabad',
};

const stats = [
  {
    id: 'campaigns',
    count: '12',
    label: 'Campaigns',
    icon: 'megaphone-outline',
    iconColor: '#0A4D8F',
    bg: '#EAF3FF',
    route: 'MarketingBudget',
  },
  {
    id: 'leads',
    count: '342',
    label: 'Total Leads',
    icon: 'funnel-outline',
    iconColor: '#008D95',
    bg: '#EAF9F8',
    route: 'SalesFunnel',
  },
  {
    id: 'team',
    count: '6',
    label: 'Team',
    icon: 'people',
    iconColor: '#149846',
    bg: '#EAF8EE',
    route: 'MarketingManagerTeam',
  },
];

const accountItems = [
  {
    id: 'personal',
    title: 'Personal Details',
    subtitle: 'Manage your personal information',
    icon: 'person-outline',
    color: COLORS.teal,
    route: 'MarketingManagerPersonalDetails',
  },
  {
    id: 'settings',
    title: 'Account Settings',
    subtitle: 'Manage your account preferences',
    icon: 'settings-outline',
    color: COLORS.teal,
    route: 'MarketingManagerAccountSettings',
  },
];

const supportItems = [
  {
    id: 'notifications',
    title: 'Notifications',
    subtitle: 'View campaign and system alerts',
    icon: 'notifications-outline',
    color: COLORS.teal,
    route: 'MarketingManagerNotifications',
  },
  {
    id: 'support',
    title: 'Support',
    subtitle: 'Help, contact support or HR',
    icon: 'headset-outline',
    color: COLORS.teal,
    route: 'MarketingManagerSupport',
  },
  {
    id: 'logout',
    title: 'Logout',
    subtitle: 'Log out of your account',
    icon: 'log-out-outline',
    color: COLORS.red,
    isLogout: true,
  },
];

async function readProfile() {
  try {
    const raw = await AsyncStorage.getItem(PROFILE_KEY);

    if (!raw) return DEFAULT_USER;

    return {
      ...DEFAULT_USER,
      ...JSON.parse(raw),
    };
  } catch (error) {
    return DEFAULT_USER;
  }
}

async function saveProfile(profile) {
  await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

function getImageSource(value) {
  if (typeof value === 'string') {
    return { uri: value };
  }

  return value;
}

export default function TMProfileScreen({ navigation }) {
  const [toast, setToast] = useState('');
  const [user, setUser] = useState(DEFAULT_USER);

  useFocusEffect(
    useCallback(() => {
      loadProfile();
    }, [])
  );

  async function loadProfile() {
    const profile = await readProfile();
    setUser(profile);
  }

  const showToast = text => {
    setToast(text);
    setTimeout(() => setToast(''), 1700);
  };

  const safeNavigate = routeName => {
    const routeNames = navigation?.getState?.()?.routeNames || [];

    if (routeNames.length === 0 || routeNames.includes(routeName)) {
      navigation.navigate(routeName);
      return;
    }

    showToast(`${routeName} not added in Stack`);
  };

  const handleLogout = () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      })
    );
  };

  const handleMenuPress = item => {
    if (item.isLogout) {
      handleLogout();
      return;
    }

    if (item.route) {
      safeNavigate(item.route);
      return;
    }

    showToast('Screen coming soon');
  };

  const pickProfileImage = async () => {
    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        showToast('Gallery permission required');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (result.canceled) return;

      const selectedUri = result.assets?.[0]?.uri;

      if (!selectedUri) {
        showToast('Image not selected');
        return;
      }

      const updatedProfile = {
        ...user,
        avatar: selectedUri,
      };

      setUser(updatedProfile);
      await saveProfile(updatedProfile);

      showToast('Profile image updated');
    } catch (error) {
      showToast('Image upload failed');
    }
  };

  return (
    <ManagerShell navigation={navigation} active="More" hideBack>
      <View style={styles.topHeader}>
        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={22} color={COLORS.navy} />
        </TouchableOpacity>

        <View style={{ flex: 1 }}>
          <Text style={styles.headerTitle}>Profile</Text>
          <Text style={styles.headerSub}>Manage your account details</Text>
        </View>
      </View>

      <TouchableOpacity
        activeOpacity={0.9}
        style={styles.profileCard}
        onPress={() => safeNavigate('TMPersonalDetails')}
      >
        <TouchableOpacity activeOpacity={0.85} onPress={pickProfileImage}>
          <Image source={getImageSource(user.avatar)} style={styles.profileAvatar} />

          <View style={styles.cameraBadge}>
            <Ionicons name="camera" size={15} color={COLORS.white} />
          </View>
        </TouchableOpacity>

        <View style={styles.profileInfo}>
          <Text style={styles.profileName} numberOfLines={1}>
            {user.name}
          </Text>

          <View style={styles.verifiedBadge}>
            <Ionicons
              name="checkmark-circle"
              size={isTinyPhone ? 14 : 16}
              color={COLORS.green}
            />
            <Text style={styles.verifiedText} numberOfLines={1}>
              Verified Employee
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons
              name="call-outline"
              size={isTinyPhone ? 15 : 17}
              color={COLORS.muted}
            />
            <Text style={styles.infoText} numberOfLines={1}>
              {user.phone}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons
              name="mail-outline"
              size={isTinyPhone ? 15 : 17}
              color={COLORS.muted}
            />
            <Text style={styles.infoText} numberOfLines={1}>
              {user.email}
            </Text>
          </View>
        </View>

        <Ionicons
          name="chevron-forward"
          size={isTinyPhone ? 22 : 25}
          color="#7D879A"
        />
      </TouchableOpacity>

      <View style={styles.statsRow}>
        {stats.map((item, index) => (
          <TouchableOpacity
            key={item.id}
            activeOpacity={0.84}
            style={[styles.statCard, index !== stats.length - 1 && styles.statCardGap]}
            onPress={() => handleMenuPress({ route: item.route })}
          >
            <View style={[styles.statIconWrap, { backgroundColor: item.bg }]}>
              <Ionicons
                name={item.icon}
                size={isTinyPhone ? 20 : 24}
                color={item.iconColor}
              />
            </View>

            <Text style={styles.statCount}>{item.count}</Text>
            <Text style={styles.statLabel} numberOfLines={1}>
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Account</Text>

      <View style={styles.menuCard}>
        {accountItems.map((item, index) => (
          <MenuRow
            key={item.id}
            item={item}
            isLast={index === accountItems.length - 1}
            onPress={() => handleMenuPress(item)}
          />
        ))}
      </View>

      <Text style={styles.sectionTitle}>Preferences & Support</Text>

      <View style={styles.menuCard}>
        {supportItems.map((item, index) => (
          <MenuRow
            key={item.id}
            item={item}
            isLast={index === supportItems.length - 1}
            onPress={() => handleMenuPress(item)}
          />
        ))}
      </View>

      {toast ? (
        <View style={styles.toast}>
          <Text style={styles.toastText}>{toast}</Text>
        </View>
      ) : null}
    </ManagerShell>
  );
}

function MenuRow({ item, onPress, isLast }) {
  return (
    <TouchableOpacity
      activeOpacity={0.82}
      style={[styles.menuRow, isLast && styles.menuRowLast]}
      onPress={onPress}
    >
      <View style={[styles.menuIconCircle, { backgroundColor: `${item.color}15` }]}>
        <Ionicons
          name={item.icon}
          size={isTinyPhone ? 19 : 21}
          color={item.color}
        />
      </View>

      <View style={styles.menuTextWrap}>
        <Text style={[styles.menuTitle, item.isLogout && { color: COLORS.red }]}>
          {item.title}
        </Text>

        <Text style={styles.menuSubtitle} numberOfLines={1}>
          {item.subtitle}
        </Text>
      </View>

      <Ionicons name="chevron-forward" size={18} color="#A3ADB9" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 14,
  },

  backBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
  },

  headerTitle: {
    color: COLORS.navy,
    fontSize: 22,
    fontWeight: '900',
  },

  headerSub: {
    color: COLORS.muted,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 2,
  },

  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: isTinyPhone ? 14 : 18,
    borderRadius: 20,
    marginTop: 4,
    borderWidth: 1,
    borderColor: COLORS.line,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },

  profileAvatar: {
    width: isTinyPhone ? 64 : 76,
    height: isTinyPhone ? 64 : 76,
    borderRadius: isTinyPhone ? 32 : 38,
    marginRight: isTinyPhone ? 12 : 16,
    backgroundColor: '#EAF3FF',
  },

  cameraBadge: {
    position: 'absolute',
    right: isTinyPhone ? 8 : 12,
    bottom: 2,
    width: 27,
    height: 27,
    borderRadius: 14,
    backgroundColor: COLORS.teal,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.white,
  },

  profileInfo: {
    flex: 1,
  },

  profileName: {
    color: COLORS.navy,
    fontSize: isTinyPhone ? 18 : 20,
    fontWeight: '900',
    marginBottom: 4,
  },

  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },

  verifiedText: {
    color: COLORS.green,
    fontSize: isTinyPhone ? 11.5 : 12.5,
    fontWeight: '800',
    marginLeft: 4,
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },

  infoText: {
    color: COLORS.muted,
    fontSize: isTinyPhone ? 11.5 : 13,
    fontWeight: '600',
    marginLeft: 6,
  },

  statsRow: {
    flexDirection: 'row',
    marginVertical: 20,
  },

  statCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingVertical: isTinyPhone ? 14 : 16,
    paddingHorizontal: 10,
    borderRadius: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.line,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },

  statCardGap: {
    marginRight: 10,
  },

  statIconWrap: {
    width: isTinyPhone ? 40 : 44,
    height: isTinyPhone ? 40 : 44,
    borderRadius: isTinyPhone ? 20 : 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },

  statCount: {
    color: COLORS.navy,
    fontSize: isTinyPhone ? 18 : 22,
    fontWeight: '900',
  },

  statLabel: {
    color: COLORS.muted,
    fontSize: isTinyPhone ? 11 : 12,
    fontWeight: '700',
    marginTop: 2,
  },

  sectionTitle: {
    color: COLORS.navy,
    fontSize: isTinyPhone ? 17 : 19,
    fontWeight: '900',
    marginBottom: 12,
    marginTop: 10,
  },

  menuCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },

  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
  },

  menuRowLast: {
    borderBottomWidth: 0,
  },

  menuIconCircle: {
    width: isTinyPhone ? 38 : 42,
    height: isTinyPhone ? 38 : 42,
    borderRadius: isTinyPhone ? 19 : 21,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },

  menuTextWrap: {
    flex: 1,
    paddingRight: 10,
  },

  menuTitle: {
    color: COLORS.navy,
    fontSize: isTinyPhone ? 14 : 15.5,
    fontWeight: '800',
  },

  menuSubtitle: {
    color: COLORS.muted,
    fontSize: isTinyPhone ? 11.5 : 12.5,
    fontWeight: '600',
    marginTop: 3,
  },

  toast: {
    position: 'absolute',
    left: 18,
    right: 18,
    bottom: 20,
    backgroundColor: COLORS.navy,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 50,
  },

  toastText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '800',
  },
});