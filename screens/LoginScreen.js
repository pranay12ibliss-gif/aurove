import React, { useMemo, useState } from 'react';
import {
  Alert,
  Image,
  ImageBackground,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CommonActions } from '@react-navigation/native';
import { Feather, Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import authApi from '../src/api/authApi';

const COLORS = {
  navy: '#0C2E78',
  blue: '#1D8AA7',
  green: '#38C61A',
  red: '#D92D20',
  redSoft: '#FFE7E5',
  text: '#24324A',
  subText: '#6B768A',
  border: '#D9E0EA',
  white: '#FFFFFF',
  card: '#FFFFFF',
  lightBlue: '#EAF6FB',
};

const EMPLOYEE_STORAGE_KEYS = [
  'MM_EXECUTIVES',
  'APP_EMPLOYEES',
  'AUROV_EMPLOYEES',
  'EMPLOYEES',
  'STAFF_EMPLOYEES',
  'CREATED_EMPLOYEES',
];

const CURRENT_USER_KEYS = [
  'ME_CURRENT_USER',
  'CURRENT_USER',
  'LOGGED_IN_EMPLOYEE',
  'AUTH_EMPLOYEE',
  'MM_LOGGED_EMPLOYEE',
  'STAFF_USER',
  'EMPLOYEE_PROFILE',
];

const ROUTE_BY_ROLE = {
  CUSTOMER: ['CustomerHome', 'CustomerDashboard', 'Customer', 'CustomerScreen', 'Home'],
  ADMIN: ['OperationsDashboard', 'AdminDashboard', 'Admin'],
  OPERATIONS_HEAD: ['OperationsDashboard', 'AdminDashboard', 'Admin'],
  MANAGING_DIRECTOR: ['OperationsDashboard', 'AdminDashboard', 'Admin'],
  SALES_EXECUTIVE: ['SEDashboard', 'EmployeeDashboard'],
  SALES_MANAGER: ['SMDashboard', 'EmployeeDashboard'],
  MARKETING_EXECUTIVE: ['MEDashboard', 'EmployeeDashboard'],
  MARKETING_MANAGER: ['MarketingManagerDashboard', 'EmployeeDashboard'],
  TELECALLER_EXECUTIVE: ['TEDashboard', 'EmployeeDashboard'],
  TELECALLER_MANAGER: ['TMDashboard', 'EmployeeDashboard'],
  HR: ['HRDashboard', 'EmployeeDashboard'],
  FINANCE: ['FinanceDashboard', 'EmployeeDashboard'],
  DEPARTMENT_MANAGER: ['DepartmentManagerDashboard', 'EmployeeDashboard'],
};

const DEPARTMENT_SCREEN_MAP = {
  'Sales Executive': 'SEDashboard',
  'Sales Manager': 'SMDashboard',
  'CRM Executive': 'TEDashboard',
  'CRM Manager': 'TMDashboard',
  'Marketing Executive': 'MEDashboard',
  'Marketing Manager': 'MarketingManagerDashboard',
  'HR & Administration': 'HRDashboard',
  'Accounts & Finance': 'FinanceDashboard',
  'Department Manager': 'DepartmentManagerDashboard',
  'Operations Head': 'OperationsDashboard',
  'Managing Director': 'OperationsDashboard',
};

function clean(value) {
  return String(value || '').trim();
}

function normalize(value) {
  return clean(value).toLowerCase().replace(/\s+/g, ' ');
}

function normalizeBackendRole(role = '') {
  return clean(role).replace(/\s+/g, '_').replace(/-/g, '_').toUpperCase();
}

function titleCaseRole(role = '') {
  const text = normalizeBackendRole(role).replace(/_/g, ' ').toLowerCase();
  return text.replace(/\b\w/g, char => char.toUpperCase());
}

function extractArrayPayload(parsed) {
  if (Array.isArray(parsed)) return parsed;
  if (!parsed || typeof parsed !== 'object') return [];
  const possibleArrays = [parsed.employees, parsed.executives, parsed.staff, parsed.users, parsed.items, parsed.data, parsed.records, parsed.rows].filter(Array.isArray);
  return possibleArrays.length ? possibleArrays.sort((a, b) => b.length - a.length)[0] : [];
}

async function readJsonArray(key) {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (!raw) return [];
    return extractArrayPayload(JSON.parse(raw));
  } catch (error) {
    return [];
  }
}

