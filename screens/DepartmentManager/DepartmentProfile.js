


import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  StatusBar,
  Platform,
  useWindowDimensions,
  Switch,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CommonActions } from '@react-navigation/native';
import DepartmentManagerBottomNavigation from '../../navigation/DepartmentManagerBottomNavigation';

const LOGO = require('../../assets/images/homelogo.png');

const COLORS = {
  navy: '#082B5F',
  navyDark: '#061B3E',
  text: '#1F2A44',
  muted: '#667085',
  white: '#FFFFFF',
  bg: '#F8FBFF',
  line: '#E4EAF2',

  blue: '#0A62D0',
  blueSoft: '#EAF2FF',
  green: '#159947',
  greenSoft: '#EAF8EC',
  orange: '#EF6C00',
  orangeSoft: '#FFF1E4',
  teal: '#008B8B',
  tealSoft: '#E7F8F7',
  purple: '#7B3FE4',
  purpleSoft: '#F2EAFE',
  red: '#F04438',
  redSoft: '#FFF1F0',
};

const SHADOW = {
  shadowColor: '#0B1F3D',
  shadowOpacity: 0.06,
  shadowRadius: 8,
  shadowOffset: { width: 0, height: 4 },
  elevation: 3,
};

const managerProfile = {
  name: 'Department Manager',
  role: 'Department Manager',
  employeeId: 'DM-1024',
  email: 'department.manager@aurov.com',
  phone: '+91 98765 43210',
  department: 'Department Management',
  location: 'Hyderabad, Telangana',
  status: 'Active',
  joiningDate: '12 Jan 2024',
  reportingTo: 'Operations Head',
};

const workStats = [
  {
    title: 'Reports',
    value: '48',
    subtitle: 'Reviewed',
    icon: 'document-text-outline',
    color: COLORS.blue,
    bg: COLORS.blueSoft,
    route: 'DepartmentReports',
  },
  {
    title: 'Team',
    value: '28',
    subtitle: 'Members',
    icon: 'people-outline',
    color: COLORS.green,
    bg: COLORS.greenSoft,
    route: 'DepartmentTeamMembers',
  },
  {
    title: 'KPIs',
    value: '86%',
    subtitle: 'Score',
    icon: 'stats-chart-outline',
    color: COLORS.teal,
    bg: COLORS.tealSoft,
    route: 'DepartmentTeamKPIs',
  },
  {
    title: 'Pending',
    value: '14',
    subtitle: 'Reviews',
    icon: 'clipboard-outline',
    color: COLORS.orange,
    bg: COLORS.orangeSoft,
    route: 'DepartmentReviewQueue',
  },
];

const accessItems = [
  {
    title: 'Department Reports',
    subtitle: 'View and review department reports',
    icon: 'document-text-outline',
    color: COLORS.blue,
    bg: COLORS.blueSoft,
    route: 'DepartmentReports',
  },
  {
    title: 'Team Performance',
    subtitle: 'Track team score and productivity',
    icon: 'trending-up-outline',
    color: COLORS.green,
    bg: COLORS.greenSoft,
    route: 'DepartmentPerformance',
  },
  {
    title: 'Team KPIs',
    subtitle: 'Monitor KPIs and weekly progress',
    icon: 'pie-chart-outline',
    color: COLORS.teal,
    bg: COLORS.tealSoft,
    route: 'DepartmentTeamKPIs',
  },
  {
    title: 'Coordination',
    subtitle: 'Manage cross-functional updates',
    icon: 'git-network-outline',
    color: COLORS.purple,
    bg: COLORS.purpleSoft,
    route: 'DepartmentCoordination',
  },
];

