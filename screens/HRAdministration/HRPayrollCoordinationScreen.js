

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
  orange: '#F57C00',
  orangeSoft: '#FFF0DF',
  blue: '#0C65A8',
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

export default function HRPayrollCoordinationScreen({ navigation }) {
  const { width, height } = useWindowDimensions();
  const isSmallMobile = width <= 390;

  const [verified, setVerified] = useState(false);
  const [sentToAccounts, setSentToAccounts] = useState(false);

  const verifyInputs = () => {
    setVerified(true);
  };

  const sendToAccounts = () => {
    setSentToAccounts(true);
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

          <Text style={styles.title}>Payroll Coordination</Text>
          <Text style={styles.subtitle}>Coordinate payroll inputs with Accounts</Text>

          <Text style={styles.monthTitle}>June 2024 Payroll</Text>

          <View style={styles.statusCard}>
            <Text style={styles.statusLabel}>Payroll Status</Text>

            <View style={styles.statusRight}>
              <View
                style={[
                  styles.statusPill,
                  sentToAccounts ? styles.greenPill : styles.orangePill,
                ]}
              >
                <Text
                  style={[
                    styles.statusText,
                    sentToAccounts ? styles.greenText : styles.orangeText,
                  ]}
                >
                  {sentToAccounts ? 'Sent' : 'Inputs Pending'}
                </Text>
              </View>

              <Text style={styles.statusSub}>
                {sentToAccounts ? 'Sent to Accounts' : 'Not sent to Accounts'}
              </Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Summary</Text>

          <View style={styles.summaryCard}>
            <SummaryRow label="Total Employees" value="128" />
            <SummaryRow label="New Joinees" value="04" />
            <SummaryRow label="Exited Employees" value="02" />
            <SummaryRow label="Leave Without Pay Days" value="07" />
            <SummaryRow label="Attendance Verified" value={verified ? '100%' : '85%'} />
          </View>

          <View style={styles.actionRow}>
            <TouchableOpacity
              activeOpacity={0.9}
              style={styles.verifyBtn}
              onPress={verifyInputs}
            >
              <Text style={styles.verifyText}>
                {verified ? 'Inputs Verified' : 'Verify Inputs'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.9}
              style={styles.sendBtn}
              onPress={sendToAccounts}
            >
              <Text style={styles.sendText}>
                {sentToAccounts ? 'Sent' : 'Send to Accounts'}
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

function SummaryRow({ label, value }) {
  return (
    <View style={styles.summaryRow}>
      <Text style={styles.summaryLabel}>{label}</Text>
      <Text style={styles.summaryValue}>{value}</Text>
    </View>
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
    minWidth: 218,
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

  title: {
    marginTop: 4,
    color: COLORS.navy,
    fontSize: 17,
    fontWeight: '900',
  },

  subtitle: {
    marginTop: 5,
    color: COLORS.text,
    fontSize: 11.5,
    lineHeight: 17,
    fontWeight: '700',
  },

  monthTitle: {
    marginTop: 19,
    marginBottom: 12,
    color: COLORS.navy,
    fontSize: 15,
    fontWeight: '900',
  },

  statusCard: {
    minHeight: 72,
    backgroundColor: COLORS.white,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 14,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...CARD_SHADOW,
  },

  statusLabel: {
    color: COLORS.navy,
    fontSize: 11,
    fontWeight: '900',
  },

  statusRight: {
    alignItems: 'flex-start',
    minWidth: 145,
  },

  statusPill: {
    minHeight: 25,
    borderRadius: 8,
    paddingHorizontal: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },

  orangePill: {
    backgroundColor: COLORS.orangeSoft,
  },

  greenPill: {
    backgroundColor: COLORS.greenSoft,
  },

  statusText: {
    fontSize: 10.5,
    fontWeight: '900',
  },

  orangeText: {
    color: COLORS.orange,
  },

  greenText: {
    color: COLORS.green,
  },

  statusSub: {
    marginTop: 7,
    color: COLORS.text,
    fontSize: 10.6,
    fontWeight: '800',
  },

  sectionTitle: {
    marginTop: 18,
    marginBottom: 10,
    color: COLORS.navy,
    fontSize: 14.5,
    fontWeight: '900',
  },

  summaryCard: {
    backgroundColor: COLORS.white,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 14,
    paddingVertical: 10,
    ...CARD_SHADOW,
  },

  summaryRow: {
    minHeight: 31,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  summaryLabel: {
    color: COLORS.navy,
    fontSize: 11.3,
    fontWeight: '800',
  },

  summaryValue: {
    color: COLORS.navy,
    fontSize: 12,
    fontWeight: '900',
  },

  actionRow: {
    marginTop: 17,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  verifyBtn: {
    width: '48%',
    height: 43,
    borderRadius: 8,
    backgroundColor: COLORS.teal,
    alignItems: 'center',
    justifyContent: 'center',
    ...CARD_SHADOW,
  },

  verifyText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '900',
  },

  sendBtn: {
    width: '48%',
    height: 43,
    borderRadius: 8,
    backgroundColor: COLORS.white,
    borderWidth: 2,
    borderColor: '#A7DCDA',
    alignItems: 'center',
    justifyContent: 'center',
  },

  sendText: {
    color: COLORS.teal,
    fontSize: 12,
    fontWeight: '900',
  },
});