async function readStoredEmployees() {
  const rows = [];
  for (const key of EMPLOYEE_STORAGE_KEYS) {
    rows.push(...(await readJsonArray(key)));
  }
  return rows;
}

function detectEmployeeDepartment(employee = {}) {
  const text = normalize([employee.role, employee.department, employee.designation, employee.employeeRole, employee.jobRole, employee.type].filter(Boolean).join(' '));
  if (text.includes('managing director') || text === 'md') return 'Managing Director';
  if (text.includes('operations head') || text.includes('operation head') || text.includes('operational head')) return 'Operations Head';
  if (text.includes('department manager')) return 'Department Manager';
  if (text.includes('accounts') || text.includes('finance')) return 'Accounts & Finance';
  if (text.includes('hr') || text.includes('human resource') || text.includes('administration')) return 'HR & Administration';
  if (text.includes('marketing manager') || (text.includes('marketing') && text.includes('manager'))) return 'Marketing Manager';
  if (text.includes('marketing executive') || (text.includes('marketing') && text.includes('executive'))) return 'Marketing Executive';
  if (text.includes('sales manager') || (text.includes('sales') && text.includes('manager'))) return 'Sales Manager';
  if (text.includes('sales executive') || (text.includes('sales') && text.includes('executive'))) return 'Sales Executive';
  if (text.includes('crm manager') || text.includes('tele caller manager') || text.includes('telecaller manager')) return 'CRM Manager';
  if (text.includes('crm executive') || text.includes('tele caller executive') || text.includes('telecaller executive') || text.includes('tele caller') || text.includes('telecaller')) return 'CRM Executive';
  return clean(employee.department || employee.role || employee.designation) || 'Employee';
}

function normalizeEmployee(employee = {}) {
  const department = detectEmployeeDepartment(employee);
  const id = clean(employee.employeeId || employee.id || employee.executiveId || employee.staffId || employee.loginId || employee.email || employee.phone);
  const name = clean(employee.name || employee.employeeName || employee.fullName || employee.executiveName);
  return {
    ...employee,
    id,
    userId: clean(employee.userId || employee.id || id),
    employeeId: clean(employee.employeeCode || employee.employeeId || employee.id || id),
    employeeCode: clean(employee.employeeCode || employee.employeeId || id),
    executiveId: clean(employee.executiveId || employee.employeeId || id),
    staffId: clean(employee.staffId || employee.employeeId || id),
    loginId: clean(employee.loginId || employee.email || employee.employeeCode || employee.employeeId || employee.id || id),
    name: name || department,
    employeeName: clean(employee.employeeName || name || department),
    executiveName: clean(employee.executiveName || name || department),
    email: clean(employee.email),
    phone: clean(employee.phone || employee.mobile),
    mobile: clean(employee.mobile || employee.phone),
    role: department,
    backendRole: employee.backendRole || employee.role,
    department,
    designation: clean(employee.designation || department),
    password: clean(employee.password),
    status: employee.active === false ? 'Inactive' : clean(employee.status || 'Active'),
    active: employee.active !== false && normalize(employee.status || 'Active') !== 'inactive',
    createdAt: employee.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    token: employee.token,
  };
}

function getEmployeeLoginIds(employee = {}) {
  return [employee.id, employee.employeeId, employee.employeeCode, employee.loginId, employee.executiveId, employee.staffId, employee.phone, employee.mobile, employee.email]
    .filter(Boolean)
    .map(normalize);
}

function getEmployeeMatch(employee = {}, loginId = '', password = '') {
  const normalizedEmployee = normalizeEmployee(employee);
  return getEmployeeLoginIds(normalizedEmployee).includes(normalize(loginId)) && clean(normalizedEmployee.password) === clean(password) && normalizedEmployee.active !== false;
}

function mergeEmployees(rows = []) {
  const map = new Map();
  rows.filter(Boolean).forEach(item => {
    const employee = normalizeEmployee(item);
    const key = normalize(employee.employeeId) || normalize(employee.id) || normalize(employee.email) || normalize(employee.phone);
    if (!key) return;
    map.set(key, map.has(key) ? { ...map.get(key), ...employee } : employee);
  });
  return Array.from(map.values());
}

