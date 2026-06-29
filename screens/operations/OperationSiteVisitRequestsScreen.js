import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  Modal,
  Platform,
  useWindowDimensions,
  Linking,
  BackHandler,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import OperationsBottomNavigation from '../../navigation/OperationsBottomNavigation';
import { useApp } from '../../context/AppContext';

const LOGO = require('../../assets/images/homelogo.png');

const COLORS = {
  navy: '#082B5F',
  navyDark: '#061B3E',
  text: '#24314D',
  muted: '#667085',
  teal: '#008B8B',
  tealSoft: '#E7F8F7',
  white: '#FFFFFF',
  bg: '#FBFEFF',
  line: '#E2E8F0',
  green: '#2F8A19',
  greenSoft: '#EAF8E4',
  orange: '#F57C00',
  orangeSoft: '#FFF0DF',
  blue: '#0C65A8',
  blueSoft: '#E9F4FF',
  red: '#D92D20',
  redSoft: '#FFE7E5',
  grey: '#667085',
  greySoft: '#F2F4F7',
};

const CARD_SHADOW = {
  shadowColor: '#0B1F3D',
  shadowOpacity: 0.06,
  shadowRadius: 10,
  shadowOffset: { width: 0, height: 5 },
  elevation: 3,
};

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop';

function clean(value, fallback = '') {
  if (value === undefined || value === null) return fallback;
  return String(value).trim() || fallback;
}

function getImageSource(image) {
  if (!image) return { uri: FALLBACK_IMAGE };
  if (typeof image === 'string') return { uri: image };
  return image;
}

function normalizeStatus(status) {
  const value = String(status || 'REQUESTED').toUpperCase();

  if (value === 'ASSIGNED') return 'CONFIRMED';
  if (value === 'SCHEDULED') return 'CONFIRMED';
  if (value === 'CANCELLED') return 'DECLINED';
  if (value === 'CANCELED') return 'DECLINED';

  return value;
}

function getStatusConfig(status) {
  const value = normalizeStatus(status);

  if (value === 'CONFIRMED') {
    return {
      label: 'Confirmed',
      bg: COLORS.greenSoft,
      color: COLORS.green,
      icon: 'checkmark-circle-outline',
    };
  }

  if (value === 'COMPLETED') {
    return {
      label: 'Completed',
      bg: COLORS.blueSoft,
      color: COLORS.blue,
      icon: 'shield-checkmark-outline',
    };
  }

  if (value === 'DECLINED' || value === 'REJECTED') {
    return {
      label: 'Declined',
      bg: COLORS.redSoft,
      color: COLORS.red,
      icon: 'close-circle-outline',
    };
  }

  return {
    label: 'Requested',
    bg: COLORS.orangeSoft,
    color: COLORS.orange,
    icon: 'time-outline',
  };
}