const settingItems = [
  {
    title: 'Notifications',
    subtitle: 'Department alerts and updates',
    icon: 'notifications-outline',
    color: COLORS.blue,
    bg: COLORS.blueSoft,
    route: 'DepartmentNotifications',
  },
  {
    title: 'Security',
    subtitle: 'Password, sessions and account safety',
    icon: 'lock-closed-outline',
    color: COLORS.green,
    bg: COLORS.greenSoft,
    screen: 'security',
  },
  {
    title: 'Support',
    subtitle: 'Help center and contact support',
    icon: 'help-circle-outline',
    color: COLORS.orange,
    bg: COLORS.orangeSoft,
    screen: 'support',
  },
];

const securityRows = [
  {
    title: 'Change Password',
    subtitle: 'Update your login password',
    icon: 'key-outline',
    color: COLORS.blue,
    bg: COLORS.blueSoft,
  },
  {
    title: 'Login Activity',
    subtitle: 'Last login today at 10:30 AM',
    icon: 'time-outline',
    color: COLORS.green,
    bg: COLORS.greenSoft,
  },
  {
    title: 'Trusted Devices',
    subtitle: '2 devices currently trusted',
    icon: 'phone-portrait-outline',
    color: COLORS.teal,
    bg: COLORS.tealSoft,
  },
  {
    title: 'Account Privacy',
    subtitle: 'Manage profile visibility and access',
    icon: 'shield-checkmark-outline',
    color: COLORS.purple,
    bg: COLORS.purpleSoft,
  },
];

const supportRows = [
  {
    title: 'Help Center',
    subtitle: 'Read common questions and answers',
    icon: 'book-outline',
    color: COLORS.blue,
    bg: COLORS.blueSoft,
  },
  {
    title: 'Contact Admin',
    subtitle: 'Raise your issue to admin team',
    icon: 'person-circle-outline',
    color: COLORS.green,
    bg: COLORS.greenSoft,
  },
  {
    title: 'Report Issue',
    subtitle: 'Report app, login or dashboard problem',
    icon: 'bug-outline',
    color: COLORS.orange,
    bg: COLORS.orangeSoft,
  },
  {
    title: 'App Guide',
    subtitle: 'Learn how to use department tools',
    icon: 'information-circle-outline',
    color: COLORS.purple,
    bg: COLORS.purpleSoft,
  },
];

const faqItems = [
  {
    question: 'How can I review pending reports?',
    answer: 'Open Department Reports or Review Queue from your profile access section.',
  },
  {
    question: 'How can I update password?',
    answer: 'Open Security and use the Change Password option.',
  },
  {
    question: 'How can I contact admin?',
    answer: 'Open Support and choose Contact Admin or Report Issue.',
  },
];

function safeNavigate(navigation, route, params) {
  if (!route || !navigation?.navigate) return;
  navigation.navigate(route, params);
}

function findNavigatorWithRoute(navigation, allowedRoutes) {
  let currentNavigation = navigation;

  while (currentNavigation) {
    const state = currentNavigation.getState?.();
    const foundRoute = state?.routeNames?.find(routeName =>
      allowedRoutes.includes(routeName)
    );

    if (foundRoute) {
      return {
        navigator: currentNavigation,
        routeName: foundRoute,
      };
    }

    currentNavigation = currentNavigation.getParent?.();
  }

  return {
    navigator: navigation,
    routeName: allowedRoutes[0],
  };
}

function logoutToLogin(navigation) {
  if (!navigation) return;

  const loginRoutes = ['LoginScreen', 'Login', 'AuthLogin', 'StaffLogin'];

  const { navigator, routeName } = findNavigatorWithRoute(navigation, loginRoutes);

  navigator.dispatch(
    CommonActions.reset({
      index: 0,
      routes: [{ name: routeName }],
    })
  );
}

