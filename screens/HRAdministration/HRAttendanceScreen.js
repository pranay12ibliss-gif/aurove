
import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Modal,
  TextInput,
  Platform,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as XLSX from 'xlsx';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import HRBottomNavigation from '../../navigation/HRBottomNavigation';

const LOGO = require('../../assets/images/homelogo.png');

const COLORS = {
  bg: '#F7FBFC',
  card: '#FFFFFF',
  navy: '#072B5F',
  text: '#0A2342',
  muted: '#6B7A90',
  line: '#E5EEF3',
  teal: '#008B8B',
  tealDark: '#007D7D',
  tealSoft: '#E9FAFA',
  green: '#20A464',
  greenSoft: '#E9F9EF',
  red: '#EF3E4A',
  redSoft: '#FFF0F2',
  orange: '#F59E0B',
  orangeSoft: '#FFF6E6',
  purple: '#6D5DFB',
};

const EMPLOYEES = [
  {
    id: 'EMP-001',
    name: 'Ravi Kumar',
    role: 'Sales Executive',
    dept: 'Sales',
    checkIn: '09:25 AM',
    checkOut: '06:30 PM',
    status: 'Present',
    avatar: 'RK',
    date: '2026-06-24',
  },
  {
    id: 'EMP-002',
    name: 'Priya Sharma',
    role: 'HR Executive',
    dept: 'HR',
    checkIn: '10:05 AM',
    checkOut: '06:40 PM',
    status: 'Late',
    avatar: 'PS',
    date: '2026-06-24',
  },
  {
    id: 'EMP-003',
    name: 'Amit Verma',
    role: 'CRM Executive',
    dept: 'Telecaller',
    checkIn: '--',
    checkOut: '--',
    status: 'Absent',
    avatar: 'AV',
    date: '2026-06-24',
  },
  {
    id: 'EMP-004',
    name: 'Sunita Reddy',
    role: 'Marketing Executive',
    dept: 'Marketing',
    checkIn: '09:15 AM',
    checkOut: '06:10 PM',
    status: 'Present',
    avatar: 'SR',
    date: '2026-06-25',
  },
  {
    id: 'EMP-005',
    name: 'Vijay Singh',
    role: 'Operations Executive',
    dept: 'Operations',
    checkIn: '09:35 AM',
    checkOut: '06:55 PM',
    status: 'Present',
    avatar: 'VS',
    date: '2026-06-25',
  },
  { id: 'EMP-006', name: 'Kiran Rao', role: 'Telecaller', dept: 'Telecaller', checkIn: '09:10 AM', checkOut: '06:00 PM', status: 'Present', avatar: 'KR', date: '2026-06-25' },
  { id: 'EMP-007', name: 'Deepa Nair', role: 'Sales Executive', dept: 'Sales', checkIn: '09:45 AM', checkOut: '06:30 PM', status: 'Late', avatar: 'DN', date: '2026-06-25' },
  { id: 'EMP-008', name: 'Arjun Mehta', role: 'Marketing Executive', dept: 'Marketing', checkIn: '--', checkOut: '--', status: 'Absent', avatar: 'AM', date: '2026-06-24' },
  { id: 'EMP-009', name: 'Sneha Pillai', role: 'Telecaller', dept: 'Telecaller', checkIn: '09:00 AM', checkOut: '06:15 PM', status: 'Present', avatar: 'SP', date: '2026-06-24' },
  { id: 'EMP-010', name: 'Rahul Das', role: 'Sales Executive', dept: 'Sales', checkIn: '10:00 AM', checkOut: '07:00 PM', status: 'Late', avatar: 'RD', date: '2026-06-24' },
];

const formatDateDisplay = (date) => {
  if (!date) return '';
  const day = String(date.getDate()).padStart(2, '0');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const month = months[date.getMonth()];
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
};

const getDaysInMonth = (month, year) => {
  return new Date(year, month + 1, 0).getDate();
};

const getFirstDayOfMonth = (month, year) => {
  return new Date(year, month, 1).getDay();
};

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