function formatDate(value) {
  if (!value) return 'Date not selected';

  if (String(value).includes(',')) return value;

  const parsed = new Date(value);

  if (Number.isNaN(parsed.getTime())) return String(value);

  return parsed.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function isToday(value) {
  if (!value) return false;

  const parsed = new Date(value);

  if (Number.isNaN(parsed.getTime())) {
    const today = new Date().toLocaleDateString('en-IN', {
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

    return String(value).includes(today.slice(5, 11));
  }

  const now = new Date();

  return (
    parsed.getFullYear() === now.getFullYear() &&
    parsed.getMonth() === now.getMonth() &&
    parsed.getDate() === now.getDate()
  );
}

function getUnitLabel(unit = {}, visit = {}) {
  const text = `${unit.unitType || unit.type || visit.unitType || ''}`.toLowerCase();

  if (text.includes('flat')) return 'Flat';
  if (text.includes('villa')) return 'Villa';
  return 'Plot';
}

function getEmployeeName(employee) {
  return employee?.name || employee?.employeeName || employee?.fullName || 'Employee';
}

function getEmployeePhone(employee) {
  return employee?.phone || employee?.mobile || employee?.contact || '';
}

function getEmployees(app) {
  return (app.employees || []).filter(employee => {
    const activeValue = String(
      employee.status !== undefined
        ? employee.status
        : employee.active !== undefined
          ? employee.active
          : 'Active'
    ).toLowerCase();

    return !activeValue.includes('inactive') && !activeValue.includes('false');
  });
}

function findAssignedEmployee(app, visit) {
  const employees = getEmployees(app);

  return (
    app.getEmployeeById?.(visit.assignedEmployeeId || visit.employeeId) ||
    employees.find(employee => employee.id === visit.assignedEmployeeId) ||
    employees.find(employee => employee.id === visit.employeeId) ||
    employees.find(employee => getEmployeeName(employee) === visit.assignedTo) ||
    null
  );
}

function buildVisitItem(app, visit = {}) {
  const venture = app.getVentureById?.(visit.ventureId) || visit.venture || {};
  const unit = app.getUnitById?.(visit.unitId) || visit.unit || visit.unitDetails || {};
  const employee = findAssignedEmployee(app, visit);
  const status = normalizeStatus(visit.status || visit.visitStatus);

  const customer = visit.customer || {};

  return {
    id: visit.id,
    raw: visit,
    venture,
    unit,
    employee,
    customer:
      visit.customerName ||
      customer.name ||
      visit.customer ||
      'Customer',
    phone:
      visit.customerPhone ||
      customer.mobile ||
      customer.phone ||
      visit.phone ||
      '',
    email:
      visit.customerEmail ||
      customer.email ||
      visit.email ||
      '',
    address:
      visit.customerAddress ||
      customer.address ||
      visit.address ||
      '',
    ventureName:
      venture.title ||
      venture.name ||
      visit.ventureName ||
      visit.project ||
      'Selected Venture',
    location:
      venture.location ||
      visit.meetingPoint ||
      visit.location ||
      'Location not added',
    unitNumber:
      unit.unitNumber ||
      unit.no ||
      visit.unitNumber ||
      visit.unitNo ||
      '-',
    unitLabel: getUnitLabel(unit, visit),
    unitArea: unit.area || visit.area || '-',
    unitFacing: unit.facing || visit.facing || '-',
    date: visit.date || visit.visitDate || formatDate(visit.rawDate || visit.createdAt),
    rawDate: visit.rawDate || visit.createdAt || visit.date,
    time: visit.time || visit.visitTime || 'Time not selected',
    notes: visit.notes || visit.description || '',
    status,
    assignedEmployeeId: visit.assignedEmployeeId || visit.employeeId || '',
    assignedTo:
      visit.assignedTo ||
      getEmployeeName(employee) ||
      'Not assigned',
    assignedPhone:
      visit.assignedPhone ||
      getEmployeePhone(employee) ||
      '',
    image:
      unit.images?.[0] ||
      venture.images?.[0] ||
      venture.image ||
      venture.layoutImage ||
      FALLBACK_IMAGE,
  };
}

function callPhone(phone) {
  const cleaned = String(phone || '').replace(/\s/g, '');

  if (!cleaned) return;

  Linking.openURL(`tel:${cleaned}`).catch(() => {});
}

function getAllRouteNames(navigation) {
  const names = [];

  try {
    const currentState = navigation?.getState?.();
    if (Array.isArray(currentState?.routeNames)) {
      names.push(...currentState.routeNames);
    }

    const parent = navigation?.getParent?.();
    const parentState = parent?.getState?.();
    if (Array.isArray(parentState?.routeNames)) {
      names.push(...parentState.routeNames);
    }

    const grandParent = parent?.getParent?.();
    const grandParentState = grandParent?.getState?.();
    if (Array.isArray(grandParentState?.routeNames)) {
      names.push(...grandParentState.routeNames);
    }
  } catch (error) {
    return [];
  }

  return [...new Set(names)];
}

function getNavigationForRoute(navigation, routeName) {
  try {
    const currentState = navigation?.getState?.();
    if (currentState?.routeNames?.includes(routeName)) return navigation;

    const parent = navigation?.getParent?.();
    const parentState = parent?.getState?.();
    if (parentState?.routeNames?.includes(routeName)) return parent;

    const grandParent = parent?.getParent?.();
    const grandParentState = grandParent?.getState?.();
    if (grandParentState?.routeNames?.includes(routeName)) return grandParent;
  } catch (error) {
    return navigation;
  }

  return navigation;
}

function safeNavigate(navigation, routeOptions, params = {}) {
  if (!navigation) return;

  const routeList = Array.isArray(routeOptions) ? routeOptions : [routeOptions];
  const allRoutes = getAllRouteNames(navigation);

  if (!allRoutes.length) {
    navigation?.navigate?.(routeList[0], params);
    return;
  }

  const routeName = routeList.find(item => allRoutes.includes(item));

  if (!routeName) {
    console.log('Route not found:', routeList);
    return;
  }

  const targetNavigation = getNavigationForRoute(navigation, routeName);
  targetNavigation?.navigate?.(routeName, params);
}

export default function OperationSiteVisitRequestsScreen({ navigation }) {
  const app = useApp();
  const { width, height } = useWindowDimensions();

  const [search, setSearch] = useState('');
  const [selectedVisitId, setSelectedVisitId] = useState(null);
  const [assignModal, setAssignModal] = useState(false);
  const [message, setMessage] = useState('');
  const [localVisitOverrides, setLocalVisitOverrides] = useState({});

  const employees = useMemo(() => getEmployees(app), [app]);

  const visits = useMemo(() => {
    return (app.siteVisits || []).map(visit => {
      const override = localVisitOverrides[visit.id] || {};
      return buildVisitItem(app, { ...visit, ...override });
    });
  }, [app, app.siteVisits, app.ventures, app.employees, localVisitOverrides]);

  const selectedVisit = useMemo(() => {
    return visits.find(item => item.id === selectedVisitId) || null;
  }, [selectedVisitId, visits]);

  const filteredVisits = useMemo(() => {
    const q = search.trim().toLowerCase();

    if (!q) return visits;

    return visits.filter(
      item =>
        item.customer.toLowerCase().includes(q) ||
        item.ventureName.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        item.phone.toLowerCase().includes(q)
    );
  }, [visits, search]);

  const requested = filteredVisits.filter(item => item.status === 'REQUESTED');
  const upcoming = filteredVisits.filter(
    item => item.status !== 'REQUESTED' && item.status !== 'DECLINED' && item.status !== 'REJECTED'
  );
  const declined = filteredVisits.filter(
    item => item.status === 'DECLINED' || item.status === 'REJECTED'
  );
  const nextVisit =
    visits.find(item => item.status === 'CONFIRMED' && isToday(item.rawDate)) ||
    visits.find(item => item.status === 'CONFIRMED');

  const showMessage = value => {
    setMessage(value);
    setTimeout(() => setMessage(''), 1800);
  };

  const goBackToPreviousPage = useCallback(() => {
    setMessage('');

    if (assignModal) {
      setAssignModal(false);
      return;
    }

    if (selectedVisitId) {
      setSelectedVisitId(null);
      return;
    }

    if (navigation?.canGoBack?.()) {
      navigation.goBack();
      return;
    }

    safeNavigate(navigation, ['OperationsDashboard', 'OperationHeadDashboard']);
  }, [assignModal, navigation, selectedVisitId]);

  const handleBackPress = useCallback(() => {
    goBackToPreviousPage();
    return true;
  }, [goBackToPreviousPage]);

  useEffect(() => {
    if (Platform.OS === 'web' || !BackHandler?.addEventListener) return undefined;

    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      handleBackPress
    );

    return () => subscription.remove();
  }, [handleBackPress]);

  const updateVisitLocal = (visitId, payload) => {
    setLocalVisitOverrides(prev => ({
      ...prev,
      [visitId]: {
        ...(prev[visitId] || {}),
        ...payload,
      },
    }));
  };

  const updateVisitStatus = (visit, status, extra = {}) => {
    const nextStatus = normalizeStatus(status);

    const payload = {
      status: nextStatus,
      visitStatus: nextStatus,
      ...extra,
    };

    if (app.updateVisitStatus) {
      try {
        app.updateVisitStatus(visit.id, nextStatus, extra);
      } catch (error) {
        app.updateVisitStatus({
          id: visit.id,
          ...payload,
        });
      }
    } else if (app.updateSiteVisit) {
      app.updateSiteVisit(visit.id, payload);
    }

    updateVisitLocal(visit.id, payload);
    setSelectedVisitId(null);
  };

  const confirmVisit = visit => {
    updateVisitStatus(visit, 'CONFIRMED');
    showMessage(`${visit.customer} site visit confirmed.`);
  };

  const declineVisit = visit => {
    updateVisitStatus(visit, 'DECLINED');
    showMessage(`${visit.customer} site visit declined.`);
  };

  const completeVisit = visit => {
    updateVisitStatus(visit, 'COMPLETED');
    showMessage(`${visit.customer} site visit marked completed.`);
  };

  const openAssignModal = visit => {
    setSelectedVisitId(visit.id);
    setAssignModal(true);
  };

  const assignEmployee = employee => {
    if (!selectedVisit) return;

    if (app.assignVisitToEmployee) {
      try {
        app.assignVisitToEmployee(selectedVisit.id, employee.id);
      } catch (error) {
        app.assignVisitToEmployee({
          visitId: selectedVisit.id,
          employeeId: employee.id,
        });
      }
    }

    updateVisitStatus(selectedVisit, 'CONFIRMED', {
      assignedEmployeeId: employee.id,
      employeeId: employee.id,
      assignedTo: getEmployeeName(employee),
      assignedPhone: getEmployeePhone(employee),
    });

    setAssignModal(false);
    showMessage(`${getEmployeeName(employee)} assigned to ${selectedVisit.customer}.`);
  };

  const openVisitDetails = visit => {
    setSelectedVisitId(visit.id);
  };

  const renderHeader = () => (
    <>
      <View style={styles.header}>
        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.logoSide}
          onPress={handleBackPress}
        >
          <Ionicons name="arrow-back" size={22} color={COLORS.navy} />
          <Image source={LOGO} style={styles.logoImage} resizeMode="contain" />
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.avatarWrap}
          onPress={() =>
            safeNavigate(navigation, ['OperationsProfile', 'OperationHeadProfile'])
          }
        >
          <Ionicons name="person" size={22} color={COLORS.teal} />
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>Operations Site Visits</Text>
      <Text style={styles.subtitle}>
        Manage customer site visit requests, assign employees and track visit status.
      </Text>
    </>
  );

  return (
    <SafeAreaView
      style={[
        styles.safe,
        Platform.OS === 'web' ? { width, height, overflow: 'hidden' } : null,
      ]}
    >
      <View style={styles.page}>
        <View style={styles.bgBlobOne} />
        <View style={styles.bgBlobTwo} />

        <ScrollView
          style={styles.scroll}
          showsVerticalScrollIndicator={false}
          bounces={false}
          contentContainerStyle={styles.scrollContent}
        >
          {renderHeader()}

          {message ? (
            <View style={styles.messageBox}>
              <Ionicons name="checkmark-circle-outline" size={18} color={COLORS.green} />
              <Text style={styles.messageText}>{message}</Text>
            </View>
          ) : null}

          <View style={styles.searchBox}>
            <Ionicons name="search-outline" size={22} color={COLORS.text} />

            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search visits"
              placeholderTextColor={COLORS.muted}
              style={styles.searchInput}
            />

            {search ? (
              <TouchableOpacity activeOpacity={0.85} onPress={() => setSearch('')}>
                <Ionicons name="close-circle" size={20} color={COLORS.muted} />
              </TouchableOpacity>
            ) : null}
          </View>

          <View style={styles.statsRow}>
            <StatCard
              icon="calendar-outline"
              label="Requested"
              value={visits.filter(v => v.status === 'REQUESTED').length}
              color={COLORS.blue}
              bg={COLORS.blueSoft}
            />

            <StatCard
              icon="checkbox-outline"
              label="Confirmed"
              value={visits.filter(v => v.status === 'CONFIRMED').length}
              color={COLORS.green}
              bg={COLORS.greenSoft}
            />

            <StatCard
              icon="time-outline"
              label="Today"
              value={visits.filter(v => isToday(v.rawDate)).length}
              color={COLORS.orange}
              bg={COLORS.orangeSoft}
            />
          </View>

          <Text style={styles.sectionTitle}>Visit Requests</Text>

          {requested.length ? (
            requested.map(item => (
              <VisitRequestCard
                key={item.id}
                item={item}
                onOpen={() => openVisitDetails(item)}
                onConfirm={() => confirmVisit(item)}
                onDecline={() => declineVisit(item)}
                onAssign={() => openAssignModal(item)}
              />
            ))
          ) : (
            <EmptySection
              icon="calendar-clear-outline"
              title="No pending requests"
              text="Customer site visit requests will appear here."
            />
          )}

          <Text style={styles.sectionTitle}>Upcoming Visits</Text>

          {upcoming.length ? (
            upcoming.map(item => (
              <UpcomingVisitCard
                key={item.id}
                item={item}
                onOpen={() => openVisitDetails(item)}
                onAssign={() => openAssignModal(item)}
                onComplete={() => completeVisit(item)}
              />
            ))
          ) : (
            <EmptySection
              icon="trail-sign-outline"
              title="No upcoming visits"
              text="Confirmed and assigned visits will appear here."
            />
          )}

          {declined.length ? (
            <>
              <Text style={styles.sectionTitle}>Declined Visits</Text>

              {declined.map(item => (
                <UpcomingVisitCard
                  key={item.id}
                  item={item}
                  onOpen={() => openVisitDetails(item)}
                />
              ))}
            </>
          ) : null}

          {nextVisit ? (
            <View style={styles.nextVisitCard}>
              <Text style={styles.nextTitle}>Today’s Next Visit</Text>

              <View style={styles.nextRow}>
                <View style={styles.bigUserIcon}>
                  <Ionicons name="person-outline" size={28} color={COLORS.teal} />
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={styles.visitName}>{nextVisit.customer}</Text>
                  <Text style={styles.visitMeta}>{nextVisit.ventureName}</Text>
                  <Text style={styles.visitMeta}>{nextVisit.location}</Text>
                </View>

                <View style={styles.nextTimeBox}>
                  <Text style={styles.timeLabel}>Time</Text>
                  <Text style={styles.timeValue}>{nextVisit.time}</Text>
                </View>
              </View>

              <TouchableOpacity
                style={styles.nextOpenBtn}
                onPress={() => openVisitDetails(nextVisit)}
              >
                <Text style={styles.openDetailsText}>Open Details</Text>
              </TouchableOpacity>
            </View>
          ) : null}

          <View style={{ height: 105 }} />
        </ScrollView>

        <OperationsBottomNavigation
          navigation={navigation}
          active="Visits"
          activeTab="Visits"
        />

        <VisitDetailsModal
          visit={selectedVisit}
          onClose={() => setSelectedVisitId(null)}
          onCallCustomer={() => selectedVisit && callPhone(selectedVisit.phone)}
          onCallEmployee={() => selectedVisit && callPhone(selectedVisit.assignedPhone)}
          onConfirm={() => selectedVisit && confirmVisit(selectedVisit)}
          onDecline={() => selectedVisit && declineVisit(selectedVisit)}
          onAssign={() => selectedVisit && openAssignModal(selectedVisit)}
          onComplete={() => selectedVisit && completeVisit(selectedVisit)}
        />

        <AssignEmployeeModal
          visible={assignModal}
          employees={employees}
          onClose={() => setAssignModal(false)}
          onAssign={assignEmployee}
        />
      </View>
    </SafeAreaView>
  );
}