export default function DepartmentProfileScreen({ navigation }) {
  const { width } = useWindowDimensions();

  const [activeScreen, setActiveScreen] = useState('profile');
  const [twoStepEnabled, setTwoStepEnabled] = useState(true);
  const [deviceAlertsEnabled, setDeviceAlertsEnabled] = useState(true);
  const [supportUpdatesEnabled, setSupportUpdatesEnabled] = useState(false);

  const isSmall = width <= 360;
  const pagePadding = isSmall ? 10 : 12;
  const columnGap = isSmall ? 6 : 8;
  const screenWidth = Math.min(width || 390, 520);
  const contentWidth = screenWidth - pagePadding * 2;

  const statCardWidth = useMemo(() => {
    return Math.floor((contentWidth - columnGap * 3) / 4);
  }, [contentWidth, columnGap]);

  const pageTitle =
    activeScreen === 'security'
      ? 'Security'
      : activeScreen === 'support'
        ? 'Support'
        : 'Profile';

  const handleBack = () => {
    if (activeScreen !== 'profile') {
      setActiveScreen('profile');
      return;
    }

    if (navigation?.canGoBack?.()) {
      navigation.goBack();
    } else {
      safeNavigate(navigation, 'DepartmentManagerDashboard');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <View style={styles.screen}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          bounces={false}
          contentContainerStyle={[
            styles.scrollContent,
            {
              paddingHorizontal: pagePadding,
              paddingBottom: Platform.OS === 'ios' ? 108 : 98,
            },
          ]}
        >
          <Header
            navigation={navigation}
            title={pageTitle}
            onBack={handleBack}
          />

          {activeScreen === 'profile' ? (
            <ProfileContent
              navigation={navigation}
              isSmall={isSmall}
              statCardWidth={statCardWidth}
              columnGap={columnGap}
              setActiveScreen={setActiveScreen}
            />
          ) : null}

          {activeScreen === 'security' ? (
            <SecurityScreen
              twoStepEnabled={twoStepEnabled}
              setTwoStepEnabled={setTwoStepEnabled}
              deviceAlertsEnabled={deviceAlertsEnabled}
              setDeviceAlertsEnabled={setDeviceAlertsEnabled}
            />
          ) : null}

          {activeScreen === 'support' ? (
            <SupportScreen
              supportUpdatesEnabled={supportUpdatesEnabled}
              setSupportUpdatesEnabled={setSupportUpdatesEnabled}
            />
          ) : null}
        </ScrollView>

        <DepartmentManagerBottomNavigation
          navigation={navigation}
          activeTab="Profile"
        />
      </View>
    </SafeAreaView>
  );
}

function Header({ navigation, title, onBack }) {
  return (
    <View style={styles.header}>
      <TouchableOpacity
        activeOpacity={0.85}
        style={styles.backButton}
        onPress={onBack}
      >
        <Ionicons name="arrow-back" size={22} color={COLORS.navy} />
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={0.85}
        style={styles.logoWrap}
        onPress={() => safeNavigate(navigation, 'DepartmentManagerDashboard')}
      >
        <Image source={LOGO} style={styles.logo} resizeMode="contain" />
        <Text style={styles.headerTitle}>{title}</Text>
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={0.85}
        style={styles.notificationButton}
        onPress={() => safeNavigate(navigation, 'DepartmentNotifications')}
      >
        <Ionicons name="notifications-outline" size={24} color={COLORS.navy} />

        <View style={styles.notificationBadge}>
          <Text style={styles.notificationBadgeText}>3</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

function ProfileContent({
  navigation,
  isSmall,
  statCardWidth,
  columnGap,
  setActiveScreen,
}) {
  return (
    <>
      <ProfileHero isSmall={isSmall} />

      <View style={styles.statsRow}>
        {workStats.map((item, index) => (
          <StatMiniCard
            key={item.title}
            item={item}
            width={statCardWidth}
            marginRight={index === workStats.length - 1 ? 0 : columnGap}
            onPress={() => safeNavigate(navigation, item.route)}
          />
        ))}
      </View>

      <ProfileDetailsCard />

      <SectionCard title="Department Access">
        {accessItems.map((item, index) => (
          <ActionRow
            key={item.title}
            item={item}
            showBorder={index !== accessItems.length - 1}
            onPress={() => safeNavigate(navigation, item.route)}
          />
        ))}
      </SectionCard>

      <SectionCard title="Settings">
        {settingItems.map((item, index) => (
          <ActionRow
            key={item.title}
            item={item}
            showBorder={index !== settingItems.length - 1}
            onPress={() => {
              if (item.screen) {
                setActiveScreen(item.screen);
                return;
              }

              safeNavigate(navigation, item.route);
            }}
          />
        ))}
      </SectionCard>

      <TouchableOpacity
        activeOpacity={0.88}
        style={styles.logoutButton}
        onPress={() => logoutToLogin(navigation)}
      >
        <View style={styles.logoutIconCircle}>
          <Ionicons name="log-out-outline" size={21} color={COLORS.red} />
        </View>

        <View style={styles.logoutTextBox}>
          <Text style={styles.logoutTitle}>Logout</Text>
          <Text style={styles.logoutSubtitle}>Go back to login screen</Text>
        </View>

        <Ionicons name="chevron-forward" size={18} color={COLORS.red} />
      </TouchableOpacity>
    </>
  );
}

function ProfileHero({ isSmall }) {
  return (
    <View style={styles.heroCard}>
      <View style={styles.avatarCircle}>
        <Text style={styles.avatarText}>DM</Text>
      </View>

      <View style={styles.heroTextBox}>
        <Text
          style={[styles.profileName, isSmall && styles.profileNameSmall]}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.82}
        >
          {managerProfile.name}
        </Text>

        <View style={styles.roleRow}>
          <View style={styles.rolePill}>
            <Text style={styles.rolePillText}>{managerProfile.role}</Text>
          </View>

          <View style={styles.statusPill}>
            <View style={styles.statusDot} />
            <Text style={styles.statusText}>{managerProfile.status}</Text>
          </View>
        </View>

        <Text style={styles.employeeText}>
          Employee ID: {managerProfile.employeeId}
        </Text>
      </View>
    </View>
  );
}

function StatMiniCard({ item, width, marginRight, onPress }) {
  return (
    <TouchableOpacity
      activeOpacity={0.88}
      style={[styles.statMiniCard, { width, marginRight }]}
      onPress={onPress}
    >
      <View style={[styles.statIconCircle, { backgroundColor: item.bg }]}>
        <Ionicons name={item.icon} size={17} color={item.color} />
      </View>

      <Text style={styles.statValue} numberOfLines={1} adjustsFontSizeToFit>
        {item.value}
      </Text>

      <Text
        style={styles.statTitle}
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.75}
      >
        {item.title}
      </Text>

      <Text
        style={styles.statSubtitle}
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.75}
      >
        {item.subtitle}
      </Text>
    </TouchableOpacity>
  );
}