async function saveCurrentEmployee(employee = {}) {
  const normalizedEmployee = normalizeEmployee(employee);
  const payload = JSON.stringify({ user: normalizedEmployee, employee: normalizedEmployee, profile: normalizedEmployee, role: 'employee', isLoggedIn: true, loginAt: new Date().toISOString() });
  await AsyncStorage.multiSet([
    ...CURRENT_USER_KEYS.map(key => [key, payload]),
    ['AUTH_USER', payload],
    ['STAFF_AUTH', payload],
    ['EMPLOYEE_AUTH', payload],
    ['CURRENT_ROLE', 'employee'],
    ['LOGIN_ROLE', 'employee'],
  ]);
  return normalizedEmployee;
}

function getRouteNames(navigation) {
  const names = new Set();
  try {
    let nav = navigation;
    while (nav) {
      const state = nav.getState?.();
      if (Array.isArray(state?.routeNames)) state.routeNames.forEach(name => names.add(name));
      if (Array.isArray(state?.routes)) {
        state.routes.forEach(route => {
          if (route?.name) names.add(route.name);
          if (Array.isArray(route?.state?.routeNames)) route.state.routeNames.forEach(name => names.add(name));
          if (Array.isArray(route?.state?.routes)) route.state.routes.forEach(child => child?.name && names.add(child.name));
        });
      }
      nav = nav.getParent?.();
    }
  } catch (error) {}
  return Array.from(names);
}

function findAvailableRoute(navigation, candidates = []) {
  const routeNames = getRouteNames(navigation);
  if (routeNames.length === 0) return candidates[0] || '';
  return candidates.find(name => routeNames.includes(name)) || candidates[0] || '';
}

function LoginErrorBox({ message }) {
  if (!message) return null;
  return (
    <View style={styles.errorBox}>
      <Ionicons name="alert-circle-outline" size={18} color={COLORS.red} />
      <Text style={styles.errorText}>{message}</Text>
    </View>
  );
}

