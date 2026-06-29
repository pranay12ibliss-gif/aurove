import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { CommonActions } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { OperationsShell, COLORS } from './OperationsShared';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const isTinyPhone = SCREEN_WIDTH <= 340;

const profileImage = 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80';

const stats = [
  {
    id: 'projects',
    count: '42',
    label: 'Projects',
    icon: 'business-outline',
    iconColor: '#1A79C6',
    bg: '#E6F1FA',
    route: 'OperationsDashboard',
  },
  {
    id: 'teams',
    count: '126',
    label: 'Teams',
    icon: 'people-outline',
    iconColor: '#0BA16D',
    bg: '#E7F8EE',
    route: 'OperationsDashboard',
  },
  {
    id: 'tasks',
    count: '28',
    label: 'Tasks',
    icon: 'clipboard-outline',
    iconColor: '#F18F35',
    bg: '#FEF4EA',
    route: 'OperationsDashboard',
  },
];

const accountItems = [
  {
    id: 'personal',
    title: 'Personal Details',
    subtitle: 'Manage your personal information',
    icon: 'person-outline',
    color: COLORS.teal,
    route: 'OperationsProfile', 
  },
  {
    id: 'settings',
    title: 'Account Settings',
    subtitle: 'Manage your account preferences',
    icon: 'settings-outline',
    color: COLORS.teal,
    route: 'OperationsProfile',
  },
];

const supportItems = [
  {
    id: 'notifications',
    title: 'Notifications',
    subtitle: 'View workflow and system alerts',
    icon: 'notifications-outline',
    color: COLORS.teal,
    route: 'OperationsProfile',
  },
  {
    id: 'support',
    title: 'Support',
    subtitle: 'Help, contact support or HR',
    icon: 'headset-outline',
    color: COLORS.teal,
    route: 'OperationsProfile',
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

export default function OperationsProfileScreen({ navigation, route }) {
  const [toast, setToast] = useState('');
  
  const user = route?.params?.user || {
    name: 'Operations Head',
    phone: '+91 98765 43210',
    email: 'oh@gmail.com',
    avatar: profileImage,
    employeeId: 'EMP-OH-001',
  };

  const showToast = text => {
    setToast(text);
    setTimeout(() => setToast(''), 1700);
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
      navigation.navigate(item.route);
    } else {
      showToast('Screen coming soon');
    }
  };

  return (
    <OperationsShell navigation={navigation} active="More" hideBack={false}>
      <TouchableOpacity
        activeOpacity={0.85}
        style={styles.profileCard}
        onPress={() => showToast('Edit profile coming soon')}
      >
        <Image source={{ uri: user.avatar }} style={styles.profileAvatar} />

        <View style={styles.profileInfo}>
          <Text style={styles.profileName} numberOfLines={1}>
            {user.name}
          </Text>

          <View style={styles.verifiedBadge}>
            <Ionicons name="checkmark-circle" size={isTinyPhone ? 14 : 16} color={COLORS.green} />
            <Text style={styles.verifiedText} numberOfLines={1}>
              Verified Employee
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="call-outline" size={isTinyPhone ? 15 : 17} color={COLORS.muted} />
            <Text style={styles.infoText} numberOfLines={1}>{user.phone}</Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="mail-outline" size={isTinyPhone ? 15 : 17} color={COLORS.muted} />
            <Text style={styles.infoText} numberOfLines={1}>{user.email}</Text>
          </View>
        </View>

        <Ionicons name="chevron-forward" size={isTinyPhone ? 22 : 25} color="#7D879A" />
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
              <Ionicons name={item.icon} size={isTinyPhone ? 20 : 24} color={item.iconColor} />
            </View>

            <Text style={styles.statCount}>{item.count}</Text>
            <Text style={styles.statLabel} numberOfLines={1}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Account</Text>
      <View style={styles.menuCard}>
        {accountItems.map((item, index) => (
          <MenuRow key={item.id} item={item} isLast={index === accountItems.length - 1} onPress={() => handleMenuPress(item)} />
        ))}
      </View>

      <Text style={styles.sectionTitle}>Preferences & Support</Text>
      <View style={styles.menuCard}>
        {supportItems.map((item, index) => (
          <MenuRow key={item.id} item={item} isLast={index === supportItems.length - 1} onPress={() => handleMenuPress(item)} />
        ))}
      </View>

      {toast ? (
        <View style={styles.toast}>
          <Text style={styles.toastText}>{toast}</Text>
        </View>
      ) : null}
    </OperationsShell>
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
        <Ionicons name={item.icon} size={isTinyPhone ? 19 : 21} color={item.color} />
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
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: isTinyPhone ? 14 : 18,
    borderRadius: 20,
    marginTop: 15,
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