function StatCard({ icon, label, value, color, bg }) {
  return (
    <View style={styles.statCard}>
      <View style={[styles.statIcon, { backgroundColor: bg }]}>
        <Ionicons name={icon} size={24} color={color} />
      </View>

      <Text style={styles.statLabel}>{label}</Text>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
    </View>
  );
}

function StatusPill({ status }) {
  const config = getStatusConfig(status);

  return (
    <View style={[styles.statusPill, { backgroundColor: config.bg }]}>
      <Ionicons name={config.icon} size={13} color={config.color} />
      <Text style={[styles.statusText, { color: config.color }]}>
        {config.label}
      </Text>
    </View>
  );
}

function VisitRequestCard({ item, onConfirm, onDecline, onOpen, onAssign }) {
  return (
    <TouchableOpacity activeOpacity={0.9} style={styles.visitCard} onPress={onOpen}>
      <Image source={getImageSource(item.image)} style={styles.visitImage} />

      <View style={styles.visitLeft}>
        <Text style={styles.visitName} numberOfLines={1}>
          {item.customer}
        </Text>

        <View style={styles.inline}>
          <Ionicons name="business-outline" size={15} color={COLORS.navy} />
          <Text style={styles.visitMeta} numberOfLines={1}>
            {item.ventureName}
          </Text>
        </View>

        <View style={styles.inline}>
          <Ionicons name="grid-outline" size={15} color={COLORS.navy} />
          <Text style={styles.visitMeta} numberOfLines={1}>
            {item.unitLabel} {item.unitNumber}
          </Text>
        </View>

        <View style={styles.inline}>
          <Ionicons name="location-outline" size={15} color={COLORS.navy} />
          <Text style={styles.visitMeta} numberOfLines={1}>
            {item.location}
          </Text>
        </View>

        <StatusPill status={item.status} />
      </View>

      <View style={styles.dateBox}>
        <View style={styles.inline}>
          <Ionicons name="calendar-outline" size={15} color={COLORS.teal} />
          <Text style={styles.dateText} numberOfLines={2}>
            {item.date}
          </Text>
        </View>

        <View style={styles.inline}>
          <Ionicons name="time-outline" size={15} color={COLORS.teal} />
          <Text style={styles.dateText}>{item.time}</Text>
        </View>
      </View>

      <View style={styles.actionColumn}>
        <TouchableOpacity style={styles.confirmBtn} onPress={onAssign}>
          <Text style={styles.confirmText}>Assign</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.smallConfirmBtn} onPress={onConfirm}>
          <Text style={styles.smallConfirmText}>Confirm</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.declineBtn} onPress={onDecline}>
          <Text style={styles.declineText}>Decline</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

