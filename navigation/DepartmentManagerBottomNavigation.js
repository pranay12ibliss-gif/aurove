import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const COLORS = {
  navy: '#082B5F',
  muted: '#667085',
  white: '#FFFFFF',
  line: '#E4EAF2',
};

const bottomTabs = [
  {
    label: 'Dashboard',
    route: 'DepartmentManagerDashboard',
    icon: 'home',
    outline: 'home-outline',
  },
  {
    label: 'Reports',
    route: 'DepartmentReports',
    icon: 'document-text',
    outline: 'document-text-outline',
  },
  {
    label: 'Team',
    route: 'DepartmentTeamMembers',
    icon: 'people',
    outline: 'people-outline',
  },
  {
    label: 'Coordination',
    route: 'DepartmentCoordination',
    icon: 'git-network',
    outline: 'git-network-outline',
  },
  {
    label: 'KPIs',
    route: 'DepartmentTeamKPIs',
    icon: 'bar-chart',
    outline: 'bar-chart-outline',
  },
];

function safeNavigate(navigation, route, params) {
  if (!route) return;

  try {
    navigation?.navigate?.(route, params);
  } catch (error) {
    console.log('Navigation route missing:', route);
  }
}

export default function DepartmentManagerBottomNavigation({
  navigation,
  activeTab = 'Dashboard',
}) {
  return (
    <View style={styles.bottomNav}>
      {bottomTabs.map(tab => {
        const active = activeTab === tab.label;

        return (
          <TouchableOpacity
            key={tab.label}
            activeOpacity={0.85}
            style={styles.bottomTab}
            onPress={() => {
              if (!active) {
                safeNavigate(navigation, tab.route);
              }
            }}
          >
            <Ionicons
              name={active ? tab.icon : tab.outline}
              size={23}
              color={active ? COLORS.navy : COLORS.muted}
            />

            <Text
              style={[styles.bottomLabel, active && styles.bottomLabelActive]}
              numberOfLines={1}
            >
              {tab.label}
            </Text>

            {active ? <View style={styles.bottomActiveLine} /> : null}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bottomNav: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: Platform.OS === 'ios' ? 86 : 74,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.line,
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: Platform.OS === 'ios' ? 17 : 7,
    paddingTop: 8,
    shadowColor: '#0B1F3D',
    shadowOpacity: 0.12,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: -5 },
    elevation: 12,
  },

  bottomTab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    minWidth: 0,
  },

  bottomLabel: {
    marginTop: 3,
    color: COLORS.muted,
    fontSize: 10.2,
    fontWeight: '800',
  },

  bottomLabelActive: {
    color: COLORS.navy,
    fontWeight: '900',
  },

  bottomActiveLine: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? -8 : -2,
    width: 45,
    height: 4,
    borderRadius: 8,
    backgroundColor: COLORS.navy,
  },
});