function ProfileDetailsCard() {
  return (
    <View style={styles.detailsCard}>
      <Text style={styles.sectionTitle}>Profile Details</Text>

      <InfoRow
        icon="mail-outline"
        label="Email"
        value={managerProfile.email}
        color={COLORS.blue}
        bg={COLORS.blueSoft}
      />

      <InfoRow
        icon="call-outline"
        label="Phone"
        value={managerProfile.phone}
        color={COLORS.green}
        bg={COLORS.greenSoft}
      />

      <InfoRow
        icon="business-outline"
        label="Department"
        value={managerProfile.department}
        color={COLORS.teal}
        bg={COLORS.tealSoft}
      />

      <InfoRow
        icon="location-outline"
        label="Location"
        value={managerProfile.location}
        color={COLORS.orange}
        bg={COLORS.orangeSoft}
      />

      <InfoRow
        icon="calendar-outline"
        label="Joining Date"
        value={managerProfile.joiningDate}
        color={COLORS.purple}
        bg={COLORS.purpleSoft}
      />

      <InfoRow
        icon="shield-checkmark-outline"
        label="Reporting To"
        value={managerProfile.reportingTo}
        color={COLORS.navy}
        bg={COLORS.blueSoft}
        last
      />
    </View>
  );
}

function SecurityScreen({
  twoStepEnabled,
  setTwoStepEnabled,
  deviceAlertsEnabled,
  setDeviceAlertsEnabled,
}) {
  return (
    <>
      <View style={styles.innerHeroCard}>
        <View style={styles.innerHeroIcon}>
          <Ionicons name="shield-checkmark-outline" size={29} color={COLORS.white} />
        </View>

        <View style={styles.innerHeroTextBox}>
          <Text style={styles.innerHeroTitle}>Account Security</Text>
          <Text style={styles.innerHeroSubtitle}>
            Manage password, login activity, trusted devices and safety settings.
          </Text>
        </View>
      </View>

      <View style={styles.securityStatusCard}>
        <View style={styles.securityScoreRow}>
          <View>
            <Text style={styles.securityScoreLabel}>Security Score</Text>
            <Text style={styles.securityScoreValue}>92%</Text>
          </View>

          <View style={styles.securityGoodPill}>
            <Ionicons name="checkmark-circle" size={15} color={COLORS.green} />
            <Text style={styles.securityGoodText}>Protected</Text>
          </View>
        </View>

        <View style={styles.progressTrack}>
          <View style={styles.progressFill} />
        </View>

        <Text style={styles.securityHint}>
          Your account is protected. Keep two-step verification enabled for extra safety.
        </Text>
      </View>

      <SectionCard title="Security Controls">
        <SwitchRow
          title="Two-Step Verification"
          subtitle="Require extra verification while logging in"
          icon="shield-outline"
          color={COLORS.green}
          bg={COLORS.greenSoft}
          value={twoStepEnabled}
          onValueChange={setTwoStepEnabled}
          showBorder
        />

        <SwitchRow
          title="New Device Alerts"
          subtitle="Notify when login happens from a new device"
          icon="notifications-outline"
          color={COLORS.blue}
          bg={COLORS.blueSoft}
          value={deviceAlertsEnabled}
          onValueChange={setDeviceAlertsEnabled}
        />
      </SectionCard>

      <SectionCard title="Account Safety">
        {securityRows.map((item, index) => (
          <ActionRow
            key={item.title}
            item={item}
            showBorder={index !== securityRows.length - 1}
            onPress={() => {}}
          />
        ))}
      </SectionCard>

      <View style={styles.noteCard}>
        <View style={styles.noteIconCircle}>
          <Ionicons name="information-circle-outline" size={22} color={COLORS.blue} />
        </View>

        <View style={styles.noteTextBox}>
          <Text style={styles.noteTitle}>Security Note</Text>
          <Text style={styles.noteText}>
            Never share your password or OTP with anyone. Admin team will never ask for your password.
          </Text>
        </View>
      </View>
    </>
  );
}