export default function LoginScreen({ navigation }) {
  const app = useApp();
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });

  const screenCopy = useMemo(() => {
    if (mode === 'signup') return { title: 'Create Customer Account', sub: 'Register and start booking your property', button: 'Register' };
    if (mode === 'forgot') return { title: 'Forgot Password', sub: 'Enter your email to request password help', button: 'Submit' };
    return { title: 'Sign In', sub: 'Enter your email and password to continue', button: 'Login' };
  }, [mode]);

  function openDashboard(routeCandidates, params = {}, missingMessage = '') {
    const candidates = Array.isArray(routeCandidates) ? routeCandidates : [routeCandidates];
    const targetScreen = findAvailableRoute(navigation, candidates);
    if (!targetScreen) {
      setError(missingMessage || 'Dashboard route missing in App.js.');
      return false;
    }
    try {
      navigation?.dispatch?.(CommonActions.reset({ index: 0, routes: [{ name: targetScreen, params }] }));
      return true;
    } catch (error) {
      navigation?.navigate?.(targetScreen, params);
      return true;
    }
  }

  async function routeBackendUser(backendUser) {
    const backendRole = normalizeBackendRole(backendUser.role || backendUser.backendRole);
    const baseUser = {
      id: backendUser.userId || backendUser.id || backendUser.email,
      userId: backendUser.userId || backendUser.id,
      customerId: backendUser.customerId,
      employeeId: backendUser.employeeCode || backendUser.employeeId,
      employeeCode: backendUser.employeeCode,
      name: backendUser.name || titleCaseRole(backendRole),
      email: backendUser.email,
      phone: backendUser.phone,
      role: backendRole === 'CUSTOMER' ? 'customer' : backendRole === 'ADMIN' || backendRole === 'OPERATIONS_HEAD' || backendRole === 'MANAGING_DIRECTOR' ? 'admin' : 'employee',
      backendRole,
      token: backendUser.token,
    };

    if (backendRole === 'CUSTOMER') {
      await Promise.resolve(app.login?.('customer', baseUser));
      openDashboard(ROUTE_BY_ROLE.CUSTOMER, { user: baseUser, role: 'customer' }, 'Customer screen route missing. Add CustomerHome route in App.js.');
      return;
    }

    if (backendRole === 'ADMIN' || backendRole === 'OPERATIONS_HEAD' || backendRole === 'MANAGING_DIRECTOR') {
      await Promise.resolve(app.login?.('admin', baseUser));
      openDashboard(ROUTE_BY_ROLE[backendRole] || ROUTE_BY_ROLE.ADMIN, { user: baseUser, role: 'admin' }, 'OperationsDashboard route missing.');
      return;
    }

    const employee = await saveCurrentEmployee({ ...baseUser, role: backendRole, department: titleCaseRole(backendRole), password });
    await Promise.resolve(app.login?.('employee', employee));
    openDashboard(ROUTE_BY_ROLE[backendRole] || [DEPARTMENT_SCREEN_MAP[employee.department], 'EmployeeDashboard'], { user: employee, employee, role: 'employee', department: employee.department }, 'Employee dashboard route missing.');
  }

  async function tryLocalEmployeeFallback(loginId, employeePassword) {
    const credentials = { loginId, employeeId: loginId, id: loginId, phone: loginId, mobile: loginId, email: loginId, password: employeePassword, role: 'employee' };

    const methods = ['loginEmployee', 'employeeLogin', 'loginWithCredentials'];
    for (const method of methods) {
      try {
        if (typeof app?.[method] === 'function') {
          const result = await Promise.resolve(app[method](credentials));
          if (result?.success || result?.employee || result?.user) {
            return result.employee || result.user || result;
          }
        }
      } catch (error) {}
    }

    const storedEmployees = await readStoredEmployees();
    const allEmployees = mergeEmployees([...(app?.employees || []), ...(app?.staff || []), ...(app?.executives || []), ...storedEmployees]);
    return allEmployees.find(emp => getEmployeeMatch(emp, loginId, employeePassword)) || null;
  }

  async function handleLogin() {
    const loginId = clean(email);
    const enteredPassword = clean(password);
    setError('');

    if (!loginId || !enteredPassword) {
      setError('Please enter email and password.');
      return;
    }

    setLoading(true);
    try {
      const backendUser = await authApi.login(loginId, enteredPassword);
      await routeBackendUser(backendUser);
    } catch (backendError) {
      const localEmployee = await tryLocalEmployeeFallback(loginId, enteredPassword);
      if (localEmployee) {
        const employee = await saveCurrentEmployee(localEmployee);
        await Promise.resolve(app.login?.('employee', employee));
        openDashboard([DEPARTMENT_SCREEN_MAP[employee.department], 'EmployeeDashboard'], { user: employee, employee, role: 'employee', department: employee.department });
        return;
      }
      setError(backendError?.friendlyMessage || 'Invalid credentials or unauthorized access.');
    } finally {
      setLoading(false);
    }
  }

  async function handleRegister() {
    const name = clean(form.name);
    const registerEmail = clean(form.email);
    const registerPassword = clean(form.password);
    const confirmPassword = clean(form.confirmPassword);
    setError('');

    if (!name || !registerEmail || !registerPassword || !confirmPassword) {
      setError('Please fill name, email, password and confirm password.');
      return;
    }
    if (registerPassword !== confirmPassword) {
      setError('Password and confirm password must match.');
      return;
    }

    setLoading(true);
    try {
      await authApi.register({ name, email: registerEmail, password: registerPassword });
      Alert.alert('Success', 'Registration successful. Please sign in.', [
        {
          text: 'OK',
          onPress: () => {
            setEmail(registerEmail);
            setPassword('');
            setForm({ name: '', email: '', password: '', confirmPassword: '' });
            setMode('login');
          },
        },
      ]);
    } catch (registerError) {
      setError(registerError?.friendlyMessage || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  function handleForgotPassword() {
    const loginId = clean(email || form.email);
    if (!loginId) {
      setError('Please enter your registered email.');
      return;
    }
    Alert.alert('Password Help', 'Please contact Aurov admin/operations to reset your password.');
    setMode('login');
  }

  const submit = () => {
    if (mode === 'signup') return handleRegister();
    if (mode === 'forgot') return handleForgotPassword();
    return handleLogin();
  };

  return (
    <ImageBackground source={require('../assets/images/loginbackground.png')} resizeMode="cover" style={styles.bg}>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
          <View style={styles.logoSection}>
            <Image source={require('../assets/images/aurovlogo.png')} resizeMode="contain" style={styles.logo} />
            <View style={styles.tagLineRow}>
              <View style={styles.tagLine} />
              <Text style={styles.brandTag}>Elevate Life</Text>
              <View style={styles.tagLine} />
            </View>
          </View>

          <View style={styles.headerSection}>
            <Text style={styles.heading}>Welcome to Aurov Realty</Text>
            <Text style={styles.subHeading}>{screenCopy.sub}</Text>
          </View>

          <View style={styles.bannerCard}>
            <Image source={require('../assets/images/loginbanner.png')} resizeMode="cover" style={styles.bannerImage} />
          </View>

          <View style={styles.formCard}>
            <View style={styles.selectedPortalBox}>
              <View style={styles.selectedPortalIcon}>
                <Ionicons name={mode === 'signup' ? 'person-add-outline' : mode === 'forgot' ? 'key-outline' : 'person-outline'} size={28} color={COLORS.blue} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.selectedPortalTitle}>{screenCopy.title}</Text>
                <Text style={styles.selectedPortalSub}>{mode === 'login' ? 'Customer, employee and operations login' : screenCopy.sub}</Text>
              </View>
            </View>

            <LoginErrorBox message={error} />

            {mode === 'signup' ? (
              <>
                <InputBox icon="user" value={form.name} placeholder="Full Name" onChangeText={value => { setForm(prev => ({ ...prev, name: value })); setError(''); }} />
                <InputBox icon="mail" value={form.email} placeholder="Email Address" keyboardType="email-address" onChangeText={value => { setForm(prev => ({ ...prev, email: value })); setError(''); }} />
                <PasswordBox value={form.password} placeholder="Password" showPassword={showPassword} setShowPassword={setShowPassword} onChangeText={value => { setForm(prev => ({ ...prev, password: value })); setError(''); }} />
                <PasswordBox value={form.confirmPassword} placeholder="Confirm Password" showPassword={showPassword} setShowPassword={setShowPassword} onChangeText={value => { setForm(prev => ({ ...prev, confirmPassword: value })); setError(''); }} />
              </>
            ) : mode === 'forgot' ? (
              <InputBox icon="mail" value={email} placeholder="Registered Email Address" keyboardType="email-address" onChangeText={value => { setEmail(value); setError(''); }} />
            ) : (
              <>
                <InputBox icon="mail" value={email} placeholder="Email Address" keyboardType="email-address" onChangeText={value => { setEmail(value); setError(''); }} />
                <PasswordBox value={password} placeholder="Password" showPassword={showPassword} setShowPassword={setShowPassword} onChangeText={value => { setPassword(value); setError(''); }} />
                <View style={styles.rememberRow}>
                  <TouchableOpacity style={styles.rememberLeft} onPress={() => setRememberMe(!rememberMe)} activeOpacity={0.85}>
                    <View style={[styles.checkbox, rememberMe && styles.checkboxActive]}>
                      {rememberMe ? <Ionicons name="checkmark" size={16} color={COLORS.white} /> : null}
                    </View>
                    <Text style={styles.rememberText}>Remember me</Text>
                  </TouchableOpacity>
                  <TouchableOpacity activeOpacity={0.8} onPress={() => { setError(''); setMode('forgot'); }}>
                    <Text style={styles.forgotText}>Forgot password?</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}

            <TouchableOpacity activeOpacity={0.9} style={[styles.primaryButton, loading && styles.primaryButtonDisabled]} onPress={submit} disabled={loading}>
              <Text style={styles.primaryButtonText}>{loading ? 'Please wait...' : screenCopy.button}</Text>
            </TouchableOpacity>

            {mode === 'login' ? (
              <View style={styles.footerSwitchRow}>
                <Text style={styles.switchMuted}>Don&apos;t have account?</Text>
                <TouchableOpacity onPress={() => { setError(''); setMode('signup'); }}>
                  <Text style={styles.switchAction}> Sign up</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.footerSwitchRow}>
                <Text style={styles.switchMuted}>{mode === 'signup' ? 'Already registered?' : 'Remembered password?'}</Text>
                <TouchableOpacity onPress={() => { setError(''); setMode('login'); }}>
                  <Text style={styles.switchAction}> Sign in</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
}

function InputBox({ icon, value, onChangeText, placeholder, keyboardType = 'default' }) {
  return (
    <View style={styles.inputWrap}>
      <Feather name={icon} size={22} color={COLORS.subText} style={styles.inputIcon} />
      <TextInput value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor="#8D97A8" keyboardType={keyboardType} autoCapitalize="none" autoCorrect={false} style={styles.input} />
    </View>
  );
}

function PasswordBox({ value, onChangeText, placeholder, showPassword, setShowPassword }) {
  return (
    <View style={styles.inputWrap}>
      <Feather name="lock" size={22} color={COLORS.subText} style={styles.inputIcon} />
      <TextInput value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor="#8D97A8" secureTextEntry={!showPassword} autoCapitalize="none" autoCorrect={false} style={styles.input} />
      <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeBtn} activeOpacity={0.75}>
        <Ionicons name={showPassword ? 'eye-outline' : 'eye-off-outline'} size={24} color={COLORS.subText} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: '#F9FCFE' },
  safeArea: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingTop: Platform.OS === 'android' ? 30 : 18, paddingBottom: 30 },
  logoSection: { alignItems: 'center', marginTop: 10 },
  logo: { width: 120, height: 90, marginBottom: 6 },
  tagLineRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 4 },
  tagLine: { width: 55, height: 1, backgroundColor: '#C5A25B', marginHorizontal: 10 },
  brandTag: { fontSize: 14, color: '#C5A25B', fontWeight: '500', letterSpacing: 2 },
  headerSection: { alignItems: 'center', marginTop: 22, marginBottom: 18 },
  heading: { fontSize: 22, fontWeight: '800', color: COLORS.navy, textAlign: 'center' },
  subHeading: { marginTop: 8, fontSize: 14, color: COLORS.subText, textAlign: 'center' },
  bannerCard: { borderRadius: 24, overflow: 'hidden', backgroundColor: COLORS.white, elevation: 6, marginBottom: 22 },
  bannerImage: { width: '100%', height: 180 },
  formCard: { backgroundColor: COLORS.card, borderRadius: 24, padding: 16, borderWidth: 1, borderColor: COLORS.border, elevation: 4 },
  selectedPortalBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.white, borderRadius: 22, padding: 14, borderWidth: 1, borderColor: COLORS.border, marginBottom: 14 },
  selectedPortalIcon: { width: 50, height: 50, borderRadius: 25, backgroundColor: COLORS.lightBlue, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  selectedPortalTitle: { fontSize: 16, fontWeight: '800', color: COLORS.navy },
  selectedPortalSub: { marginTop: 4, fontSize: 12.5, color: COLORS.subText },
  errorBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.redSoft, borderColor: '#FFAAA4', borderWidth: 1, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 11, marginBottom: 12 },
  errorText: { flex: 1, marginLeft: 8, color: COLORS.red, fontWeight: '700', fontSize: 12.5 },
  inputWrap: { minHeight: 62, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border, backgroundColor: COLORS.white, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, marginBottom: 14 },
  inputIcon: { marginRight: 12 },
  input: { flex: 1, fontSize: 15.5, color: COLORS.text, fontWeight: '600', paddingVertical: 12 },
  eyeBtn: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  rememberRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 },
  rememberLeft: { flexDirection: 'row', alignItems: 'center' },
  checkbox: { width: 26, height: 26, borderRadius: 8, borderWidth: 1, borderColor: COLORS.border, backgroundColor: COLORS.white, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  checkboxActive: { backgroundColor: COLORS.blue, borderColor: COLORS.blue },
  rememberText: { fontSize: 13, color: COLORS.text, fontWeight: '600' },
  forgotText: { fontSize: 13, color: COLORS.blue, fontWeight: '800' },
  primaryButton: { minHeight: 64, borderRadius: 18, backgroundColor: '#133B95', alignItems: 'center', justifyContent: 'center', marginTop: 2 },
  primaryButtonDisabled: { opacity: 0.7 },
  primaryButtonText: { color: COLORS.white, fontSize: 16, fontWeight: '900' },
  footerSwitchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 18, marginBottom: 4 },
  switchMuted: { fontSize: 14, color: COLORS.subText, fontWeight: '600' },
  switchAction: { fontSize: 14, color: COLORS.blue, fontWeight: '900' },
});
