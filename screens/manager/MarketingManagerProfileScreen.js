

import React, { useState, useCallback, useMemo, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { CommonActions, useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';

import { useApp } from '../../context/AppContext';
import {
  ManagerShell,
  COLORS,
  MANAGER_PROFILE_IMAGE,
} from './MarketingManagerShared';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const isTinyPhone = SCREEN_WIDTH <= 340;

const PROFILE_KEY = 'MM_MANAGER_PROFILE';

const STORAGE_KEYS = {
  EXECUTIVES: 'MM_EXECUTIVES',
  PDF_WORK: 'MM_PDF_WORK_ASSIGNMENTS',
  MANAGER_UPLOADS: 'MM_DAILY_EMPLOYEE_PDF_UPLOADS',
  EXECUTIVE_SUBMISSIONS: 'ME_SUBMITTED_COMPLETED_WORKS',
  CAMPAIGNS: [
    'MM_CAMPAIGNS',
    'ME_CAMPAIGNS',
    'MARKETING_CAMPAIGNS',
    'CAMPAIGNS',
  ],
  LEADS: [
    'MM_LEADS',
    'ME_LEADS',
    'MARKETING_LEADS',
    'CRM_LEADS',
    'LEADS',
  ],
};

const UI = {
  navy: COLORS.navy || '#082B5F',
  teal: COLORS.teal || COLORS.green || '#00A86B',
  green: COLORS.green || '#00A86B',
  blue: COLORS.blue || '#1E7BFF',
  red: COLORS.red || '#EF4444',
  white: COLORS.white || '#FFFFFF',
  line: COLORS.line || '#E5EAF2',
  muted: COLORS.muted || '#6B7890',
  bg: COLORS.bg || '#F5F8FC',
};

const EMPTY_USER = {
  name: '',
  phone: '',
  email: '',
  avatar: '',
  employeeId: '',
  department: 'Marketing',
  designation: 'Marketing Manager',
  location: '',
};

const accountItems = [
  {
    id: 'personal',
    title: 'Personal Details',
    subtitle: 'Manage your personal information',
    icon: 'person-outline',
    color: UI.teal,
    route: 'MarketingManagerPersonalDetails',
  },
  {
    id: 'settings',
    title: 'Account Settings',
    subtitle: 'Manage your account preferences',
    icon: 'settings-outline',
    color: UI.teal,
    route: 'MarketingManagerAccountSettings',
  },
];

const supportItems = [
  {
    id: 'notifications',
    title: 'Notifications',
    subtitle: 'View work, leave and system alerts',
    icon: 'notifications-outline',
    color: UI.teal,
    route: 'MarketingManagerNotifications',
  },
  {
    id: 'support',
    title: 'Support',
    subtitle: 'Help, contact support or HR',
    icon: 'headset-outline',
    color: UI.teal,
    route: 'MarketingManagerSupport',
  },
  {
    id: 'logout',
    title: 'Logout',
    subtitle: 'Log out of your account',
    icon: 'log-out-outline',
    color: UI.red,
    isLogout: true,
  },
];

function cleanText(value, fallback = '') {
  if (value === null || value === undefined) return fallback;
  const text = String(value).trim();
  return text || fallback;
}

function normalizeProfile(value = {}) {
  return {
    name: cleanText(value.name || value.employeeName || value.fullName, ''),
    phone: cleanText(value.phone || value.mobile, ''),
    email: cleanText(value.email, ''),
    avatar: value.avatar || value.photo || value.image || value.profileImage || '',
    employeeId: cleanText(
      value.employeeId || value.id || value.staffId || value.managerId,
      ''
    ),
    department: cleanText(value.department, 'Marketing'),
    designation: cleanText(value.designation || value.role, 'Marketing Manager'),
    location: cleanText(value.location || value.branch || value.city, ''),
  };
}

function mergeProfiles(...profiles) {
  return profiles.reduce(
    (result, profile) => ({
      ...result,
      ...Object.fromEntries(
        Object.entries(profile || {}).filter(([, value]) => {
          if (value === null || value === undefined) return false;
          if (typeof value === 'string') return value.trim() !== '';
          return true;
        })
      ),
    }),
    { ...EMPTY_USER }
  );
}

function extractArrayPayload(parsed) {
  if (Array.isArray(parsed)) return parsed;

  if (!parsed || typeof parsed !== 'object') return [];

  const possibleArrays = [
    parsed.items,
    parsed.data,
    parsed.records,
    parsed.employees,
    parsed.executives,
    parsed.assignments,
    parsed.tasks,
    parsed.work,
    parsed.uploads,
    parsed.dailyUploads,
    parsed.submissions,
    parsed.campaigns,
    parsed.leads,
  ].filter(Array.isArray);

  if (possibleArrays.length === 0) return [];

  return possibleArrays.sort((a, b) => b.length - a.length)[0];
}

async function readJsonArray(key) {
  try {
    const raw = await AsyncStorage.getItem(key);

    if (!raw) return [];

    const parsed = JSON.parse(raw);
    const rows = extractArrayPayload(parsed);

    return Array.isArray(rows) ? rows : [];
  } catch (error) {
    return [];
  }
}

async function readManyJsonArray(keys) {
  const all = [];

  for (const key of keys) {
    const rows = await readJsonArray(key);
    all.push(...rows);
  }

  return all;
}

async function readProfile() {
  try {
    const raw = await AsyncStorage.getItem(PROFILE_KEY);

    if (!raw) {
      return EMPTY_USER;
    }

    const parsed = JSON.parse(raw);
    return normalizeProfile(parsed);
  } catch (error) {
    return EMPTY_USER;
  }
}

async function saveProfile(profile) {
  try {
    await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch (error) {
    // Avoid UI crash.
  }
}

function getImageSource(value) {
  if (typeof value === 'number') {
    return value;
  }

  if (typeof value === 'string' && value.trim()) {
    return { uri: value };
  }

  if (typeof MANAGER_PROFILE_IMAGE === 'number') {
    return MANAGER_PROFILE_IMAGE;
  }

  if (typeof MANAGER_PROFILE_IMAGE === 'string' && MANAGER_PROFILE_IMAGE.trim()) {
    return { uri: MANAGER_PROFILE_IMAGE };
  }

  return {
    uri: 'https://ui-avatars.com/api/?name=Marketing+Manager&background=00A86B&color=FFFFFF&size=256',
  };
}

function getRouteNames(navigation) {
  const names = new Set();

  try {
    let nav = navigation;

    while (nav) {
      const state = nav.getState?.();

      if (Array.isArray(state?.routeNames)) {
        state.routeNames.forEach(name => names.add(name));
      }

      if (Array.isArray(state?.routes)) {
        state.routes.forEach(route => {
          if (route?.name) names.add(route.name);

          if (Array.isArray(route?.state?.routeNames)) {
            route.state.routeNames.forEach(name => names.add(name));
          }

          if (Array.isArray(route?.state?.routes)) {
            route.state.routes.forEach(child => {
              if (child?.name) names.add(child.name);
            });
          }
        });
      }

      nav = nav.getParent?.();
    }
  } catch (error) {
    // Navigation state can be unavailable during initial render.
  }

  return Array.from(names);
}

function safeDate(value) {
  const date = value ? new Date(value) : null;
  return date && !Number.isNaN(date.getTime()) ? date : null;
}

function isSubmittedStatus(status) {
  const value = String(status || '').toLowerCase();

  return (
    value.includes('submitted') ||
    value.includes('uploaded') ||
    value.includes('completed') ||
    value.includes('done') ||
    value.includes('approved')
  );
}

function getEmployeeKey(employee, index = 0) {
  return cleanText(
    employee?.employeeId ||
      employee?.id ||
      employee?.executiveId ||
      employee?.staffId ||
      employee?.email ||
      employee?.phone,
    `EMP-${index}`
  );
}

function isMarketingExecutive(employee) {
  const status = String(employee?.status || '').toLowerCase();
  const role = String(employee?.role || '').toLowerCase();
  const department = String(employee?.department || '').toLowerCase();
  const designation = String(employee?.designation || '').toLowerCase();

  if (status === 'inactive' || employee?.active === false) return false;

  return (
    role.includes('marketing executive') ||
    designation.includes('marketing executive') ||
    (department.includes('marketing') && role.includes('executive')) ||
    (department.includes('marketing') && designation.includes('executive'))
  );
}

function mergeUnique(rows, getKey) {
  const map = new Map();

  rows.filter(Boolean).forEach((item, index) => {
    const key = getKey(item, index);

    if (!map.has(key)) {
      map.set(key, item);
    } else {
      map.set(key, {
        ...map.get(key),
        ...item,
      });
    }
  });

  return Array.from(map.values());
}

export default function MarketingManagerProfileScreen({ navigation }) {
  const app = useApp();
  const toastTimerRef = useRef(null);

  const [toast, setToast] = useState('');
  const [user, setUser] = useState(EMPTY_USER);

  const [storageData, setStorageData] = useState({
    executives: [],
    assignments: [],
    submissions: [],
    campaigns: [],
    leads: [],
  });

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      async function loadProfile() {
        const savedProfile = await readProfile();

        const contextProfile = normalizeProfile(
          app?.profiles?.marketingManager ||
            app?.auth?.user ||
            app?.profiles?.employee ||
            {}
        );

        const finalProfile = mergeProfiles(
          EMPTY_USER,
          contextProfile,
          savedProfile
        );

        const [
          executiveRows,
          assignmentRows,
          managerUploads,
          executiveSubmissions,
          campaignRows,
          leadRows,
        ] = await Promise.all([
          readJsonArray(STORAGE_KEYS.EXECUTIVES),
          readJsonArray(STORAGE_KEYS.PDF_WORK),
          readJsonArray(STORAGE_KEYS.MANAGER_UPLOADS),
          readJsonArray(STORAGE_KEYS.EXECUTIVE_SUBMISSIONS),
          readManyJsonArray(STORAGE_KEYS.CAMPAIGNS),
          readManyJsonArray(STORAGE_KEYS.LEADS),
        ]);

        if (isActive) {
          setUser(finalProfile);
          setStorageData({
            executives: executiveRows,
            assignments: assignmentRows,
            submissions: [...managerUploads, ...executiveSubmissions],
            campaigns: campaignRows,
            leads: leadRows,
          });
        }
      }

      loadProfile();

      return () => {
        isActive = false;

        if (toastTimerRef.current) {
          clearTimeout(toastTimerRef.current);
          toastTimerRef.current = null;
        }
      };
    }, [app?.profiles?.marketingManager, app?.auth?.user, app?.profiles?.employee])
  );

  const liveData = useMemo(() => {
    const contextEmployees = Array.isArray(app?.employees) ? app.employees : [];
    const contextAssignments = Array.isArray(app?.workAssignments)
      ? app.workAssignments
      : [];
    const contextSubmittedWorks = Array.isArray(app?.submittedWorks)
      ? app.submittedWorks
      : [];
    const contextDailyUploads = Array.isArray(app?.dailyUploads)
      ? app.dailyUploads
      : [];
    const contextCampaigns = Array.isArray(app?.campaigns) ? app.campaigns : [];
    const contextLeads = Array.isArray(app?.leads) ? app.leads : [];

    const executives = mergeUnique(
      [...contextEmployees, ...storageData.executives],
      getEmployeeKey
    ).filter(isMarketingExecutive);

    const assignments = mergeUnique(
      [...contextAssignments, ...storageData.assignments],
      (item, index) =>
        cleanText(
          item?.id || item?.taskId || item?.assignmentId || item?.workId,
          `TASK-${index}`
        )
    );

    const submissions = mergeUnique(
      [
        ...contextSubmittedWorks,
        ...contextDailyUploads,
        ...storageData.submissions,
      ],
      (item, index) =>
        cleanText(
          item?.id || item?.submissionId || item?.uploadId || item?.taskId,
          `SUB-${index}`
        )
    );

    const campaigns = mergeUnique(
      [...contextCampaigns, ...storageData.campaigns],
      (item, index) => cleanText(item?.id || item?.campaignId, `CAMP-${index}`)
    );

    const leads = mergeUnique(
      [...contextLeads, ...storageData.leads],
      (item, index) => cleanText(item?.id || item?.leadId || item?.phone, `LEAD-${index}`)
    );

    return {
      executives,
      assignments,
      submissions,
      campaigns,
      leads,
    };
  }, [app, storageData]);

  const completedWorks = liveData.submissions.length;
  const assignedWorks = liveData.assignments.length;
  const completedFromAssignments = liveData.assignments.filter(item =>
    isSubmittedStatus(item?.status)
  ).length;

  const finalCompletedCount = Math.max(completedWorks, completedFromAssignments);

  const stats = [
    {
      id: 'campaigns',
      count: String(liveData.campaigns.length),
      label: 'Campaigns',
      icon: 'megaphone-outline',
      iconColor: UI.blue,
      bg: '#EAF3FF',
      route: 'MMAssignPDFWork',
    },
    {
      id: 'tasks',
      count: String(assignedWorks),
      label: 'PDF Tasks',
      icon: 'document-text-outline',
      iconColor: UI.teal,
      bg: '#EAF9F8',
      route: 'MMAssignPDFWork',
    },
    {
      id: 'team',
      count: String(liveData.executives.length),
      label: 'Team',
      icon: 'people-outline',
      iconColor: UI.green,
      bg: '#EAF8EE',
      route: 'MMExecutiveList',
    },
  ];

  function showToast(text) {
    setToast(text);

    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }

    toastTimerRef.current = setTimeout(() => {
      setToast('');
      toastTimerRef.current = null;
    }, 1700);
  }

  function safeNavigate(routeName) {
    if (!routeName || !navigation?.navigate) return;

    const routeNames = getRouteNames(navigation);

    if (routeNames.length === 0 || routeNames.includes(routeName)) {
      navigation.navigate(routeName);
      return;
    }

    showToast(`${routeName} not added in Stack`);
  }

  function handleBack() {
    if (navigation?.canGoBack?.()) {
      navigation.goBack();
      return;
    }

    navigation?.navigate?.('MarketingManagerDashboard');
  }

  function handleLogout() {
    if (app?.logout) {
      app.logout();
    } else if (app?.signOut) {
      app.signOut();
    }

    if (navigation?.dispatch) {
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        })
      );
    } else {
      navigation?.navigate?.('Login');
    }
  }

  function handleMenuPress(item) {
    if (item.isLogout) {
      handleLogout();
      return;
    }

    if (item.route) {
      safeNavigate(item.route);
      return;
    }

    showToast('Screen coming soon');
  }

  async function pickProfileImage() {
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

      if (app?.setProfile) {
        app.setProfile('marketingManager', {
          ...updatedProfile,
          role: 'Marketing Manager',
        });
      }

      showToast('Profile image updated');
    } catch (error) {
      showToast('Image upload failed');
    }
  }

  return (
    <ManagerShell navigation={navigation} active="More" hideBack>
      <View style={styles.topHeader}>
        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.backBtn}
          onPress={handleBack}
        >
          <Ionicons name="arrow-back" size={22} color={UI.navy} />
        </TouchableOpacity>

        <View style={styles.headerTextWrap}>
          <Text style={styles.headerTitle}>Profile</Text>
          <Text style={styles.headerSub}>Manage your account details</Text>
        </View>
      </View>

      <TouchableOpacity
        activeOpacity={0.9}
        style={styles.profileCard}
        onPress={() => safeNavigate('MarketingManagerPersonalDetails')}
      >
        <TouchableOpacity activeOpacity={0.85} onPress={pickProfileImage}>
          <Image source={getImageSource(user.avatar)} style={styles.profileAvatar} />

          <View style={styles.cameraBadge}>
            <Ionicons name="camera" size={15} color={UI.white} />
          </View>
        </TouchableOpacity>

        <View style={styles.profileInfo}>
          <Text style={styles.profileName} numberOfLines={1}>
            {user.name || 'Marketing Manager'}
          </Text>

          <View style={styles.verifiedBadge}>
            <Ionicons
              name="checkmark-circle"
              size={isTinyPhone ? 14 : 16}
              color={UI.green}
            />
            <Text style={styles.verifiedText} numberOfLines={1}>
              Verified Employee
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons
              name="id-card-outline"
              size={isTinyPhone ? 15 : 17}
              color={UI.muted}
            />
            <Text style={styles.infoText} numberOfLines={1}>
              {user.employeeId || 'Employee ID not added'}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons
              name="call-outline"
              size={isTinyPhone ? 15 : 17}
              color={UI.muted}
            />
            <Text style={styles.infoText} numberOfLines={1}>
              {user.phone || 'Phone not added'}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons
              name="mail-outline"
              size={isTinyPhone ? 15 : 17}
              color={UI.muted}
            />
            <Text style={styles.infoText} numberOfLines={1}>
              {user.email || 'Email not added'}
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
            style={[
              styles.statCard,
              index !== stats.length - 1 && styles.statCardGap,
            ]}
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

      <View style={styles.workSummaryCard}>
        <View style={styles.summaryIcon}>
          <Ionicons name="checkmark-done-outline" size={22} color={UI.green} />
        </View>

        <View style={styles.summaryTextWrap}>
          <Text style={styles.summaryTitle}>Completed Work</Text>
          <Text style={styles.summarySub}>
            {finalCompletedCount} submitted/completed PDF work records found.
          </Text>
        </View>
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
        <Text style={[styles.menuTitle, item.isLogout && styles.logoutText]}>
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
    backgroundColor: UI.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: UI.line,
  },

  headerTextWrap: {
    flex: 1,
  },

  headerTitle: {
    color: UI.navy,
    fontSize: 22,
    fontWeight: '900',
  },

  headerSub: {
    color: UI.muted,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 2,
  },

  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: UI.white,
    padding: isTinyPhone ? 14 : 18,
    borderRadius: 20,
    marginTop: 4,
    borderWidth: 1,
    borderColor: UI.line,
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
    backgroundColor: UI.teal,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: UI.white,
  },

  profileInfo: {
    flex: 1,
  },

  profileName: {
    color: UI.navy,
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
    color: UI.green,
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
    color: UI.muted,
    fontSize: isTinyPhone ? 11.5 : 13,
    fontWeight: '600',
    marginLeft: 6,
  },

  statsRow: {
    flexDirection: 'row',
    marginTop: 20,
    marginBottom: 14,
  },

  statCard: {
    flex: 1,
    backgroundColor: UI.white,
    paddingVertical: isTinyPhone ? 14 : 16,
    paddingHorizontal: 10,
    borderRadius: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: UI.line,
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
    color: UI.navy,
    fontSize: isTinyPhone ? 18 : 22,
    fontWeight: '900',
  },

  statLabel: {
    color: UI.muted,
    fontSize: isTinyPhone ? 11 : 12,
    fontWeight: '700',
    marginTop: 2,
  },

  workSummaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: UI.white,
    borderWidth: 1,
    borderColor: UI.line,
    borderRadius: 18,
    padding: 14,
    marginBottom: 8,
  },

  summaryIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#EAF8EE',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  summaryTextWrap: {
    flex: 1,
  },

  summaryTitle: {
    color: UI.navy,
    fontSize: 14,
    fontWeight: '900',
  },

  summarySub: {
    color: UI.muted,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 3,
    lineHeight: 17,
  },

  sectionTitle: {
    color: UI.navy,
    fontSize: isTinyPhone ? 17 : 19,
    fontWeight: '900',
    marginBottom: 12,
    marginTop: 10,
  },

  menuCard: {
    backgroundColor: UI.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: UI.line,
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
    borderBottomColor: UI.line,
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
    color: UI.navy,
    fontSize: isTinyPhone ? 14 : 15.5,
    fontWeight: '800',
  },

  logoutText: {
    color: UI.red,
  },

  menuSubtitle: {
    color: UI.muted,
    fontSize: isTinyPhone ? 11.5 : 12.5,
    fontWeight: '600',
    marginTop: 3,
  },

  toast: {
    position: 'absolute',
    left: 18,
    right: 18,
    bottom: 20,
    backgroundColor: UI.navy,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 50,
    elevation: 20,
  },

  toastText: {
    color: UI.white,
    fontSize: 13,
    fontWeight: '800',
  },
});