function SupportScreen({ supportUpdatesEnabled, setSupportUpdatesEnabled }) {
  return (
    <>
      <View style={styles.innerHeroCard}>
        <View style={[styles.innerHeroIcon, { backgroundColor: COLORS.orange }]}>
          <Ionicons name="headset-outline" size={29} color={COLORS.white} />
        </View>

        <View style={styles.innerHeroTextBox}>
          <Text style={styles.innerHeroTitle}>Support Center</Text>
          <Text style={styles.innerHeroSubtitle}>
            Get help for dashboard, login, reports, team KPIs and coordination issues.
          </Text>
        </View>
      </View>

      <View style={styles.supportContactCard}>
        <Text style={styles.sectionTitle}>Need Help?</Text>

        <View style={styles.supportInfoRow}>
          <View style={[styles.infoIconCircle, { backgroundColor: COLORS.blueSoft }]}>
            <Ionicons name="mail-outline" size={18} color={COLORS.blue} />
          </View>

          <View style={styles.infoTextBox}>
            <Text style={styles.infoLabel}>Support Email</Text>
            <Text style={styles.infoValue} numberOfLines={1}>
              support@aurov.com
            </Text>
          </View>
        </View>

        <View style={styles.supportInfoRowLast}>
          <View style={[styles.infoIconCircle, { backgroundColor: COLORS.greenSoft }]}>
            <Ionicons name="call-outline" size={18} color={COLORS.green} />
          </View>

          <View style={styles.infoTextBox}>
            <Text style={styles.infoLabel}>Support Phone</Text>
            <Text style={styles.infoValue} numberOfLines={1}>
              +91 98765 43210
            </Text>
          </View>
        </View>
      </View>

      <SectionCard title="Support Options">
        {supportRows.map((item, index) => (
          <ActionRow
            key={item.title}
            item={item}
            showBorder={index !== supportRows.length - 1}
            onPress={() => {}}
          />
        ))}
      </SectionCard>

      <SectionCard title="Support Settings">
        <SwitchRow
          title="Support Updates"
          subtitle="Receive support ticket and help center updates"
          icon="megaphone-outline"
          color={COLORS.orange}
          bg={COLORS.orangeSoft}
          value={supportUpdatesEnabled}
          onValueChange={setSupportUpdatesEnabled}
        />
      </SectionCard>

      <View style={styles.faqCard}>
        <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>

        {faqItems.map((item, index) => (
          <View
            key={item.question}
            style={[
              styles.faqItem,
              index === faqItems.length - 1 && styles.noBorder,
            ]}
          >
            <Text style={styles.faqQuestion}>{item.question}</Text>
            <Text style={styles.faqAnswer}>{item.answer}</Text>
          </View>
        ))}
      </View>
    </>
  );
}