export default function HRAttendanceScreen({ navigation }) {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [pickerMonth, setPickerMonth] = useState(new Date().getMonth());
  const [pickerYear, setPickerYear] = useState(new Date().getFullYear());
  const [department, setDepartment] = useState('All Departments');
  const [status, setStatus] = useState('All Status');
  const [selectedDept, setSelectedDept] = useState('All');
  const [employees, setEmployees] = useState(EMPLOYEES);
  const [showMarkModal, setShowMarkModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(EMPLOYEES[0]);
  const [markStatus, setMarkStatus] = useState('Present');
  const [checkIn, setCheckIn] = useState('09:30 AM');
  const [checkOut, setCheckOut] = useState('06:30 PM');

  const handlePrevMonth = () => {
    if (pickerMonth === 0) {
      setPickerMonth(11);
      setPickerYear(prev => prev - 1);
    } else {
      setPickerMonth(prev => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (pickerMonth === 11) {
      setPickerMonth(0);
      setPickerYear(prev => prev + 1);
    } else {
      setPickerMonth(prev => prev + 1);
    }
  };

  const handleOpenDatePicker = () => {
    setPickerMonth(selectedDate.getMonth());
    setPickerYear(selectedDate.getFullYear());
    setShowDatePicker(true);
  };

  const downloadAttendanceExcel = async () => {
    try {
      const wsData = [
        ['AUROV REALITY - Attendance Report'],
        ['Attendance_Data'],
        ['#', 'Employee Name', 'Role', 'Department', 'In Time', 'Out Time', 'Status', 'Date'],
        ...visibleEmployees.map((emp, index) => [
          index + 1,
          emp.name,
          emp.role,
          emp.dept || '',
          emp.checkIn || '',
          emp.checkOut || '',
          emp.status,
          emp.date || '',
        ]),
      ];
      const ws = XLSX.utils.aoa_to_sheet(wsData);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Attendance_Data');
      const wbout = XLSX.write(wb, { type: 'base64', bookType: 'xlsx' });

      if (Platform.OS === 'web') {
        const byteArray = Uint8Array.from(atob(wbout), c => c.charCodeAt(0));
        const blob = new Blob([byteArray], {
          type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Attendance_Report.xlsx';
        a.click();
        URL.revokeObjectURL(url);
      } else {
        const fileUri = FileSystem.documentDirectory + 'Attendance_Report.xlsx';
        await FileSystem.writeAsStringAsync(fileUri, wbout, {
          encoding: FileSystem.EncodingType.Base64,
        });
        await Sharing.shareAsync(fileUri, {
          mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          dialogTitle: 'Download Attendance Report',
          UTI: 'com.microsoft.excel.xlsx',
        });
      }
    } catch (e) {
      console.error(e);
    }
  };

  const stats = useMemo(() => {
    return [
      { title: 'Present Today', value: '112', sub: '87%', icon: 'checkmark-circle-outline', tone: 'green' },
      { title: 'Absent Today', value: '08', sub: '6%', icon: 'close-circle-outline', tone: 'red' },
      { title: 'Late Check-ins', value: '06', sub: '5%', icon: 'time-outline', tone: 'orange' },
      { title: 'On Leave', value: '04', sub: '3%', icon: 'calendar-outline', tone: 'purple' },
    ];
  }, [employees]);

  const visibleEmployees = employees.filter(record => {
    const statusOk = status === 'All Status' || record.status === status;

    const deptWord = department.split(' ')[0];
    const departmentOk = deptWord === 'All' || (record.role && record.role.toLowerCase().includes(deptWord.toLowerCase()));

    const matchesDate = !selectedDate || (() => {
      if (!record.date) return true;
      const d = new Date(record.date);
      return (
        d.getDate() === selectedDate.getDate() &&
        d.getMonth() === selectedDate.getMonth() &&
        d.getFullYear() === selectedDate.getFullYear()
      );
    })();

    const deptOk = selectedDept === 'All' || (record.dept === selectedDept);

    return statusOk && departmentOk && matchesDate && deptOk;
  });

  const handleBack = () => {
    if (navigation?.canGoBack?.()) {
      navigation.goBack();
    } else {
      navigation?.navigate?.('HRDashboard');
    }
  };

  const handleOpenEmployee = employee => {
    navigation?.navigate?.('HRAttendanceDetails', {
      employee,
      mode: 'view',
    });
  };

  const handleCorrectionRequests = () => {
    navigation?.navigate?.('HRAttendanceDetails', {
      mode: 'correction',
    });
  };

  const handleSaveAttendance = () => {
    setEmployees(prev =>
      prev.map(emp =>
        emp.id === selectedEmployee.id
          ? {
            ...emp,
            status: markStatus,
            checkIn: markStatus === 'Absent' || markStatus === 'On Leave' ? '--' : checkIn,
            checkOut: markStatus === 'Absent' || markStatus === 'On Leave' ? '--' : checkOut,
          }
          : emp
      )
    );
    setShowMarkModal(false);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.screen}>

        {/* ── Header: Dashboard-style logo ── */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} activeOpacity={0.75} onPress={handleBack}>
            <Ionicons name="arrow-back" size={20} color={COLORS.navy} />
          </TouchableOpacity>

          <Image source={LOGO} style={styles.logo} resizeMode="contain" />

          <View style={{ width: 34 }} />
        </View>

        <ScrollView
          style={{ flex: 1, width: '100%' }}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 30 }}
        >
          <View style={[styles.titleWrap, { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }]}>
            <View>
              <Text style={styles.title}>Attendance</Text>
              <Text style={styles.subtitle}>Track daily attendance</Text>
            </View>
            <TouchableOpacity onPress={() => {
              setPickerMonth(selectedDate.getMonth());
              setPickerYear(selectedDate.getFullYear());
              setShowDatePicker(true);
            }}>
              <Ionicons name="calendar-outline" size={26} color="#0C2E78" />
            </TouchableOpacity>
          </View>

          <View style={styles.statsGrid}>
            {stats.map(item => (
              <View key={item.title} style={styles.statCard}>
                <View style={[styles.statIcon, getSoftBg(item.tone)]}>
                  <Ionicons name={item.icon} size={15} color={getToneColor(item.tone)} />
                </View>
                <Text style={styles.statTitle} numberOfLines={1}>
                  {item.title}
                </Text>
                <Text style={styles.statValue}>{item.value}</Text>
                <Text style={styles.statSub}>{item.sub}</Text>
              </View>
            ))}
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 4, paddingVertical: 8 }}
          >
            {['All', 'Sales', 'Marketing', 'Telecaller'].map(dept => (
              <TouchableOpacity
                key={dept}
                onPress={() => setSelectedDept(dept)}
                style={{
                  paddingHorizontal: 18,
                  paddingVertical: 8,
                  borderRadius: 20,
                  marginRight: 8,
                  backgroundColor: selectedDept === dept ? '#0C2E78' : '#FFFFFF',
                  borderWidth: 1,
                  borderColor: selectedDept === dept ? '#0C2E78' : '#D9E0EA',
                }}
              >
                <Text style={{
                  fontSize: 13,
                  fontWeight: '700',
                  color: selectedDept === dept ? '#FFFFFF' : '#0C2E78',
                }}>{dept}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View style={styles.filtersRow}>
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.filterBox}
              onPress={() =>
                setDepartment(prev =>
                  prev === 'All Departments' ? 'Sales Department' : 'All Departments'
                )
              }
            >
              <Text style={styles.filterText}>{department}</Text>
              <Ionicons name="chevron-down" size={13} color={COLORS.muted} />
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.filterBox}
              onPress={() =>
                setStatus(prev => {
                  if (prev === 'All Status') return 'Present';
                  if (prev === 'Present') return 'Late';
                  if (prev === 'Late') return 'Absent';
                  return 'All Status';
                })
              }
            >
              <Text style={styles.filterText}>{status}</Text>
              <Ionicons name="chevron-down" size={13} color={COLORS.muted} />
            </TouchableOpacity>
          </View>

          {/* Attendance List Heading + Download */}
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <Text style={styles.sectionTitle}>Attendance List</Text>
            <TouchableOpacity
              onPress={downloadAttendanceExcel}
              style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#0C2E78', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 }}
            >
              <Ionicons name="download-outline" size={16} color="#fff" />
              <Text style={{ color: '#fff', fontSize: 13, fontWeight: '700', marginLeft: 5 }}>Download</Text>
            </TouchableOpacity>
          </View>

          {/* Excel Table */}
          <View style={{ width: '100%', borderRadius: 8, overflow: 'hidden', borderWidth: 1, borderColor: '#D9E0EA' }}>
            <ScrollView horizontal showsHorizontalScrollIndicator={true} style={{ width: '100%' }}>
              <View style={{ minWidth: 550 }}>
                {/* Table Header */}
                <View style={{ flexDirection: 'row', backgroundColor: '#0C2E78', paddingVertical: 10 }}>
                  <Text style={{ width: 35, color: '#fff', fontWeight: '700', fontSize: 11, textAlign: 'center' }}>#</Text>
                  <Text style={{ width: 140, color: '#fff', fontWeight: '700', fontSize: 11, paddingHorizontal: 4 }}>Employee Name</Text>
                  <Text style={{ width: 100, color: '#fff', fontWeight: '700', fontSize: 11, paddingHorizontal: 4 }}>Department</Text>
                  <Text style={{ width: 90, color: '#fff', fontWeight: '700', fontSize: 11, paddingHorizontal: 4 }}>In Time</Text>
                  <Text style={{ width: 90, color: '#fff', fontWeight: '700', fontSize: 11, paddingHorizontal: 4 }}>Out Time</Text>
                  <Text style={{ width: 95, color: '#fff', fontWeight: '700', fontSize: 11, paddingHorizontal: 4 }}>Status</Text>
                </View>

                {/* Table Rows */}
                {visibleEmployees.length === 0 ? (
                  <View style={{ padding: 20, alignItems: 'center', width: 550 }}>
                    <Text style={{ color: '#6B768A', fontSize: 13, fontWeight: '600' }}>No records found</Text>
                  </View>
                ) : (
                  visibleEmployees.map((emp, index) => (
                    <View key={emp.id || index} style={{
                      flexDirection: 'row',
                      backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#F5F8FF',
                      paddingVertical: 10,
                      borderBottomWidth: index < visibleEmployees.length - 1 ? 1 : 0,
                      borderBottomColor: '#E8EDF5',
                    }}>
                      <Text style={{ width: 35, fontSize: 11, color: '#24324A', textAlign: 'center' }}>{index + 1}</Text>
                      <Text style={{ width: 140, fontSize: 11, color: '#24324A', fontWeight: '600', paddingHorizontal: 4 }} numberOfLines={1}>{emp.name}</Text>
                      <Text style={{ width: 100, fontSize: 11, color: '#24324A', paddingHorizontal: 4 }} numberOfLines={1}>{emp.dept || ''}</Text>
                      <Text style={{ width: 90, fontSize: 11, color: '#24324A', paddingHorizontal: 4 }}>{emp.checkIn}</Text>
                      <Text style={{ width: 90, fontSize: 11, color: '#24324A', paddingHorizontal: 4 }}>{emp.checkOut}</Text>
                      <Text style={{
                        width: 95, fontSize: 11, fontWeight: '700', paddingHorizontal: 4,
                        color: emp.status === 'Present' ? '#38C61A' :
                          emp.status === 'Absent' ? '#D92D20' :
                            emp.status === 'Late' || emp.status === 'Late Present' ? '#F57C00' : '#1D8AA7'
                      }}>{emp.status}</Text>
                    </View>
                  ))
                )}
              </View>
            </ScrollView>
          </View>



          <View style={{ height: 92 }} />
        </ScrollView>


        <HRBottomNavigation navigation={navigation} activeTab="Attendance" />

        <Modal
          visible={showMarkModal}
          animationType="slide"
          transparent
          onRequestClose={() => setShowMarkModal(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalCard}>
              <View style={styles.modalHeader}>
                <View>
                  <Text style={styles.modalTitle}>Mark Attendance</Text>
                  <Text style={styles.modalSub}>Update employee attendance</Text>
                </View>
                <TouchableOpacity
                  style={styles.closeBtn}
                  activeOpacity={0.75}
                  onPress={() => setShowMarkModal(false)}
                >
                  <Ionicons name="close" size={20} color={COLORS.navy} />
                </TouchableOpacity>
              </View>

              <Text style={styles.inputLabel}>Employee</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.employeeChips}
              >
                {employees.map(emp => (
                  <TouchableOpacity
                    key={emp.id}
                    activeOpacity={0.8}
                    style={[
                      styles.empChip,
                      selectedEmployee.id === emp.id && styles.empChipActive,
                    ]}
                    onPress={() => setSelectedEmployee(emp)}
                  >
                    <Text
                      style={[
                        styles.empChipText,
                        selectedEmployee.id === emp.id && styles.empChipTextActive,
                      ]}
                    >
                      {emp.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              <Text style={styles.inputLabel}>Status</Text>
              <View style={styles.statusOptions}>
                {['Present', 'Late', 'Absent', 'On Leave'].map(item => (
                  <TouchableOpacity
                    key={item}
                    activeOpacity={0.8}
                    style={[
                      styles.statusOption,
                      markStatus === item && styles.statusOptionActive,
                    ]}
                    onPress={() => setMarkStatus(item)}
                  >
                    <Text
                      style={[
                        styles.statusOptionText,
                        markStatus === item && styles.statusOptionTextActive,
                      ]}
                    >
                      {item}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <View style={styles.inputRow}>
                <View style={styles.inputBox}>
                  <Text style={styles.inputLabel}>Check-in</Text>
                  <TextInput
                    value={checkIn}
                    onChangeText={setCheckIn}
                    style={styles.input}
                    placeholder="09:30 AM"
                    placeholderTextColor="#9AA8B8"
                  />
                </View>
                <View style={styles.inputBox}>
                  <Text style={styles.inputLabel}>Check-out</Text>
                  <TextInput
                    value={checkOut}
                    onChangeText={setCheckOut}
                    style={styles.input}
                    placeholder="06:30 PM"
                    placeholderTextColor="#9AA8B8"
                  />
                </View>
              </View>

              <View style={styles.modalActions}>
                <TouchableOpacity
                  activeOpacity={0.85}
                  style={styles.cancelBtn}
                  onPress={() => setShowMarkModal(false)}
                >
                  <Text style={styles.cancelBtnText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  activeOpacity={0.85}
                  style={styles.saveBtn}
                  onPress={handleSaveAttendance}
                >
                  <Text style={styles.saveBtnText}>Save Attendance</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        {/* Custom Calendar Modal */}
        {showDatePicker && (() => {
          const daysInMonth = getDaysInMonth(pickerMonth, pickerYear);
          const firstDay = getFirstDayOfMonth(pickerMonth, pickerYear);
          const daysArray = [];

          for (let i = 0; i < firstDay; i++) {
            daysArray.push({ type: 'empty', key: `empty-${i}` });
          }
          for (let d = 1; d <= daysInMonth; d++) {
            daysArray.push({ type: 'day', day: d, key: `day-${d}` });
          }

          return (
            <Modal
              transparent
              visible={showDatePicker}
              onRequestClose={() => setShowDatePicker(false)}
              animationType="fade"
            >
              <View style={styles.calendarModalOverlay}>
                <View style={styles.calendarModalCard}>
                  {/* Month navigation header */}
                  <View style={styles.calendarHeaderRow}>
                    <TouchableOpacity
                      style={styles.calendarArrowBtn}
                      onPress={handlePrevMonth}
                      activeOpacity={0.7}
                    >
                      <Text style={styles.calendarArrowText}>‹</Text>
                    </TouchableOpacity>

                    <Text style={styles.calendarMonthYearText}>
                      {monthNames[pickerMonth]} {pickerYear}
                    </Text>

                    <TouchableOpacity
                      style={styles.calendarArrowBtn}
                      onPress={handleNextMonth}
                      activeOpacity={0.7}
                    >
                      <Text style={styles.calendarArrowText}>›</Text>
                    </TouchableOpacity>
                  </View>

                  {/* Grid of days */}
                  <View style={styles.calendarGrid}>
                    {daysArray.map((item) => {
                      if (item.type === 'empty') {
                        return <View key={item.key} style={styles.calendarDayEmpty} />;
                      }

                      const isSelected = selectedDate.getDate() === item.day &&
                        selectedDate.getMonth() === pickerMonth &&
                        selectedDate.getFullYear() === pickerYear;

                      return (
                        <TouchableOpacity
                          key={item.key}
                          style={[
                            styles.calendarDayCell,
                            isSelected && styles.calendarDaySelected
                          ]}
                          onPress={() => {
                            setSelectedDate(new Date(pickerYear, pickerMonth, item.day));
                            setShowDatePicker(false);
                          }}
                          activeOpacity={0.7}
                        >
                          <Text style={[
                            styles.calendarDayText,
                            isSelected && styles.calendarDayTextSelected
                          ]}>
                            {item.day}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>

                  {/* Cancel button */}
                  <TouchableOpacity
                    style={styles.calendarCancelBtn}
                    onPress={() => setShowDatePicker(false)}
                    activeOpacity={0.75}
                  >
                    <Text style={styles.calendarCancelBtnText}>Cancel</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </Modal>
          );
        })()}
      </View>
    </SafeAreaView>
  );
}

function StatusBadge({ status }) {
  const style =
    status === 'Present'
      ? styles.presentBadge
      : status === 'Late'
        ? styles.lateBadge
        : status === 'Absent'
          ? styles.absentBadge
          : styles.leaveBadge;

  const textStyle =
    status === 'Present'
      ? styles.presentText
      : status === 'Late'
        ? styles.lateText
        : status === 'Absent'
          ? styles.absentText
          : styles.leaveText;

  return (
    <View style={[styles.badge, style]}>
      <Text style={[styles.badgeText, textStyle]}>{status}</Text>
    </View>
  );
}

function getSoftBg(tone) {
  if (tone === 'green') return { backgroundColor: COLORS.greenSoft };
  if (tone === 'red') return { backgroundColor: COLORS.redSoft };
  if (tone === 'orange') return { backgroundColor: COLORS.orangeSoft };
  return { backgroundColor: '#F0EEFF' };
}

function getToneColor(tone) {
  if (tone === 'green') return COLORS.green;
  if (tone === 'red') return COLORS.red;
  if (tone === 'orange') return COLORS.orange;
  return COLORS.purple;
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F0F4FF',
  },
  screen: {
    flex: 1,
    backgroundColor: COLORS.bg,
    overflow: 'hidden',
  },

  // ── Header — matches Dashboard style ──
  header: {
    height: 58,
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'android' ? 8 : 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 166,
    height: 42,
    flex: 1,
    marginHorizontal: 8,
  },
  menuBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.card,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#1B3A57',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 4,
  },
  titleWrap: {
    marginTop: 4,
    marginBottom: 14,
  },
  title: {
    fontSize: 19,
    fontWeight: '900',
    color: COLORS.navy,
  },
  subtitle: {
    marginTop: 4,
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.muted,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48.3%',
    minHeight: 86,
    backgroundColor: COLORS.card,
    borderRadius: 15,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.line,
    shadowColor: '#143B5D',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 2,
  },
  statIcon: {
    width: 27,
    height: 27,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 7,
  },
  statTitle: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.muted,
  },
  statValue: {
    marginTop: 5,
    fontSize: 22,
    fontWeight: '900',
    color: COLORS.navy,
  },
  statSub: {
    marginTop: 1,
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.muted,
  },
  filtersRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
    marginBottom: 15,
  },
  filterBox: {
    flex: 1,
    height: 38,
    borderRadius: 12,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  filterText: {
    flexShrink: 1,
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.navy,
  },
  sectionHead: {
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: COLORS.navy,
  },
  listCard: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.line,
    overflow: 'hidden',
    shadowColor: '#143B5D',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 2,
  },
  employeeRow: {
    minHeight: 68,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#EDF3F7',
  },
  avatar: {
    width: 39,
    height: 39,
    borderRadius: 20,
    backgroundColor: COLORS.tealSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 9,
  },
  avatarText: {
    fontSize: 12,
    fontWeight: '900',
    color: COLORS.tealDark,
  },
  empInfo: {
    flex: 1.15,
  },
  empName: {
    fontSize: 12,
    fontWeight: '900',
    color: COLORS.text,
  },
  empRole: {
    marginTop: 3,
    fontSize: 9.5,
    fontWeight: '700',
    color: COLORS.muted,
  },
  timeBlock: {
    width: 52,
    alignItems: 'center',
  },
  timeLabel: {
    fontSize: 8.5,
    fontWeight: '800',
    color: COLORS.muted,
  },
  timeText: {
    marginTop: 3,
    fontSize: 9.5,
    fontWeight: '900',
    color: COLORS.navy,
  },
  badge: {
    minWidth: 56,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
    marginLeft: 4,
  },
  badgeText: {
    fontSize: 9,
    fontWeight: '900',
  },
  presentBadge: { backgroundColor: COLORS.greenSoft },
  presentText: { color: COLORS.green },
  lateBadge: { backgroundColor: COLORS.orangeSoft },
  lateText: { color: COLORS.orange },
  absentBadge: { backgroundColor: COLORS.redSoft },
  absentText: { color: COLORS.red },
  leaveBadge: { backgroundColor: COLORS.tealSoft },
  leaveText: { color: COLORS.tealDark },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
  },
  primaryBtn: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: {
    fontSize: 11,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  outlineBtn: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlineBtnText: {
    fontSize: 11,
    fontWeight: '900',
    color: COLORS.tealDark,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(7, 43, 95, 0.35)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    backgroundColor: COLORS.card,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: Platform.OS === 'ios' ? 28 : 20,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: COLORS.navy,
  },
  modalSub: {
    marginTop: 3,
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.muted,
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputLabel: {
    fontSize: 11,
    fontWeight: '900',
    color: COLORS.navy,
    marginBottom: 7,
  },
  employeeChips: {
    gap: 8,
    paddingBottom: 12,
  },
  empChip: {
    height: 34,
    paddingHorizontal: 12,
    borderRadius: 17,
    backgroundColor: COLORS.bg,
    borderWidth: 1,
    borderColor: COLORS.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  empChipActive: {
    backgroundColor: COLORS.teal,
    borderColor: COLORS.teal,
  },
  empChipText: {
    fontSize: 10.5,
    fontWeight: '900',
    color: COLORS.navy,
  },
  empChipTextActive: {
    color: '#FFFFFF',
  },
  statusOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  statusOption: {
    width: '48%',
    height: 38,
    borderRadius: 12,
    backgroundColor: COLORS.bg,
    borderWidth: 1,
    borderColor: COLORS.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusOptionActive: {
    backgroundColor: COLORS.teal,
    borderColor: COLORS.teal,
  },
  statusOptionText: {
    fontSize: 11,
    fontWeight: '900',
    color: COLORS.navy,
  },
  statusOptionTextActive: {
    color: '#FFFFFF',
  },
  inputRow: {
    flexDirection: 'row',
    gap: 10,
  },
  inputBox: {
    flex: 1,
  },
  input: {
    height: 42,
    borderRadius: 12,
    backgroundColor: COLORS.bg,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 12,
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.navy,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
  },
  cancelBtn: {
    flex: 1,
    height: 43,
    borderRadius: 12,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelBtnText: {
    fontSize: 12,
    fontWeight: '900',
    color: COLORS.tealDark,
  },
  saveBtn: {
    flex: 1,
    height: 43,
    borderRadius: 12,
    backgroundColor: COLORS.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtnText: {
    fontSize: 12,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  calendarModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(7, 43, 95, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  calendarModalCard: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 20,
    width: 320,
    borderWidth: 1,
    borderColor: COLORS.line,
    alignItems: 'center',
    shadowColor: '#143B5D',
    shadowOpacity: 0.15,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 10 },
    elevation: 5,
  },
  calendarHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 20,
  },
  calendarArrowBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: COLORS.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  calendarArrowText: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.navy,
  },
  calendarMonthYearText: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.navy,
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: '100%',
    justifyContent: 'flex-start',
    marginBottom: 20,
  },
  calendarDayCell: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    marginVertical: 2,
  },
  calendarDayEmpty: {
    width: 40,
    height: 40,
    marginVertical: 2,
  },
  calendarDaySelected: {
    backgroundColor: '#072B5F', // navy blue
  },
  calendarDayText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.text,
  },
  calendarDayTextSelected: {
    color: '#FFFFFF',
  },
  calendarCancelBtn: {
    alignSelf: 'stretch',
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.bg,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.line,
  },
  calendarCancelBtnText: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.muted,
  },
});