function UpcomingVisitCard({ item, onOpen, onAssign, onComplete }) {
  const isConfirmed = item.status === 'CONFIRMED';
  const isCompleted = item.status === 'COMPLETED';
  const isDeclined = item.status === 'DECLINED' || item.status === 'REJECTED';

  return (
    <TouchableOpacity activeOpacity={0.9} style={styles.upcomingCard} onPress={onOpen}>
      <Image source={getImageSource(item.image)} style={styles.visitImage} />

      <View style={styles.visitLeft}>
        <Text style={styles.visitName} numberOfLines={1}>
          {item.customer}
        </Text>

        <View style={styles.inline}>
          <Ionicons name="business-outline" size={15} color={COLORS.navy} />
          <Text style={styles.visitMeta} numberOfLines={1}>
            {item.ventureName}
          </Text>
        </View>

        <View style={styles.inline}>
          <Ionicons name="person-circle-outline" size={15} color={COLORS.navy} />
          <Text style={styles.visitMeta} numberOfLines={1}>
            Assigned: {item.assignedTo}
          </Text>
        </View>

        <View style={styles.inline}>
          <Ionicons name="location-outline" size={15} color={COLORS.navy} />
          <Text style={styles.visitMeta} numberOfLines={1}>
            {item.location}
          </Text>
        </View>

        <StatusPill status={item.status} />
      </View>

      <View style={styles.dateBox}>
        <View style={styles.inline}>
          <Ionicons name="calendar-outline" size={15} color={COLORS.teal} />
          <Text style={styles.dateText} numberOfLines={2}>
            {item.date}
          </Text>
        </View>

        <View style={styles.inline}>
          <Ionicons name="time-outline" size={15} color={COLORS.teal} />
          <Text style={styles.dateText}>{item.time}</Text>
        </View>
      </View>

      <View style={styles.openColumn}>
        {!isDeclined && !isCompleted ? (
          <>
            <TouchableOpacity style={styles.openDetailsBtn} onPress={onAssign}>
              <Text style={styles.openDetailsText}>Assign</Text>
            </TouchableOpacity>

            {isConfirmed ? (
              <TouchableOpacity style={styles.completeBtn} onPress={onComplete}>
                <Text style={styles.completeText}>Complete</Text>
              </TouchableOpacity>
            ) : null}
          </>
        ) : null}

        <TouchableOpacity style={styles.openDetailsBtn} onPress={onOpen}>
          <Text style={styles.openDetailsText}>Details</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

function VisitDetailsModal({
  visit,
  onClose,
  onCallCustomer,
  onCallEmployee,
  onConfirm,
  onDecline,
  onAssign,
  onComplete,
}) {
  if (!visit) return null;

  const isRequested = visit.status === 'REQUESTED';
  const isConfirmed = visit.status === 'CONFIRMED';
  const isCompleted = visit.status === 'COMPLETED';
  const isDeclined = visit.status === 'DECLINED' || visit.status === 'REJECTED';

  return (
    <Modal visible={!!visit} transparent animationType="fade" onRequestClose={onClose}>
      <TouchableOpacity activeOpacity={1} style={styles.overlay} onPress={onClose}>
        <TouchableOpacity activeOpacity={1} style={styles.sheet}>
          <View style={styles.sheetHandle} />

          <Text style={styles.sheetTitle}>{visit.customer}</Text>
          <Text style={styles.sheetSub}>{visit.id}</Text>

          <InfoLine label="Venture" value={visit.ventureName} />
          <InfoLine label="Location" value={visit.location} />
          <InfoLine label="Unit" value={`${visit.unitLabel} ${visit.unitNumber}`} />
          <InfoLine label="Area" value={visit.unitArea} />
          <InfoLine label="Facing" value={visit.unitFacing} />
          <InfoLine label="Date & Time" value={`${visit.date} • ${visit.time}`} />
          <InfoLine label="Customer Phone" value={visit.phone || 'Not added'} />
          <InfoLine label="Email" value={visit.email || 'Not added'} />
          <InfoLine label="Assigned To" value={visit.assignedTo} />
          <InfoLine label="Employee Phone" value={visit.assignedPhone || 'Not assigned'} />
          <InfoLine label="Status" value={getStatusConfig(visit.status).label} />

          {visit.notes ? (
            <View style={styles.notesBox}>
              <Ionicons name="document-text-outline" size={17} color={COLORS.teal} />
              <Text style={styles.notesText}>{visit.notes}</Text>
            </View>
          ) : null}

          <View style={styles.sheetActions}>
            {isRequested ? (
              <>
                <TouchableOpacity style={styles.primaryBtn} onPress={onAssign}>
                  <Text style={styles.primaryText}>Assign Employee</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.secondaryBtn} onPress={onConfirm}>
                  <Text style={styles.secondaryText}>Confirm</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.rejectBtn} onPress={onDecline}>
                  <Text style={styles.rejectText}>Decline</Text>
                </TouchableOpacity>
              </>
            ) : null}

            {isConfirmed ? (
              <>
                <TouchableOpacity style={styles.primaryBtn} onPress={onComplete}>
                  <Text style={styles.primaryText}>Mark Completed</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.secondaryBtn} onPress={onAssign}>
                  <Text style={styles.secondaryText}>Change Employee</Text>
                </TouchableOpacity>
              </>
            ) : null}

            {isCompleted ? (
              <View style={styles.finalBox}>
                <Ionicons name="checkmark-circle-outline" size={18} color={COLORS.green} />
                <Text style={styles.finalText}>Visit completed</Text>
              </View>
            ) : null}

            {isDeclined ? (
              <View style={[styles.finalBox, { backgroundColor: COLORS.redSoft }]}>
                <Ionicons name="close-circle-outline" size={18} color={COLORS.red} />
                <Text style={[styles.finalText, { color: COLORS.red }]}>Visit declined</Text>
              </View>
            ) : null}

            <View style={styles.callRow}>
              <TouchableOpacity style={styles.callBtn} onPress={onCallCustomer}>
                <Ionicons name="call-outline" size={17} color={COLORS.teal} />
                <Text style={styles.callText}>Call Customer</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.callBtn} onPress={onCallEmployee}>
                <Ionicons name="person-circle-outline" size={17} color={COLORS.teal} />
                <Text style={styles.callText}>Call Employee</Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
}