function InfoRow({ icon, label, value, color, bg, last }) {
  return (
    <View style={[styles.infoRow, last && styles.noBorder]}>
      <View style={[styles.infoIconCircle, { backgroundColor: bg }]}>
        <Ionicons name={icon} size={18} color={color} />
      </View>

      <View style={styles.infoTextBox}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue} numberOfLines={1}>
          {value}
        </Text>
      </View>
    </View>
  );
}

function SectionCard({ title, children }) {
  return (
    <View style={styles.sectionCard}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionBody}>{children}</View>
    </View>
  );
}

function ActionRow({ item, showBorder, onPress }) {
  return (
    <TouchableOpacity
      activeOpacity={0.86}
      style={[styles.actionRow, showBorder && styles.actionBorder]}
      onPress={onPress}
    >
      <View style={[styles.actionIconCircle, { backgroundColor: item.bg }]}>
        <Ionicons name={item.icon} size={19} color={item.color} />
      </View>

      <View style={styles.actionTextBox}>
        <Text style={styles.actionTitle} numberOfLines={1}>
          {item.title}
        </Text>

        <Text style={styles.actionSubtitle} numberOfLines={1}>
          {item.subtitle}
        </Text>
      </View>

      <Ionicons name="chevron-forward" size={18} color={COLORS.muted} />
    </TouchableOpacity>
  );
}