function AssignEmployeeModal({ visible, employees, onClose, onAssign }) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <TouchableOpacity activeOpacity={1} style={styles.overlay} onPress={onClose}>
        <TouchableOpacity activeOpacity={1} style={styles.assignSheet}>
          <View style={styles.sheetHandle} />

          <Text style={styles.sheetTitle}>Assign Employee</Text>
          <Text style={styles.sheetSub}>
            Select an employee to handle this customer site visit.
          </Text>

          {employees.length ? (
            employees.map(employee => (
              <TouchableOpacity
                key={employee.id}
                activeOpacity={0.85}
                style={styles.employeeRow}
                onPress={() => onAssign(employee)}
              >
                <View style={styles.employeeIcon}>
                  <Ionicons name="person-outline" size={21} color={COLORS.teal} />
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={styles.employeeName}>{getEmployeeName(employee)}</Text>
                  <Text style={styles.employeeMeta}>
                    {getEmployeePhone(employee) || 'No phone'} • {employee.role || employee.designation || 'Employee'}
                  </Text>
                </View>

                <Ionicons name="chevron-forward" size={19} color={COLORS.muted} />
              </TouchableOpacity>
            ))
          ) : (
            <View style={styles.noEmployeeBox}>
              <Ionicons name="people-outline" size={34} color={COLORS.muted} />
              <Text style={styles.noEmployeeTitle}>No employees found</Text>
              <Text style={styles.noEmployeeText}>
                Create employees first from Manage Employees screen.
              </Text>
            </View>
          )}
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
}

function InfoLine({ label, value }) {
  return (
    <View style={styles.infoLine}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue} numberOfLines={2}>
        {value || '-'}
      </Text>
    </View>
  );
}

function EmptySection({ icon, title, text }) {
  return (
    <View style={styles.emptyBox}>
      <View style={styles.emptyIcon}>
        <Ionicons name={icon} size={30} color={COLORS.teal} />
      </View>

      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.emptyText}>{text}</Text>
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
    paddingHorizontal: 13,
    paddingTop: Platform.OS === 'android' ? 14 : 8,
  },

  bgBlobOne: {
    position: 'absolute',
    top: -25,
    right: -45,
    width: 195,
    height: 155,
    borderBottomLeftRadius: 125,
    backgroundColor: '#DDF5F6',
    opacity: 0.65,
  },

  bgBlobTwo: {
    position: 'absolute',
    top: 70,
    right: 45,
    width: 100,
    height: 82,
    borderRadius: 60,
    backgroundColor: '#EEF9F0',
    opacity: 0.5,
  },

  header: {
    marginTop: 6,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  logoSide: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },

  logoImage: {
    width: 184,
    height: 48,
    marginLeft: 4,
  },

  avatarWrap: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.line,
    alignItems: 'center',
    justifyContent: 'center',
    ...CARD_SHADOW,
  },

  title: {
    color: COLORS.navy,
    fontSize: 27,
    lineHeight: 34,
    fontWeight: '900',
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
  },

  subtitle: {
    marginTop: 5,
    color: COLORS.text,
    fontSize: 13.5,
    lineHeight: 19,
    fontWeight: '500',
  },

  messageBox: {
    marginTop: 14,
    borderRadius: 13,
    backgroundColor: COLORS.greenSoft,
    borderWidth: 1,
    borderColor: '#BFE8C7',
    paddingHorizontal: 11,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },

  messageText: {
    flex: 1,
    marginLeft: 7,
    color: COLORS.green,
    fontSize: 12.2,
    fontWeight: '900',
  },

  searchBox: {
    marginTop: 22,
    height: 55,
    borderRadius: 16,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    ...CARD_SHADOW,
  },

  searchInput: {
    flex: 1,
    marginLeft: 9,
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '600',
  },

  statsRow: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  statCard: {
    width: '30.8%',
    height: 118,
    borderRadius: 15,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    alignItems: 'center',
    justifyContent: 'center',
    ...CARD_SHADOW,
  },

  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },

  statLabel: {
    color: COLORS.navyDark,
    fontSize: 12.5,
    fontWeight: '900',
    textAlign: 'center',
  },

  statValue: {
    marginTop: 6,
    fontSize: 25,
    fontWeight: '900',
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
  },

  sectionTitle: {
    marginTop: 24,
    marginBottom: 11,
    color: COLORS.navy,
    fontSize: 21,
    fontWeight: '900',
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
  },

  visitCard: {
    minHeight: 146,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: COLORS.white,
    marginBottom: 13,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    ...CARD_SHADOW,
  },

  upcomingCard: {
    minHeight: 132,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: COLORS.white,
    marginBottom: 13,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    ...CARD_SHADOW,
  },

  visitImage: {
    width: 62,
    height: 62,
    borderRadius: 18,
    backgroundColor: COLORS.line,
    marginRight: 12,
  },

  bigUserIcon: {
    width: 62,
    height: 62,
    borderRadius: 22,
    backgroundColor: COLORS.tealSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  visitLeft: {
    flex: 1,
  },

  visitName: {
    color: COLORS.navy,
    fontSize: 16,
    fontWeight: '900',
  },

  inline: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 7,
  },

  visitMeta: {
    marginLeft: 6,
    color: COLORS.text,
    fontSize: 12.5,
    fontWeight: '600',
    flex: 1,
  },

  dateBox: {
    width: 102,
    marginLeft: 6,
  },

  dateText: {
    marginLeft: 5,
    color: COLORS.text,
    fontSize: 11.3,
    fontWeight: '700',
    flex: 1,
  },

  actionColumn: {
    width: 92,
    marginLeft: 5,
  },

  confirmBtn: {
    height: 38,
    borderRadius: 11,
    backgroundColor: COLORS.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },

  confirmText: {
    color: COLORS.white,
    fontSize: 12.5,
    fontWeight: '900',
  },

  smallConfirmBtn: {
    marginTop: 8,
    height: 35,
    borderRadius: 10,
    backgroundColor: COLORS.greenSoft,
    borderWidth: 1,
    borderColor: '#BFE8C7',
    alignItems: 'center',
    justifyContent: 'center',
  },

  smallConfirmText: {
    color: COLORS.green,
    fontSize: 12,
    fontWeight: '900',
  },

  declineBtn: {
    marginTop: 8,
    height: 35,
    borderRadius: 10,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.red,
    alignItems: 'center',
    justifyContent: 'center',
  },

  declineText: {
    color: COLORS.red,
    fontSize: 12,
    fontWeight: '900',
  },

  openColumn: {
    width: 92,
    alignItems: 'center',
    marginLeft: 5,
  },

  statusPill: {
    alignSelf: 'flex-start',
    minHeight: 28,
    borderRadius: 14,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginTop: 8,
  },

  statusText: {
    marginLeft: 4,
    fontSize: 10.5,
    fontWeight: '900',
  },

  openDetailsBtn: {
    marginTop: 8,
    minHeight: 38,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: COLORS.teal,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },

  openDetailsText: {
    color: COLORS.teal,
    fontSize: 12,
    fontWeight: '900',
    textAlign: 'center',
  },

  completeBtn: {
    marginTop: 8,
    minHeight: 38,
    borderRadius: 11,
    backgroundColor: COLORS.green,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },

  completeText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '900',
    textAlign: 'center',
  },

  nextVisitCard: {
    marginTop: 22,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.teal,
    backgroundColor: COLORS.white,
    padding: 16,
    ...CARD_SHADOW,
  },

  nextTitle: {
    color: COLORS.navy,
    fontSize: 21,
    fontWeight: '900',
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
  },

  nextRow: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },

  nextTimeBox: {
    marginHorizontal: 10,
  },

  timeLabel: {
    color: COLORS.navy,
    fontSize: 13,
    fontWeight: '900',
  },

  timeValue: {
    marginTop: 6,
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '700',
  },

  nextOpenBtn: {
    marginTop: 14,
    height: 45,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },

  emptyBox: {
    minHeight: 140,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    marginBottom: 12,
    ...CARD_SHADOW,
  },

  emptyIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.tealSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },

  emptyTitle: {
    marginTop: 10,
    color: COLORS.navy,
    fontSize: 15.5,
    fontWeight: '900',
  },

  emptyText: {
    marginTop: 5,
    color: COLORS.muted,
    fontSize: 12,
    textAlign: 'center',
    fontWeight: '700',
    lineHeight: 17,
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(6, 27, 62, 0.25)',
    justifyContent: 'flex-end',
  },

  sheet: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    maxHeight: '88%',
  },

  assignSheet: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    maxHeight: '78%',
  },

  sheetHandle: {
    alignSelf: 'center',
    width: 48,
    height: 5,
    borderRadius: 3,
    backgroundColor: COLORS.line,
    marginBottom: 13,
  },

  sheetTitle: {
    color: COLORS.navy,
    fontSize: 23,
    fontWeight: '900',
    textAlign: 'center',
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
  },

  sheetSub: {
    marginTop: 5,
    color: COLORS.muted,
    textAlign: 'center',
    fontWeight: '700',
    lineHeight: 18,
  },

  infoLine: {
    marginTop: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  infoLabel: {
    color: COLORS.muted,
    fontSize: 13,
    fontWeight: '700',
  },

  infoValue: {
    color: COLORS.navy,
    fontSize: 13.5,
    fontWeight: '900',
    maxWidth: '60%',
    textAlign: 'right',
  },

  notesBox: {
    marginTop: 15,
    borderRadius: 12,
    backgroundColor: COLORS.tealSoft,
    paddingHorizontal: 10,
    paddingVertical: 9,
    flexDirection: 'row',
    alignItems: 'center',
  },

  notesText: {
    flex: 1,
    marginLeft: 7,
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 17,
  },

  sheetActions: {
    marginTop: 18,
  },

  primaryBtn: {
    height: 50,
    borderRadius: 13,
    backgroundColor: COLORS.teal,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },

  primaryText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '900',
  },

  secondaryBtn: {
    height: 50,
    borderRadius: 13,
    backgroundColor: COLORS.greenSoft,
    borderWidth: 1,
    borderColor: '#BFE8C7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },

  secondaryText: {
    color: COLORS.green,
    fontSize: 14,
    fontWeight: '900',
  },

  rejectBtn: {
    height: 50,
    borderRadius: 13,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.red,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },

  rejectText: {
    color: COLORS.red,
    fontSize: 14,
    fontWeight: '900',
  },

  finalBox: {
    minHeight: 48,
    borderRadius: 13,
    backgroundColor: COLORS.greenSoft,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginBottom: 10,
  },

  finalText: {
    marginLeft: 7,
    color: COLORS.green,
    fontSize: 13,
    fontWeight: '900',
  },

  callRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  callBtn: {
    width: '48%',
    minHeight: 46,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    paddingHorizontal: 6,
  },

  callText: {
    marginLeft: 5,
    color: COLORS.teal,
    fontSize: 12.5,
    fontWeight: '900',
  },

  employeeRow: {
    minHeight: 64,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    marginTop: 12,
  },

  employeeIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: COLORS.tealSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  employeeName: {
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: '900',
  },

  employeeMeta: {
    marginTop: 3,
    color: COLORS.muted,
    fontSize: 11.5,
    fontWeight: '700',
  },

  noEmployeeBox: {
    minHeight: 150,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
  },

  noEmployeeTitle: {
    marginTop: 10,
    color: COLORS.navy,
    fontSize: 15,
    fontWeight: '900',
  },

  noEmployeeText: {
    marginTop: 5,
    color: COLORS.muted,
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
  },
});