function SwitchRow({
  title,
  subtitle,
  icon,
  color,
  bg,
  value,
  onValueChange,
  showBorder,
}) {
  return (
    <View style={[styles.switchRow, showBorder && styles.actionBorder]}>
      <View style={[styles.actionIconCircle, { backgroundColor: bg }]}>
        <Ionicons name={icon} size={19} color={color} />
      </View>

      <View style={styles.actionTextBox}>
        <Text style={styles.actionTitle} numberOfLines={1}>
          {title}
        </Text>

        <Text style={styles.actionSubtitle} numberOfLines={2}>
          {subtitle}
        </Text>
      </View>

      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: '#D0D5DD', true: COLORS.greenSoft }}
        thumbColor={value ? COLORS.green : '#F4F4F5'}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },

  screen: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },

  scrollContent: {
    paddingTop: Platform.OS === 'android' ? 6 : 2,
  },

  header: {
    minHeight: 62,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
    flexDirection: 'row',
    alignItems: 'center',
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },

  logoWrap: {
    flex: 1,
    minHeight: 58,
    justifyContent: 'center',
    alignItems: 'center',
  },

  logo: {
    width: 145,
    height: 34,
  },

  headerTitle: {
    marginTop: -2,
    color: COLORS.navy,
    fontSize: 11,
    fontWeight: '900',
  },

  notificationButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },

  notificationBadge: {
    position: 'absolute',
    top: 4,
    right: 3,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: COLORS.navy,
    borderWidth: 2,
    borderColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },

  notificationBadgeText: {
    color: COLORS.white,
    fontSize: 10.5,
    fontWeight: '900',
  },

  heroCard: {
    marginTop: 13,
    borderRadius: 17,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 13,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    ...SHADOW,
  },

  avatarCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: COLORS.navy,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: COLORS.tealSoft,
  },

  avatarText: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: '900',
  },

  heroTextBox: {
    flex: 1,
    marginLeft: 13,
  },

  profileName: {
    color: COLORS.navy,
    fontSize: 22,
    lineHeight: 27,
    fontWeight: '900',
  },

  profileNameSmall: {
    fontSize: 20,
    lineHeight: 25,
  },

  roleRow: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },

  rolePill: {
    minHeight: 26,
    borderRadius: 7,
    backgroundColor: COLORS.navy,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 7,
    marginBottom: 5,
  },

  rolePillText: {
    color: COLORS.white,
    fontSize: 11.5,
    fontWeight: '900',
  },

  statusPill: {
    minHeight: 26,
    borderRadius: 7,
    backgroundColor: COLORS.greenSoft,
    paddingHorizontal: 9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 5,
  },

  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.green,
    marginRight: 5,
  },

  statusText: {
    color: COLORS.green,
    fontSize: 11.2,
    fontWeight: '900',
  },

  employeeText: {
    marginTop: 3,
    color: COLORS.muted,
    fontSize: 12.4,
    fontWeight: '800',
  },

  statsRow: {
    marginTop: 13,
    flexDirection: 'row',
    alignItems: 'stretch',
  },

  statMiniCard: {
    minHeight: 95,
    borderRadius: 13,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 4,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOW,
  },

  statIconCircle: {
    width: 33,
    height: 33,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },

  statValue: {
    color: COLORS.navy,
    fontSize: 19,
    lineHeight: 23,
    fontWeight: '900',
    textAlign: 'center',
  },

  statTitle: {
    marginTop: 2,
    color: COLORS.text,
    fontSize: 9.6,
    fontWeight: '900',
    textAlign: 'center',
  },

  statSubtitle: {
    marginTop: 2,
    color: COLORS.muted,
    fontSize: 8.5,
    fontWeight: '800',
    textAlign: 'center',
  },

  detailsCard: {
    marginTop: 13,
    borderRadius: 15,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 12,
    paddingTop: 13,
    paddingBottom: 2,
    ...SHADOW,
  },

  sectionCard: {
    marginTop: 13,
    borderRadius: 15,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 12,
    paddingTop: 13,
    paddingBottom: 4,
    ...SHADOW,
  },

  sectionTitle: {
    color: COLORS.navy,
    fontSize: 16.5,
    lineHeight: 21,
    fontWeight: '900',
    marginBottom: 7,
  },

  sectionBody: {
    marginTop: 1,
  },

  infoRow: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
  },

  supportInfoRow: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
  },

  supportInfoRowLast: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
  },

  noBorder: {
    borderBottomWidth: 0,
  },

  infoIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  infoTextBox: {
    flex: 1,
  },

  infoLabel: {
    color: COLORS.muted,
    fontSize: 11.2,
    fontWeight: '800',
  },

  infoValue: {
    marginTop: 3,
    color: COLORS.text,
    fontSize: 13.4,
    fontWeight: '900',
  },

  actionRow: {
    minHeight: 67,
    flexDirection: 'row',
    alignItems: 'center',
  },

  switchRow: {
    minHeight: 72,
    flexDirection: 'row',
    alignItems: 'center',
  },

  actionBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
  },

  actionIconCircle: {
    width: 41,
    height: 41,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  actionTextBox: {
    flex: 1,
    paddingRight: 8,
  },

  actionTitle: {
    color: COLORS.text,
    fontSize: 13.5,
    fontWeight: '900',
  },

  actionSubtitle: {
    marginTop: 3,
    color: COLORS.muted,
    fontSize: 11.2,
    lineHeight: 15,
    fontWeight: '700',
  },

  logoutButton: {
    marginTop: 13,
    minHeight: 70,
    borderRadius: 15,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: '#FFD6D2',
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    ...SHADOW,
  },

  logoutIconCircle: {
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: COLORS.redSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  logoutTextBox: {
    flex: 1,
  },

  logoutTitle: {
    color: COLORS.red,
    fontSize: 14.2,
    fontWeight: '900',
  },

  logoutSubtitle: {
    marginTop: 3,
    color: COLORS.muted,
    fontSize: 11.2,
    fontWeight: '700',
  },

  innerHeroCard: {
    marginTop: 13,
    borderRadius: 17,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 13,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    ...SHADOW,
  },

  innerHeroIcon: {
    width: 61,
    height: 61,
    borderRadius: 31,
    backgroundColor: COLORS.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },

  innerHeroTextBox: {
    flex: 1,
    marginLeft: 13,
  },

  innerHeroTitle: {
    color: COLORS.navy,
    fontSize: 21,
    lineHeight: 26,
    fontWeight: '900',
  },

  innerHeroSubtitle: {
    marginTop: 5,
    color: COLORS.muted,
    fontSize: 12.2,
    lineHeight: 17,
    fontWeight: '700',
  },

  securityStatusCard: {
    marginTop: 13,
    borderRadius: 15,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 12,
    paddingVertical: 13,
    ...SHADOW,
  },

  securityScoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  securityScoreLabel: {
    color: COLORS.muted,
    fontSize: 12,
    fontWeight: '800',
  },

  securityScoreValue: {
    marginTop: 2,
    color: COLORS.navy,
    fontSize: 25,
    fontWeight: '900',
  },

  securityGoodPill: {
    minHeight: 28,
    borderRadius: 8,
    backgroundColor: COLORS.greenSoft,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },

  securityGoodText: {
    marginLeft: 5,
    color: COLORS.green,
    fontSize: 11.5,
    fontWeight: '900',
  },

  progressTrack: {
    marginTop: 12,
    height: 9,
    borderRadius: 6,
    backgroundColor: COLORS.line,
    overflow: 'hidden',
  },

  progressFill: {
    width: '92%',
    height: '100%',
    borderRadius: 6,
    backgroundColor: COLORS.green,
  },

  securityHint: {
    marginTop: 9,
    color: COLORS.muted,
    fontSize: 11.6,
    lineHeight: 16,
    fontWeight: '700',
  },

  noteCard: {
    marginTop: 13,
    borderRadius: 15,
    backgroundColor: COLORS.blueSoft,
    borderWidth: 1,
    borderColor: '#CDE0FF',
    paddingHorizontal: 12,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  noteIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  noteTextBox: {
    flex: 1,
  },

  noteTitle: {
    color: COLORS.navy,
    fontSize: 13.5,
    fontWeight: '900',
  },

  noteText: {
    marginTop: 4,
    color: COLORS.text,
    fontSize: 11.5,
    lineHeight: 16,
    fontWeight: '700',
  },

  supportContactCard: {
    marginTop: 13,
    borderRadius: 15,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 12,
    paddingTop: 13,
    paddingBottom: 4,
    ...SHADOW,
  },

  faqCard: {
    marginTop: 13,
    borderRadius: 15,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 12,
    paddingTop: 13,
    paddingBottom: 4,
    ...SHADOW,
  },

  faqItem: {
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
  },

  faqQuestion: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '900',
  },

  faqAnswer: {
    marginTop: 4,
    color: COLORS.muted,
    fontSize: 11.5,
    lineHeight: 16,
    fontWeight: '700',
  },
});