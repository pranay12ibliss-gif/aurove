import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import employeeApi from '../src/api/employeeApi';
import projectApi from '../src/api/projectApi';
import propertyApi from '../src/api/propertyApi';
import bookingApi from '../src/api/bookingApi';
import siteVisitApi from '../src/api/siteVisitApi';
import paymentApi from '../src/api/paymentApi';
import complaintApi from '../src/api/complaintApi';
import notificationApi from '../src/api/notificationApi';
import documentApi from '../src/api/documentApi';
import leaveApi from '../src/api/leaveApi';
import { mapEmployeeToBackend, mapVentureToProject, mapUnitToProperty, mapBookingToBackend } from '../src/api/backendMappers';

const AppContext = createContext(null);

const APP_STATE_KEY = 'AUROV_APP_CONTEXT_STATE_V4';

const BRIDGE_KEYS = {
  customers: ['AUROV_CUSTOMERS', 'CUSTOMERS', 'CUSTOMER_PROFILES'],
  managers: ['AUROV_MANAGERS', 'MANAGERS', 'ROLE_MANAGERS'],
  messages: ['AUROV_MESSAGES', 'MESSAGES', 'CUSTOMER_MESSAGES', 'OPERATIONS_MESSAGES'],
  employees: [
    'AUROV_EMPLOYEES',
    'EMPLOYEES',
    'ADMIN_EMPLOYEES',
    'HR_EMPLOYEES',
    'OPERATION_EMPLOYEES',
    'MM_EXECUTIVES',
    'SM_EXECUTIVES',
    'TM_EXECUTIVES',
  ],
  ventures: [
    'AUROV_VENTURES',
    'OPERATION_VENTURES',
    'CUSTOMER_VENTURES',
    'VENTURES',
  ],
  units: ['AUROV_UNITS', 'OPERATION_UNITS', 'CUSTOMER_UNITS', 'UNITS'],
  bookings: [
    'AUROV_BOOKINGS',
    'BOOKINGS',
    'ALL_BOOKINGS',
    'CUSTOMER_BOOKINGS',
    'CUSTOMER_BOOKING_REQUESTS',
    'MM_BOOKINGS',
    'MM_BOOKING_REQUESTS',
    'MARKETING_MANAGER_BOOKINGS',
    'OPERATIONS_BOOKINGS',
    'OH_BOOKING_REQUESTS',
  ],
  visits: [
    'AUROV_SITE_VISITS',
    'SITE_VISITS',
    'SITE_VISIT_REQUESTS',
    'BOOK_SITE_VISITS',
    'CUSTOMER_SITE_VISITS',
    'MM_SITE_VISITS',
    'MM_VISITS',
    'MM_VISIT_REQUESTS',
    'MARKETING_MANAGER_VISITS',
    'OPERATIONS_SITE_VISITS',
    'OH_SITE_VISIT_REQUESTS',
  ],
  payments: ['AUROV_PAYMENTS', 'PAYMENTS', 'CUSTOMER_PAYMENTS', 'FINANCE_PAYMENTS'],
  assignments: [
    'MM_PDF_WORK_ASSIGNMENTS',
    'SM_PDF_WORK_ASSIGNMENTS',
    'TM_PDF_WORK_ASSIGNMENTS',
    'ME_PDF_WORK_ASSIGNMENTS',
    'SE_PDF_WORK_ASSIGNMENTS',
    'TE_PDF_WORK_ASSIGNMENTS',
  ],
  submissions: [
    'ME_SUBMITTED_COMPLETED_WORKS',
    'SE_SUBMITTED_COMPLETED_WORKS',
    'TE_SUBMITTED_COMPLETED_WORKS',
    'MM_DAILY_EMPLOYEE_PDF_UPLOADS',
    'SM_DAILY_EMPLOYEE_PDF_UPLOADS',
    'TM_DAILY_EMPLOYEE_PDF_UPLOADS',
  ],
  reports: [
    'OPERATIONS_ALL_REPORTS',
    'ADMIN_MONTHLY_REPORTS',
    'ADMIN_MARKETING_MONTHLY_REPORTS',
    'MM_MONTHLY_REPORTS_TO_ADMIN',
    'SM_MONTHLY_REPORTS_TO_ADMIN',
    'TM_MONTHLY_REPORTS_TO_ADMIN',
  ],
  salesReports: [
    'SALES_MANAGER_UPLOADED_REPORTS',
    'SM_UPLOADED_REPORTS',
    'AUR_OV_SALES_MANAGER_REPORTS',
    'AUR_OV_SALES_PDF_REPORTS',
  ],
  marketingReports: [
    'MARKETING_MANAGER_UPLOADED_REPORTS',
    'MM_UPLOADED_REPORTS',
    'AUR_OV_MARKETING_MANAGER_REPORTS',
    'AUR_OV_MARKETING_PDF_REPORTS',
  ],
  crmReports: [
    'TELECALLER_MANAGER_UPLOADED_REPORTS',
    'TCM_UPLOADED_REPORTS',
    'AUR_OV_TCM_PDF_REPORTS',
    'AUR_OV_TELECALLER_MANAGER_REPORTS',
  ],
  attendance: ['AUROV_ATTENDANCE', 'HR_ATTENDANCE', 'HRMS_ATTENDANCE', 'EMPLOYEE_ATTENDANCE'],
  payroll: ['AUROV_PAYROLL', 'HR_PAYROLL', 'FINANCE_PAYROLL', 'EMPLOYEE_PAYROLL'],
  financeReports: ['AUROV_FINANCE_REPORTS', 'FINANCE_REPORTS', 'OPERATIONS_FINANCE_REPORTS'],
  leaves: [
    'ME_EXECUTIVE_LEAVE_REQUESTS',
    'SE_EXECUTIVE_LEAVE_REQUESTS',
    'TE_EXECUTIVE_LEAVE_REQUESTS',
    'MM_EXECUTIVE_LEAVE_REQUESTS',
    'SM_EXECUTIVE_LEAVE_REQUESTS',
    'TM_EXECUTIVE_LEAVE_REQUESTS',
    'ADMIN_EXECUTIVE_LEAVE_REQUESTS',
    'OPERATIONS_LEAVE_REQUESTS',
  ],
  issues: [
    'ME_EXECUTIVE_ISSUES',
    'SE_EXECUTIVE_ISSUES',
    'TE_EXECUTIVE_ISSUES',
    'MM_EXECUTIVE_ISSUES',
    'SM_EXECUTIVE_ISSUES',
    'TM_EXECUTIVE_ISSUES',
    'ADMIN_EXECUTIVE_ISSUES',
    'OPERATIONS_ISSUES',
    'OH_ISSUES',
  ],
  notifications: [
    'AUROV_NOTIFICATIONS',
    'OPERATIONS_NOTIFICATIONS',
    'OH_NOTIFICATIONS',
    'ADMIN_NOTIFICATIONS',
    'MM_MANAGER_NOTIFICATIONS',
    'SM_MANAGER_NOTIFICATIONS',
    'TM_MANAGER_NOTIFICATIONS',
    'MM_EXECUTIVE_NOTIFICATIONS',
    'SM_EXECUTIVE_NOTIFICATIONS',
    'TM_EXECUTIVE_NOTIFICATIONS',
    'CUSTOMER_NOTIFICATIONS',
  ],
  supportTickets: ['AUROV_SUPPORT_TICKETS', 'MM_SUPPORT_REQUESTS', 'CUSTOMER_SUPPORT_TICKETS'],
  documents: ['AUROV_BOOKING_DOCUMENTS', 'BOOKING_DOCUMENTS'],
  savedDocuments: ['AUROV_SAVED_DOCUMENTS', 'SAVED_DOCUMENTS'],
  wishlist: ['AUROV_WISHLIST', 'CUSTOMER_WISHLIST'],
  currentUser: [
    'ME_CURRENT_USER',
    'CURRENT_USER',
    'LOGGED_IN_EMPLOYEE',
    'AUTH_EMPLOYEE',
    'MM_LOGGED_EMPLOYEE',
    'STAFF_USER',
    'EMPLOYEE_PROFILE',
    'AUTH_USER',
    'STAFF_AUTH',
    'EMPLOYEE_AUTH',
  ],
};

const EMPTY_STATE = {
  hydrated: false,
  auth: { role: null, user: null, isLoggedIn: false },
  profiles: {
    admin: emptyProfile('Admin'),
    customer: emptyProfile('Customer'),
    employee: emptyProfile('Employee'),
    marketingManager: emptyProfile('Marketing Manager'),
    operationsHead: emptyProfile('Operations Head'),
  },
  ventures: [],
  allUnits: [],
  customers: [],
  employees: [],
  managers: [],
  unitAssignments: [],
  bookings: [],
  siteVisits: [],
  payments: [],
  workAssignments: [],
  submittedWorks: [],
  dailyUploads: [],
  reports: [],
  attendanceRecords: [],
  payrollRecords: [],
  financeReports: [],
  documents: [],
  savedDocuments: [],
  wishlist: [],
  notifications: [],
  leaveRequests: [],
  issueRequests: [],
  supportTickets: [],
  messages: [],
  campaigns: [],
  leads: [],
  settings: {},
};

function emptyProfile(role) {
  return {
    id: '',
    employeeId: '',
    name: '',
    phone: '',
    mobile: '',
    email: '',
    role,
    department: '',
    designation: '',
    branch: '',
    avatar: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  };
}

function nowISO() {
  return new Date().toISOString();
}

function todayKey() {
  return nowISO().slice(0, 10);
}

function makeId(prefix) {
  const random = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `${prefix}-${Date.now()}-${random}`;
}

function makeEmployeeId(role = 'EMP') {
  const code = cleanText(role, 'EMP')
    .replace(/[^A-Za-z]/g, '')
    .slice(0, 3)
    .toUpperCase() || 'EMP';
  return `${code}-${Date.now().toString().slice(-6)}`;
}

function makeEmployeePassword(phone = '') {
  const last4 = String(phone || '').replace(/\D/g, '').slice(-4);
  return `${last4 || Math.floor(1000 + Math.random() * 9000)}`;
}

function cleanText(value, fallback = '') {
  if (value === undefined || value === null) return fallback;
  const text = String(value).trim();
  return text || fallback;
}

function normalizeSearchText(value = '') {
  return cleanText(value).toLowerCase().replace(/\s+/g, ' ');
}

function isNumericId(value) {
  return /^\d+$/.test(String(value || '').trim());
}

function toBackendStatus(status = '', fallback = 'ADMIN_REVIEW') {
  const text = normalizeSearchText(status).replace(/[^a-z0-9]+/g, '_').toUpperCase();
  if (!text) return fallback;
  if (text.includes('CONFIRM')) return 'CONFIRMED';
  if (text.includes('VERIFY')) return 'PAYMENT_VERIFIED';
  if (text.includes('PAYMENT') && text.includes('PENDING')) return 'PAYMENT_PENDING';
  if (text.includes('REJECT')) return 'REJECTED';
  if (text.includes('CANCEL')) return 'CANCELLED';
  if (text.includes('PENDING') || text.includes('REVIEW') || text.includes('APPROV')) return fallback;
  return ['PENDING','ADMIN_REVIEW','PAYMENT_PENDING','PAYMENT_VERIFIED','CONFIRMED','REJECTED','CANCELLED'].includes(text) ? text : fallback;
}

function toBackendVisitStatus(status = '', fallback = 'PENDING') {
  const text = normalizeSearchText(status).replace(/[^a-z0-9]+/g, '_').toUpperCase();
  if (text.includes('APPROV')) return 'APPROVED';
  if (text.includes('COMPLET')) return 'COMPLETED';
  if (text.includes('REJECT')) return 'REJECTED';
  if (text.includes('CANCEL')) return 'CANCELLED';
  return ['PENDING','APPROVED','COMPLETED','REJECTED','CANCELLED'].includes(text) ? text : fallback;
}

function backendProjectToVenture(project = {}, fallback = {}) {
  return normalizeVenture({
    ...fallback,
    ...project,
    id: String(project.id || fallback.id || fallback.ventureId || makeId('VENTURE')),
    ventureId: String(project.id || fallback.ventureId || fallback.id || ''),
    projectId: String(project.id || fallback.projectId || ''),
    title: project.name || fallback.title || fallback.name,
    ventureName: project.name || fallback.ventureName || fallback.title,
    location: project.location || fallback.location,
    address: project.address || fallback.address,
    layoutImage: project.layoutImageUrl || fallback.layoutImage,
    layoutUri: project.layoutImageUrl || fallback.layoutUri,
    status: project.status || fallback.status || 'Active',
  });
}

function backendPropertyToUnit(property = {}, fallback = {}) {
  return normalizeUnit({
    ...fallback,
    ...property,
    id: String(property.id || fallback.id || fallback.unitId || makeId('UNIT')),
    unitId: String(property.id || fallback.unitId || fallback.id || ''),
    propertyId: String(property.id || fallback.propertyId || ''),
    ventureId: String(property.projectId || fallback.ventureId || fallback.projectId || ''),
    projectId: String(property.projectId || fallback.projectId || fallback.ventureId || ''),
    unitType: property.propertyType || fallback.unitType,
    unitNumber: property.unitNumber || fallback.unitNumber,
    price: property.price || fallback.price,
    status: property.status || fallback.status,
    x: property.layoutX ?? fallback.x,
    y: property.layoutY ?? fallback.y,
    w: property.layoutWidth ?? fallback.w,
    h: property.layoutHeight ?? fallback.h,
  });
}

function backendBookingToLocal(booking = {}, fallback = {}) {
  return normalizeBooking({
    ...fallback,
    ...booking,
    id: String(booking.id || fallback.id || fallback.bookingId || makeId('BOOKING')),
    bookingId: booking.bookingNumber || String(booking.id || fallback.bookingId || ''),
    requestId: booking.bookingNumber || fallback.requestId,
    customerId: String(booking.customerId || fallback.customerId || ''),
    customerName: booking.customerName || fallback.customerName,
    email: booking.customerEmail || fallback.email,
    phone: booking.customerPhone || fallback.phone,
    ventureId: String(booking.projectId || fallback.ventureId || fallback.projectId || ''),
    projectId: String(booking.projectId || fallback.projectId || fallback.ventureId || ''),
    ventureName: booking.projectName || fallback.ventureName,
    projectName: booking.projectName || fallback.projectName,
    unitId: String(booking.propertyId || fallback.unitId || fallback.propertyId || ''),
    propertyId: String(booking.propertyId || fallback.propertyId || fallback.unitId || ''),
    unitNumber: booking.unitNumber || fallback.unitNumber,
    bookingAmount: booking.bookingAmount || fallback.bookingAmount,
    status: booking.status || fallback.status,
    bookingStatus: booking.status || fallback.bookingStatus,
    bookingDate: booking.bookingDate || fallback.bookingDate,
  });
}

function backendVisitToLocal(visit = {}, fallback = {}) {
  return normalizeSiteVisit({
    ...fallback,
    ...visit,
    id: String(visit.id || fallback.id || fallback.visitId || makeId('VISIT')),
    visitId: String(visit.id || fallback.visitId || ''),
    customerId: String(visit.customerId || fallback.customerId || ''),
    customerName: visit.customerName || fallback.customerName,
    ventureId: String(visit.projectId || fallback.ventureId || fallback.projectId || ''),
    projectId: String(visit.projectId || fallback.projectId || fallback.ventureId || ''),
    ventureName: visit.projectName || fallback.ventureName,
    projectName: visit.projectName || fallback.projectName,
    unitId: String(visit.propertyId || fallback.unitId || fallback.propertyId || ''),
    unitNumber: visit.unitNumber || fallback.unitNumber,
    status: visit.status || fallback.status,
  });
}

function toArray(value) {
  if (!value) return [];
  if (Array.isArray(value)) return value.filter(Boolean);
  if (typeof value === 'string') {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) return parsed.filter(Boolean);
    } catch (error) {
      // plain URL string
    }
  }
  return [value].filter(Boolean);
}

function safeParse(raw, fallback) {
  try {
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (error) {
    return fallback;
  }
}

function extractArrayPayload(parsed) {
  if (Array.isArray(parsed)) return parsed;
  if (!parsed || typeof parsed !== 'object') return [];

  const possibleArrays = [
    parsed.items,
    parsed.data,
    parsed.records,
    parsed.rows,
    parsed.employees,
    parsed.executives,
    parsed.staff,
    parsed.users,
    parsed.ventures,
    parsed.projects,
    parsed.units,
    parsed.bookings,
    parsed.visits,
    parsed.siteVisits,
    parsed.requests,
    parsed.payments,
    parsed.assignments,
    parsed.tasks,
    parsed.work,
    parsed.uploads,
    parsed.dailyUploads,
    parsed.submissions,
    parsed.reports,
    parsed.attendance,
    parsed.attendanceRecords,
    parsed.payroll,
    parsed.payrollRecords,
    parsed.financeReports,
    parsed.documents,
    parsed.savedDocuments,
    parsed.notifications,
    parsed.leaves,
    parsed.leaveRequests,
    parsed.issues,
    parsed.issueRequests,
    parsed.tickets,
    parsed.supportTickets,
    parsed.wishlist,
  ].filter(Array.isArray);

  if (!possibleArrays.length) return [];
  return possibleArrays.sort((a, b) => b.length - a.length)[0];
}

async function readJsonArray(key) {
  const raw = await AsyncStorage.getItem(key);
  const parsed = safeParse(raw, []);
  const rows = extractArrayPayload(parsed);
  return Array.isArray(rows) ? rows : [];
}

async function readManyArrays(keys = []) {
  const uniqueKeys = Array.from(new Set(keys));
  const entries = await AsyncStorage.multiGet(uniqueKeys);
  const rows = [];

  entries.forEach(([key, raw]) => {
    const parsed = safeParse(raw, []);
    const array = extractArrayPayload(parsed);
    array.forEach((item, index) => rows.push({ ...item, sourceKey: key, sourceIndex: index }));
  });

  return rows;
}

async function writeJsonArray(key, rows) {
  await AsyncStorage.setItem(key, JSON.stringify(Array.isArray(rows) ? rows : []));
}

async function writeManyArrays(keys = [], rows = []) {
  const entries = Array.from(new Set(keys)).map(key => [key, JSON.stringify(rows)]);
  if (entries.length) await AsyncStorage.multiSet(entries);
}

async function upsertBridgeRows(keys, row, getKey) {
  const uniqueKeys = Array.from(new Set(keys));
  await Promise.all(
    uniqueKeys.map(async key => {
      const oldRows = await readJsonArray(key);
      const rowKey = getKey(row);
      const nextRows = [row, ...oldRows.filter(item => getKey(item) !== rowKey)];
      await writeJsonArray(key, nextRows);
    })
  );
}

async function updateBridgeRows(keys, matcher, updater) {
  const uniqueKeys = Array.from(new Set(keys));
  await Promise.all(
    uniqueKeys.map(async key => {
      const oldRows = await readJsonArray(key);
      await writeJsonArray(key, oldRows.map(item => (matcher(item) ? updater(item) : item)));
    })
  );
}

function upsert(list, row, getKey) {
  const key = getKey(row);
  return [row, ...toArray(list).filter(item => getKey(item) !== key)];
}

function updateRows(list, matcher, updater) {
  return toArray(list).map(item => (matcher(item) ? updater(item) : item));
}

function mergeUnique(rows, getKey) {
  const map = new Map();
  toArray(rows).forEach(row => {
    const key = getKey(row);
    if (!map.has(key)) map.set(key, row);
  });

  return Array.from(map.values()).sort((a, b) => {
    const aTime = new Date(a.updatedAt || a.createdAt || a.uploadedAt || a.submittedAt || 0).getTime();
    const bTime = new Date(b.updatedAt || b.createdAt || b.uploadedAt || b.submittedAt || 0).getTime();
    return bTime - aTime;
  });
}

function detectRole(employee = {}) {
  const text = normalizeSearchText(
    [employee.role, employee.department, employee.designation, employee.employeeRole, employee.jobRole, employee.type]
      .filter(Boolean)
      .join(' ')
  );

  if (text.includes('managing director') || text === 'md') return 'Managing Director';
  if (text.includes('operations head') || text.includes('operation head') || text.includes('operational head')) return 'Operations Head';
  if (text.includes('department manager')) return 'Department Manager';
  if (text.includes('accounts') || text.includes('finance')) return 'Accounts & Finance';
  if (text.includes('hr') || text.includes('human resource') || text.includes('administration')) return 'HR & Administration';
  if (text.includes('marketing manager') || (text.includes('marketing') && text.includes('manager'))) return 'Marketing Manager';
  if (text.includes('marketing executive') || (text.includes('marketing') && text.includes('executive'))) return 'Marketing Executive';
  if (text.includes('sales manager') || (text.includes('sales') && text.includes('manager'))) return 'Sales Manager';
  if (text.includes('sales executive') || (text.includes('sales') && text.includes('executive'))) return 'Sales Executive';
  if (text.includes('crm manager') || text.includes('telecaller manager') || text.includes('tele caller manager') || (text.includes('crm') && text.includes('manager')) || (text.includes('tele') && text.includes('manager'))) return 'CRM Manager';
  if (text.includes('crm executive') || text.includes('telecaller executive') || text.includes('tele caller executive') || text.includes('telecaller') || text.includes('tele caller') || (text.includes('crm') && text.includes('executive'))) return 'CRM Executive';

  return cleanText(employee.role || employee.designation || employee.department, 'Employee');
}

function getDepartmentFromRole(role = '') {
  const text = normalizeSearchText(role);
  if (text.includes('sales')) return 'Sales';
  if (text.includes('crm') || text.includes('tele')) return 'CRM';
  if (text.includes('marketing')) return 'Marketing';
  if (text.includes('hr') || text.includes('administration')) return 'HR & Administration';
  if (text.includes('accounts') || text.includes('finance')) return 'Accounts & Finance';
  if (text.includes('operations')) return 'Operations';
  if (text.includes('department')) return 'Department Management';
  return cleanText(role, 'General');
}

function normalizeEmployee(employee = {}) {
  const role = detectRole(employee);
  const id = cleanText(
    employee.employeeId || employee.id || employee.executiveId || employee.staffId || employee.loginId,
    makeEmployeeId(role)
  );
  const phone = cleanText(employee.phone || employee.mobile, '');
  const name = cleanText(employee.name || employee.employeeName || employee.fullName || employee.executiveName, role);
  const password = cleanText(employee.password || employee.employeePassword || employee.pin, makeEmployeePassword(phone));

  return {
    ...employee,
    id,
    employeeId: cleanText(employee.employeeId || employee.id || employee.executiveId || employee.staffId, id),
    executiveId: cleanText(employee.executiveId || employee.employeeId || employee.id, id),
    staffId: cleanText(employee.staffId || employee.employeeId || employee.id, id),
    loginId: cleanText(employee.loginId || employee.employeeId || employee.id, id),
    password,
    employeePassword: password,
    pin: password,
    name,
    employeeName: cleanText(employee.employeeName || employee.name || employee.fullName || employee.executiveName, name),
    executiveName: cleanText(employee.executiveName || employee.employeeName || employee.name, name),
    phone,
    mobile: cleanText(employee.mobile || employee.phone, phone),
    email: cleanText(employee.email, ''),
    role,
    department: cleanText(employee.department, getDepartmentFromRole(role)),
    designation: cleanText(employee.designation || role, role),
    branch: cleanText(employee.branch, 'Hyderabad'),
    status: employee.active === false ? 'Inactive' : cleanText(employee.status, 'Active'),
    active: employee.active !== false && normalizeSearchText(employee.status || 'Active') !== 'inactive',
    permissions: employee.permissions || employee.accessPermissions || {},
    accessPermissions: employee.accessPermissions || employee.permissions || {},
    avatar: employee.avatar || employee.photo || '',
    photo: employee.photo || employee.avatar || '',
    documents: toArray(employee.documents),
    createdAt: employee.createdAt || nowISO(),
    updatedAt: nowISO(),
  };
}

function getEmployeeKey(employee = {}) {
  return cleanText(employee.employeeId || employee.id || employee.executiveId || employee.staffId || employee.email || employee.phone, makeId('EMP'));
}

function loginValues(employee = {}) {
  return [employee.loginId, employee.employeeId, employee.id, employee.executiveId, employee.staffId, employee.email, employee.phone, employee.mobile]
    .filter(Boolean)
    .map(normalizeSearchText);
}

function normalizePriority(priority) {
  const value = normalizeSearchText(priority);
  if (value.includes('urgent')) return 'Urgent';
  if (value.includes('high')) return 'High';
  if (value.includes('low')) return 'Low';
  return 'Medium';
}

function normalizeVenture(venture = {}) {
  const id = cleanText(venture.id || venture.ventureId || venture.projectId, makeId('VENTURE'));
  const title = cleanText(venture.title || venture.name || venture.ventureName || venture.projectName, 'New Venture');
  const units = toArray(venture.units).map(unit => normalizeUnit({ ...unit, ventureId: id, ventureName: title }));

  return {
    ...venture,
    id,
    ventureId: cleanText(venture.ventureId || id, id),
    projectId: cleanText(venture.projectId || id, id),
    title,
    name: cleanText(venture.name || title, title),
    ventureName: cleanText(venture.ventureName || title, title),
    projectName: cleanText(venture.projectName || title, title),
    location: cleanText(venture.location || venture.address, ''),
    status: cleanText(venture.status, 'Active'),
    active: venture.active !== false && normalizeSearchText(venture.status || 'Active') !== 'inactive',
    images: toArray(venture.images || venture.galleryImages),
    galleryImages: toArray(venture.galleryImages || venture.images),
    layoutImage: venture.layoutImage || venture.layoutUri || venture.masterLayout || '',
    units,
    createdAt: venture.createdAt || nowISO(),
    updatedAt: nowISO(),
  };
}

function getVentureKey(venture = {}) {
  return cleanText(venture.id || venture.ventureId || venture.projectId, makeId('VENTURE'));
}

function normalizeUnit(unit = {}) {
  const id = cleanText(unit.id || unit.unitId || unit.plotId || unit.flatId || unit.villaId, makeId('UNIT'));
  const unitNumber = cleanText(unit.unitNumber || unit.unitNo || unit.plotNumber || unit.flatNumber || unit.villaNumber || unit.number, id);

  return {
    ...unit,
    id,
    unitId: cleanText(unit.unitId || id, id),
    plotId: cleanText(unit.plotId || id, id),
    flatId: cleanText(unit.flatId || id, id),
    villaId: cleanText(unit.villaId || id, id),
    ventureId: cleanText(unit.ventureId || unit.projectId, ''),
    projectId: cleanText(unit.projectId || unit.ventureId, ''),
    ventureName: cleanText(unit.ventureName || unit.projectName, ''),
    unitNumber,
    unitNo: cleanText(unit.unitNo || unitNumber, unitNumber),
    number: cleanText(unit.number || unitNumber, unitNumber),
    unitType: cleanText(unit.unitType || unit.type || unit.category, 'Plot'),
    type: cleanText(unit.type || unit.unitType || unit.category, 'Plot'),
    area: cleanText(unit.area || unit.size, ''),
    facing: cleanText(unit.facing, ''),
    price: unit.price || unit.totalPropertyValue || unit.amount || 0,
    totalPropertyValue: unit.totalPropertyValue || unit.price || unit.amount || 0,
    status: cleanText(unit.status, 'Available'),
    images: toArray(unit.images),
    x: Number(unit.x ?? unit.box?.x ?? 0),
    y: Number(unit.y ?? unit.box?.y ?? 0),
    w: Number(unit.w ?? unit.width ?? unit.box?.w ?? 10),
    h: Number(unit.h ?? unit.height ?? unit.box?.h ?? 10),
    createdAt: unit.createdAt || nowISO(),
    updatedAt: nowISO(),
  };
}

function getUnitKey(unit = {}) {
  return cleanText(unit.id || unit.unitId || unit.plotId || unit.flatId || unit.villaId, makeId('UNIT'));
}

function normalizeBooking(booking = {}) {
  const id = cleanText(booking.id || booking.bookingId || booking.requestId || booking.reservationId, makeId('BOOKING'));
  const customer = booking.customer || {};
  const bookingAmountText = cleanText(booking.bookingAmount || booking.manualAmount || booking.amount || booking.paidAmount || booking.payableAmount, '');
  const bookingAmountNumber = Number(String(bookingAmountText).replace(/,/g, '').replace(/[^\d.]/g, '')) || 0;

  return {
    ...booking,
    id,
    bookingId: cleanText(booking.bookingId || id, id),
    requestId: cleanText(booking.requestId || id, id),
    reservationId: cleanText(booking.reservationId || id, id),
    customerId: cleanText(booking.customerId || booking.userId || customer.id, 'CUSTOMER-LOCAL'),
    customerName: cleanText(booking.customerName || booking.name || customer.name, 'Customer'),
    phone: cleanText(booking.phone || booking.mobile || booking.customerPhone || customer.phone || customer.mobile, ''),
    mobile: cleanText(booking.mobile || booking.phone || booking.customerPhone || customer.phone || customer.mobile, ''),
    email: cleanText(booking.email || booking.customerEmail || customer.email, ''),
    ventureId: cleanText(booking.ventureId || booking.projectId, ''),
    projectId: cleanText(booking.projectId || booking.ventureId, ''),
    ventureName: cleanText(booking.ventureName || booking.projectName || booking.project, ''),
    projectName: cleanText(booking.projectName || booking.ventureName || booking.project, ''),
    unitId: cleanText(booking.unitId || booking.plotId || booking.flatId || booking.villaId, ''),
    unitNumber: cleanText(booking.unitNumber || booking.unitNo || booking.plotNumber || booking.flatNumber || booking.villaNumber, ''),
    unitName: cleanText(booking.unitName || booking.unitTitle || booking.unitNumber, ''),
    status: cleanText(booking.status || booking.bookingStatus, 'PENDING_OH_REVIEW'),
    bookingStatus: cleanText(booking.bookingStatus || booking.status, 'PENDING_OH_REVIEW'),
    paymentStatus: cleanText(booking.paymentStatus, 'NOT_STARTED'),
    paymentMode: cleanText(booking.paymentMode || booking.mode || booking.paymentMethod, ''),
    mode: cleanText(booking.mode || booking.paymentMode || booking.paymentMethod, ''),
    paymentMethod: cleanText(booking.paymentMethod || booking.paymentMode || booking.mode, ''),
    transactionId: cleanText(booking.transactionId || booking.referenceNumber || booking.ref, ''),
    referenceNumber: cleanText(booking.referenceNumber || booking.transactionId || booking.ref, ''),
    remarks: cleanText(booking.remarks || booking.notes || booking.description, ''),
    notes: cleanText(booking.notes || booking.remarks || booking.description, ''),
    stage: cleanText(booking.stage || booking.bookingStage, 'Operations Head Review'),
    bookingStage: cleanText(booking.bookingStage || booking.stage, 'Operations Head Review'),
    bookingAmount: bookingAmountText,
    manualAmount: bookingAmountText,
    amount: bookingAmountText,
    payableAmount: bookingAmountNumber,
    tenPercentAmount: bookingAmountNumber || Number(booking.tenPercentAmount || booking.advanceAmount || 0),
    paidAmount: Number(booking.paidAmount || booking.amountPaid || bookingAmountNumber || 0),
    totalPropertyValue: Number(booking.totalPropertyValue || booking.totalAmount || booking.price || 0),
    dateTime: booking.dateTime || booking.createdAt || booking.bookingDate || nowISO(),
    source: cleanText(booking.source, 'customer'),
    createdAt: booking.createdAt || booking.bookingDate || nowISO(),
    bookingDate: booking.bookingDate || booking.createdAt || nowISO(),
    updatedAt: nowISO(),
  };
}

function getBookingKey(booking = {}) {
  return cleanText(booking.id || booking.bookingId || booking.requestId || booking.reservationId, makeId('BOOKING'));
}

function normalizeSiteVisit(visit = {}) {
  const id = cleanText(visit.id || visit.visitId || visit.siteVisitId || visit.requestId, makeId('VISIT'));
  const customer = visit.customer || {};

  return {
    ...visit,
    id,
    visitId: cleanText(visit.visitId || visit.siteVisitId || id, id),
    siteVisitId: cleanText(visit.siteVisitId || visit.visitId || id, id),
    requestId: cleanText(visit.requestId || id, id),
    customerId: cleanText(visit.customerId || visit.userId || customer.id, 'CUSTOMER-LOCAL'),
    customerName: cleanText(visit.customerName || visit.name || customer.name, 'Customer'),
    phone: cleanText(visit.phone || visit.mobile || visit.customerPhone || customer.phone || customer.mobile, ''),
    mobile: cleanText(visit.mobile || visit.phone || visit.customerPhone || customer.phone || customer.mobile, ''),
    email: cleanText(visit.email || visit.customerEmail || customer.email, ''),
    ventureId: cleanText(visit.ventureId || visit.projectId, ''),
    projectId: cleanText(visit.projectId || visit.ventureId, ''),
    ventureName: cleanText(visit.ventureName || visit.projectName || visit.project, ''),
    projectName: cleanText(visit.projectName || visit.ventureName || visit.project, ''),
    unitId: cleanText(visit.unitId, ''),
    unitNumber: cleanText(visit.unitNumber || visit.unitNo, ''),
    visitDate: cleanText(visit.visitDate || visit.scheduledDate || visit.date, todayKey()),
    scheduledDate: cleanText(visit.scheduledDate || visit.visitDate || visit.date, todayKey()),
    date: cleanText(visit.date || visit.visitDate || visit.scheduledDate, todayKey()),
    slot: cleanText(visit.slot || visit.timeSlot || visit.time, ''),
    timeSlot: cleanText(visit.timeSlot || visit.slot || visit.time, ''),
    status: cleanText(visit.status || visit.visitStatus, 'REQUESTED'),
    visitStatus: cleanText(visit.visitStatus || visit.status, 'REQUESTED'),
    source: cleanText(visit.source, 'customer'),
    createdAt: visit.createdAt || nowISO(),
    updatedAt: nowISO(),
  };
}

function getVisitKey(visit = {}) {
  return cleanText(visit.id || visit.visitId || visit.siteVisitId || visit.requestId, makeId('VISIT'));
}

function normalizePayment(payment = {}) {
  const id = cleanText(payment.id || payment.paymentId || payment.transactionId, makeId('PAY'));
  return {
    ...payment,
    id,
    paymentId: cleanText(payment.paymentId || id, id),
    bookingId: cleanText(payment.bookingId || payment.reservationId || payment.requestId, ''),
    customerId: cleanText(payment.customerId || payment.userId || payment.customer?.id, ''),
    customerName: cleanText(payment.customerName || payment.customer?.name || payment.name, 'Customer'),
    amount: Number(payment.amount || payment.paidAmount || payment.bookingAmount || 0),
    paidAmount: Number(payment.paidAmount || payment.amount || payment.bookingAmount || 0),
    mode: cleanText(payment.mode || payment.paymentMode || payment.paymentMethod, 'Manual'),
    paymentMode: cleanText(payment.paymentMode || payment.mode || payment.paymentMethod, 'Manual'),
    paymentMethod: cleanText(payment.paymentMethod || payment.paymentMode || payment.mode, 'Manual'),
    transactionId: cleanText(payment.transactionId || payment.referenceNumber || payment.ref, ''),
    referenceNumber: cleanText(payment.referenceNumber || payment.transactionId || payment.ref, ''),
    status: cleanText(payment.status || payment.paymentStatus, 'Pending'),
    paymentStatus: cleanText(payment.paymentStatus || payment.status, 'Pending'),
    paymentDate: payment.paymentDate || payment.createdAt || nowISO(),
    createdAt: payment.createdAt || payment.paymentDate || nowISO(),
    updatedAt: nowISO(),
  };
}

function getPaymentKey(payment = {}) {
  return cleanText(payment.id || payment.paymentId || payment.transactionId, makeId('PAY'));
}

function normalizeWorkAssignment(work = {}, employee = {}) {
  const id = cleanText(work.id || work.taskId || work.assignmentId || work.workId, makeId('TASK'));
  const employeeId = cleanText(work.assignedEmployeeId || work.employeeId || work.executiveId || work.assignedToId || employee.employeeId || employee.id, '');
  const employeeName = cleanText(work.assignedEmployeeName || work.employeeName || work.executiveName || work.assignedToName || employee.name || employee.employeeName, 'Employee');
  const title = cleanText(work.title || work.taskTitle || work.workTitle || work.name, 'Assigned PDF Work');
  const pdf = work.pdf && typeof work.pdf === 'object' ? work.pdf : null;
  const pdfUri = cleanText(work.pdfUri || work.fileUri || work.uri || work.assignedPdfUri || pdf?.uri || pdf?.fileUri || pdf?.url, '');
  const pdfName = cleanText(work.pdfName || work.fileName || work.documentName || work.pdfFileName || pdf?.name || pdf?.fileName || (typeof work.pdf === 'string' ? work.pdf : ''), pdfUri ? pdfUri.split('/').pop() : 'assigned-work.pdf');

  return {
    ...work,
    id,
    taskId: cleanText(work.taskId || id, id),
    assignmentId: cleanText(work.assignmentId || id, id),
    workId: cleanText(work.workId || id, id),
    title,
    taskTitle: cleanText(work.taskTitle || title, title),
    workTitle: cleanText(work.workTitle || title, title),
    description: cleanText(work.description || work.details || work.notes || work.remarks, ''),
    details: cleanText(work.details || work.description || work.notes || work.remarks, ''),
    category: cleanText(work.category, 'PDF Work'),
    priority: normalizePriority(work.priority),
    status: cleanText(work.status, 'Open'),
    reviewStatus: cleanText(work.reviewStatus, 'Pending'),
    assignedEmployeeId: employeeId,
    employeeId,
    executiveId: cleanText(work.executiveId || employeeId, employeeId),
    assignedEmployeeName: employeeName,
    employeeName,
    executiveName: cleanText(work.executiveName || employeeName, employeeName),
    employeeRole: cleanText(work.employeeRole || employee.role || work.role, 'Employee'),
    assignedBy: cleanText(work.assignedBy || work.managerName || work.createdBy, 'Manager'),
    managerRole: cleanText(work.managerRole || work.department, ''),
    due: cleanText(work.due || work.dueDate, ''),
    dueDate: cleanText(work.dueDate || work.due, ''),
    pdf: pdfName,
    pdfName,
    fileName: pdfName,
    pdfUri,
    fileUri: cleanText(work.fileUri || pdfUri, pdfUri),
    uri: cleanText(work.uri || pdfUri, pdfUri),
    size: work.size || work.fileSize || pdf?.size || 0,
    mimeType: cleanText(work.mimeType || pdf?.mimeType, 'application/pdf'),
    createdAt: work.createdAt || work.assignedAt || nowISO(),
    assignedAt: work.assignedAt || work.createdAt || nowISO(),
    updatedAt: nowISO(),
  };
}

function getWorkKey(work = {}) {
  return cleanText(work.id || work.taskId || work.assignmentId || work.workId, makeId('TASK'));
}

function normalizeSubmission(upload = {}) {
  const id = cleanText(upload.id || upload.uploadId || upload.submissionId || upload.fileId, makeId('SUB'));
  const submittedAt = upload.submittedAt || upload.uploadedAt || upload.createdAt || nowISO();
  const uri = cleanText(upload.uri || upload.fileUri || upload.pdfUri || upload.localUri || upload.documentUri || upload.path || upload.url, '');
  const fileName = cleanText(upload.fileName || upload.submittedFile || upload.name || upload.pdfName, uri ? uri.split('/').pop() : 'completed-work.pdf');

  return {
    ...upload,
    id,
    uploadId: cleanText(upload.uploadId || id, id),
    submissionId: cleanText(upload.submissionId || id, id),
    taskId: cleanText(upload.taskId || upload.assignmentId || upload.taskKey, ''),
    taskKey: cleanText(upload.taskKey || upload.taskId || upload.assignmentId, ''),
    employeeId: cleanText(upload.employeeId || upload.executiveId || upload.staffId, ''),
    executiveId: cleanText(upload.executiveId || upload.employeeId || upload.staffId, ''),
    employeeName: cleanText(upload.employeeName || upload.executiveName || upload.name, 'Employee'),
    executiveName: cleanText(upload.executiveName || upload.employeeName || upload.name, 'Employee'),
    employeeRole: cleanText(upload.employeeRole || upload.role, 'Employee'),
    title: cleanText(upload.title || upload.taskTitle || upload.workTitle, 'Completed Work'),
    remarks: cleanText(upload.remarks || upload.description || upload.notes, ''),
    fileName,
    submittedFile: cleanText(upload.submittedFile || fileName, fileName),
    fileSize: upload.fileSize || upload.size || 0,
    size: upload.size || upload.fileSize || 0,
    mimeType: cleanText(upload.mimeType || upload.type, 'application/pdf'),
    uri,
    fileUri: cleanText(upload.fileUri || uri, uri),
    pdfUri: cleanText(upload.pdfUri || uri, uri),
    dateKey: cleanText(upload.dateKey || upload.workDate || upload.selectedDate || submittedAt.slice(0, 10), submittedAt.slice(0, 10)),
    status: cleanText(upload.status, 'Uploaded'),
    reviewStatus: cleanText(upload.reviewStatus, 'Pending Review'),
    uploadedAt: upload.uploadedAt || submittedAt,
    submittedAt,
    createdAt: upload.createdAt || submittedAt,
    updatedAt: nowISO(),
  };
}

function getSubmissionKey(upload = {}) {
  return cleanText(upload.id || upload.submissionId || upload.uploadId || `${upload.taskId || ''}-${upload.employeeId || ''}-${upload.uri || ''}`, makeId('SUB'));
}

function normalizeLeaveRequest(leave = {}) {
  const id = cleanText(leave.id || leave.leaveId, makeId('LEAVE'));
  const fromDate = cleanText(leave.fromDate || leave.startDate || leave.date || leave.leaveFrom, todayKey());
  const toDate = cleanText(leave.toDate || leave.endDate || leave.leaveTo || fromDate, fromDate);
  return {
    ...leave,
    id,
    leaveId: cleanText(leave.leaveId || id, id),
    employeeId: cleanText(leave.employeeId || leave.executiveId || leave.staffId, ''),
    executiveId: cleanText(leave.executiveId || leave.employeeId || leave.staffId, ''),
    employeeName: cleanText(leave.employeeName || leave.executiveName || leave.name, 'Employee'),
    executiveName: cleanText(leave.executiveName || leave.employeeName || leave.name, 'Employee'),
    employeeRole: cleanText(leave.employeeRole || leave.role, 'Employee'),
    type: cleanText(leave.type || leave.leaveType, 'Casual Leave'),
    leaveType: cleanText(leave.leaveType || leave.type, 'Casual Leave'),
    reason: cleanText(leave.reason || leave.message || leave.description, ''),
    fromDate,
    toDate,
    dateKey: fromDate,
    period: cleanText(leave.period, `${fromDate} - ${toDate}`),
    days: cleanText(leave.days, ''),
    status: cleanText(leave.status, 'Pending'),
    managerRemarks: cleanText(leave.managerRemarks || leave.reviewRemarks, ''),
    createdAt: leave.createdAt || leave.requestedAt || nowISO(),
    requestedAt: leave.requestedAt || leave.createdAt || nowISO(),
    updatedAt: nowISO(),
  };
}

function getLeaveKey(leave = {}) {
  return cleanText(leave.id || leave.leaveId || `${leave.employeeId || ''}-${leave.createdAt || ''}`, makeId('LEAVE'));
}

function normalizeIssueRequest(issue = {}) {
  const id = cleanText(issue.id || issue.issueId, makeId('ISSUE'));
  const title = cleanText(issue.title || issue.subject || issue.issueTitle, 'Reported Issue');
  const message = cleanText(issue.message || issue.description || issue.details, '');
  return {
    ...issue,
    id,
    issueId: cleanText(issue.issueId || id, id),
    employeeId: cleanText(issue.employeeId || issue.executiveId || issue.staffId || issue.reportedById, ''),
    executiveId: cleanText(issue.executiveId || issue.employeeId || issue.staffId || issue.reportedById, ''),
    employeeName: cleanText(issue.employeeName || issue.executiveName || issue.reportedBy || issue.name, 'Employee'),
    executiveName: cleanText(issue.executiveName || issue.employeeName || issue.reportedBy || issue.name, 'Employee'),
    employeeRole: cleanText(issue.employeeRole || issue.role, 'Employee'),
    title,
    subject: cleanText(issue.subject || title, title),
    category: cleanText(issue.category || issue.type, 'Work Issue'),
    type: cleanText(issue.type || issue.category, 'Work Issue'),
    priority: normalizePriority(issue.priority),
    message,
    description: cleanText(issue.description || message, message),
    sendTo: cleanText(issue.sendTo || issue.sentTo, 'Operations Head'),
    sentTo: cleanText(issue.sentTo || issue.sendTo, 'Operations Head'),
    status: cleanText(issue.status, 'Open'),
    response: cleanText(issue.response || issue.managerResponse || issue.adminResponse || issue.ohResponse, ''),
    attachments: toArray(issue.attachments),
    createdAt: issue.createdAt || issue.reportedAt || nowISO(),
    reportedAt: issue.reportedAt || issue.createdAt || nowISO(),
    updatedAt: nowISO(),
  };
}

function getIssueKey(issue = {}) {
  return cleanText(issue.id || issue.issueId || `${issue.employeeId || ''}-${issue.createdAt || ''}`, makeId('ISSUE'));
}

function normalizeNotification(item = {}) {
  const id = cleanText(item.id || item.notificationId, makeId('NOTIF'));
  return {
    ...item,
    id,
    notificationId: cleanText(item.notificationId || id, id),
    role: cleanText(item.role || item.targetRole || item.toRole, ''),
    targetRole: cleanText(item.targetRole || item.role || item.toRole, ''),
    userId: cleanText(item.userId || item.employeeId || item.customerId, ''),
    title: cleanText(item.title, 'Notification'),
    message: cleanText(item.message || item.body || item.description, ''),
    category: cleanText(item.category || item.type, 'General'),
    relatedType: cleanText(item.relatedType, ''),
    relatedId: cleanText(item.relatedId, ''),
    route: cleanText(item.route, ''),
    icon: cleanText(item.icon, 'notifications-outline'),
    read: item.read === true,
    createdAt: item.createdAt || nowISO(),
  };
}

function getNotificationKey(item = {}) {
  return cleanText(item.id || item.notificationId, makeId('NOTIF'));
}

function normalizeReport(report = {}) {
  const id = cleanText(report.id || report.reportId || report.reportKey, makeId('REPORT'));
  const createdAt = report.createdAt || report.sentAt || report.uploadedAt || nowISO();
  const uri = cleanText(report.uri || report.fileUri || report.pdfUri || report.url || report.documentUri, '');
  const department = cleanText(report.department || report.system || report.reportSystem || report.sourceDepartment || report.sentBy, 'General');
  const systemText = normalizeSearchText(department);
  const system = systemText.includes('sales')
    ? 'sales'
    : systemText.includes('marketing')
      ? 'marketing'
      : systemText.includes('crm') || systemText.includes('tele')
        ? 'crm'
        : systemText.includes('hr')
          ? 'hrms'
          : systemText.includes('finance') || systemText.includes('account')
            ? 'finance'
            : cleanText(report.system, 'general').toLowerCase();

  return {
    ...report,
    id,
    reportId: cleanText(report.reportId || id, id),
    reportKey: cleanText(report.reportKey || id, id),
    system,
    department,
    title: cleanText(report.title || report.name || `${department} Report`, `${department} Report`),
    date: cleanText(report.date || report.reportDate || report.dateKey || createdAt.slice(0, 10), createdAt.slice(0, 10)),
    dateKey: cleanText(report.dateKey || report.reportDate || report.date || createdAt.slice(0, 10), createdAt.slice(0, 10)),
    reportDate: cleanText(report.reportDate || report.date || report.dateKey || createdAt.slice(0, 10), createdAt.slice(0, 10)),
    periodType: cleanText(report.periodType || report.period || report.type, 'monthly').toLowerCase(),
    uri,
    fileUri: cleanText(report.fileUri || uri, uri),
    pdfUri: cleanText(report.pdfUri || uri, uri),
    fileName: cleanText(report.fileName || report.name || report.pdfName, uri ? uri.split('/').pop() : 'report.pdf'),
    uploadedBy: cleanText(report.uploadedBy || report.sentBy || report.managerName, 'Manager'),
    sentBy: cleanText(report.sentBy || report.uploadedBy || report.managerName, 'Manager'),
    sentTo: cleanText(report.sentTo, 'Operations Head'),
    status: cleanText(report.status, 'Sent'),
    createdAt,
    sentAt: report.sentAt || createdAt,
    uploadedAt: report.uploadedAt || createdAt,
    updatedAt: nowISO(),
  };
}

function getReportKey(report = {}) {
  return cleanText(report.id || report.reportId || report.reportKey || `${report.system || ''}-${report.dateKey || report.date || ''}-${report.uri || report.fileName || ''}`, makeId('REPORT'));
}

function normalizeAttendance(row = {}) {
  const id = cleanText(row.id || row.attendanceId, makeId('ATT'));
  const dateKey = cleanText(row.dateKey || row.date || todayKey(), todayKey());
  return {
    ...row,
    id,
    attendanceId: cleanText(row.attendanceId || id, id),
    employeeId: cleanText(row.employeeId || row.staffId || row.executiveId, ''),
    employeeName: cleanText(row.employeeName || row.name || row.executiveName, 'Employee'),
    role: cleanText(row.role || row.employeeRole, 'Employee'),
    department: cleanText(row.department, getDepartmentFromRole(row.role || row.employeeRole)),
    date: dateKey,
    dateKey,
    status: cleanText(row.status, 'Present'),
    checkIn: cleanText(row.checkIn || row.inTime, ''),
    checkOut: cleanText(row.checkOut || row.outTime, ''),
    createdAt: row.createdAt || nowISO(),
    updatedAt: nowISO(),
  };
}

function getAttendanceKey(row = {}) {
  return cleanText(row.id || row.attendanceId || `${row.employeeId || ''}-${row.dateKey || row.date || ''}`, makeId('ATT'));
}

function normalizePayroll(row = {}) {
  const id = cleanText(row.id || row.payrollId, makeId('PAYROLL'));
  return {
    ...row,
    id,
    payrollId: cleanText(row.payrollId || id, id),
    employeeId: cleanText(row.employeeId || row.staffId || row.executiveId, ''),
    employeeName: cleanText(row.employeeName || row.name || row.executiveName, 'Employee'),
    role: cleanText(row.role || row.employeeRole, 'Employee'),
    department: cleanText(row.department, getDepartmentFromRole(row.role || row.employeeRole)),
    monthKey: cleanText(row.monthKey || row.month || todayKey().slice(0, 7), todayKey().slice(0, 7)),
    salary: Number(row.salary || row.amount || row.netPay || 0),
    amount: Number(row.amount || row.salary || row.netPay || 0),
    status: cleanText(row.status, 'Pending'),
    createdAt: row.createdAt || nowISO(),
    updatedAt: nowISO(),
  };
}

function getPayrollKey(row = {}) {
  return cleanText(row.id || row.payrollId || `${row.employeeId || ''}-${row.monthKey || row.month || ''}`, makeId('PAYROLL'));
}

function normalizeSupportTicket(ticket = {}) {
  const id = cleanText(ticket.id || ticket.ticketId, makeId('SUP'));
  return {
    ...ticket,
    id,
    ticketId: cleanText(ticket.ticketId || id, id),
    customerId: cleanText(ticket.customerId || ticket.userId, ''),
    customerName: cleanText(ticket.customerName || ticket.name, 'Customer'),
    subject: cleanText(ticket.subject || ticket.title, 'Support Request'),
    title: cleanText(ticket.title || ticket.subject, 'Support Request'),
    message: cleanText(ticket.message || ticket.description, ''),
    status: cleanText(ticket.status, 'Open'),
    createdAt: ticket.createdAt || nowISO(),
    updatedAt: nowISO(),
  };
}

function getSupportKey(ticket = {}) {
  return cleanText(ticket.id || ticket.ticketId, makeId('SUP'));
}

function reducer(state, action) {
  switch (action.type) {
    case 'HYDRATE':
      return { ...state, ...action.payload, hydrated: true };
    case 'SET_AUTH':
      return { ...state, auth: action.payload };
    case 'SET_PROFILE':
      return {
        ...state,
        profiles: {
          ...state.profiles,
          [action.payload.profileKey]: {
            ...(state.profiles[action.payload.profileKey] || {}),
            ...action.payload.profile,
            updatedAt: nowISO(),
          },
        },
      };
    case 'SET_COLLECTION':
      return { ...state, [action.payload.key]: action.payload.rows };
    case 'RESET_APP':
      return { ...EMPTY_STATE, hydrated: true };
    default:
      return state;
  }
}

async function buildHydratedState() {
  const savedState = safeParse(await AsyncStorage.getItem(APP_STATE_KEY), {});

  const [
    customers,
    managers,
    messages,
    employees,
    ventures,
    units,
    bookings,
    visits,
    payments,
    assignments,
    submissions,
    reports,
    salesReports,
    marketingReports,
    crmReports,
    attendance,
    payroll,
    financeReports,
    leaves,
    issues,
    notifications,
    supportTickets,
    documents,
    savedDocuments,
    wishlist,
  ] = await Promise.all([
    readManyArrays(BRIDGE_KEYS.customers),
    readManyArrays(BRIDGE_KEYS.managers),
    readManyArrays(BRIDGE_KEYS.messages),
    readManyArrays(BRIDGE_KEYS.employees),
    readManyArrays(BRIDGE_KEYS.ventures),
    readManyArrays(BRIDGE_KEYS.units),
    readManyArrays(BRIDGE_KEYS.bookings),
    readManyArrays(BRIDGE_KEYS.visits),
    readManyArrays(BRIDGE_KEYS.payments),
    readManyArrays(BRIDGE_KEYS.assignments),
    readManyArrays(BRIDGE_KEYS.submissions),
    readManyArrays(BRIDGE_KEYS.reports),
    readManyArrays(BRIDGE_KEYS.salesReports),
    readManyArrays(BRIDGE_KEYS.marketingReports),
    readManyArrays(BRIDGE_KEYS.crmReports),
    readManyArrays(BRIDGE_KEYS.attendance),
    readManyArrays(BRIDGE_KEYS.payroll),
    readManyArrays(BRIDGE_KEYS.financeReports),
    readManyArrays(BRIDGE_KEYS.leaves),
    readManyArrays(BRIDGE_KEYS.issues),
    readManyArrays(BRIDGE_KEYS.notifications),
    readManyArrays(BRIDGE_KEYS.supportTickets),
    readManyArrays(BRIDGE_KEYS.documents),
    readManyArrays(BRIDGE_KEYS.savedDocuments),
    readManyArrays(BRIDGE_KEYS.wishlist),
  ]);

  const savedVentures = toArray(savedState.ventures).map(normalizeVenture);
  const allVentures = mergeUnique([...savedVentures, ...ventures.map(normalizeVenture)], getVentureKey);
  const ventureUnits = allVentures.flatMap(venture => toArray(venture.units).map(unit => normalizeUnit({ ...unit, ventureId: venture.id, ventureName: venture.title })));
  const allUnits = mergeUnique([
    ...toArray(savedState.allUnits).map(normalizeUnit),
    ...units.map(normalizeUnit),
    ...ventureUnits,
  ], getUnitKey);
  const allReports = mergeUnique([
    ...toArray(savedState.reports).map(normalizeReport),
    ...reports.map(normalizeReport),
    ...salesReports.map(report => normalizeReport({ ...report, system: 'sales', department: 'Sales' })),
    ...marketingReports.map(report => normalizeReport({ ...report, system: 'marketing', department: 'Marketing' })),
    ...crmReports.map(report => normalizeReport({ ...report, system: 'crm', department: 'CRM' })),
  ], getReportKey);

  return {
    ...EMPTY_STATE,
    ...savedState,
    auth: { ...EMPTY_STATE.auth, ...(savedState.auth || {}) },
    profiles: { ...EMPTY_STATE.profiles, ...(savedState.profiles || {}) },
    customers: mergeUnique([...toArray(savedState.customers), ...customers], item => item?.id || item?.customerId || item?.phone || item?.mobile || item?.email || JSON.stringify(item)),
    managers: mergeUnique([...toArray(savedState.managers), ...managers], item => item?.id || item?.employeeId || item?.managerId || item?.email || item?.phone || JSON.stringify(item)),
    messages: mergeUnique([...toArray(savedState.messages), ...messages], item => item?.id || item?.messageId || item?.issueId || item?.createdAt || JSON.stringify(item)),
    employees: mergeUnique([...toArray(savedState.employees).map(normalizeEmployee), ...employees.map(normalizeEmployee)], getEmployeeKey),
    ventures: allVentures,
    allUnits,
    bookings: mergeUnique([...toArray(savedState.bookings).map(normalizeBooking), ...bookings.map(normalizeBooking)], getBookingKey),
    siteVisits: mergeUnique([...toArray(savedState.siteVisits).map(normalizeSiteVisit), ...visits.map(normalizeSiteVisit)], getVisitKey),
    payments: mergeUnique([...toArray(savedState.payments).map(normalizePayment), ...payments.map(normalizePayment)], getPaymentKey),
    workAssignments: mergeUnique([...toArray(savedState.workAssignments).map(normalizeWorkAssignment), ...assignments.map(normalizeWorkAssignment)], getWorkKey),
    submittedWorks: mergeUnique([...toArray(savedState.submittedWorks).map(normalizeSubmission), ...toArray(savedState.dailyUploads).map(normalizeSubmission), ...submissions.map(normalizeSubmission)], getSubmissionKey),
    dailyUploads: mergeUnique([...toArray(savedState.dailyUploads).map(normalizeSubmission), ...toArray(savedState.submittedWorks).map(normalizeSubmission), ...submissions.map(normalizeSubmission)], getSubmissionKey),
    reports: allReports,
    attendanceRecords: mergeUnique([...toArray(savedState.attendanceRecords).map(normalizeAttendance), ...attendance.map(normalizeAttendance)], getAttendanceKey),
    payrollRecords: mergeUnique([...toArray(savedState.payrollRecords).map(normalizePayroll), ...payroll.map(normalizePayroll)], getPayrollKey),
    financeReports: mergeUnique([...toArray(savedState.financeReports).map(normalizeReport), ...financeReports.map(report => normalizeReport({ ...report, system: 'finance', department: 'Finance' }))], getReportKey),
    leaveRequests: mergeUnique([...toArray(savedState.leaveRequests).map(normalizeLeaveRequest), ...leaves.map(normalizeLeaveRequest)], getLeaveKey),
    issueRequests: mergeUnique([...toArray(savedState.issueRequests).map(normalizeIssueRequest), ...issues.map(normalizeIssueRequest)], getIssueKey),
    notifications: mergeUnique([...toArray(savedState.notifications).map(normalizeNotification), ...notifications.map(normalizeNotification)], getNotificationKey),
    supportTickets: mergeUnique([...toArray(savedState.supportTickets).map(normalizeSupportTicket), ...supportTickets.map(normalizeSupportTicket)], getSupportKey),
    documents: mergeUnique([...toArray(savedState.documents), ...documents], item => cleanText(item.id || item.documentId, makeId('DOC'))),
    savedDocuments: mergeUnique([...toArray(savedState.savedDocuments), ...savedDocuments], item => cleanText(item.id || item.documentId, makeId('SAVED_DOC'))),
    wishlist: mergeUnique([...toArray(savedState.wishlist), ...wishlist], item => cleanText(item.id || item.unitId, makeId('WISH'))),
    hydrated: true,
  };
}

function reportBridgeKeys(report = {}) {
  const normalized = normalizeReport(report);
  if (normalized.system === 'sales') return [...BRIDGE_KEYS.reports, ...BRIDGE_KEYS.salesReports];
  if (normalized.system === 'marketing') return [...BRIDGE_KEYS.reports, ...BRIDGE_KEYS.marketingReports];
  if (normalized.system === 'crm') return [...BRIDGE_KEYS.reports, ...BRIDGE_KEYS.crmReports];
  if (normalized.system === 'finance') return [...BRIDGE_KEYS.reports, ...BRIDGE_KEYS.financeReports];
  return BRIDGE_KEYS.reports;
}

function isNotificationForRole(notification = {}, role = '', userId = '') {
  const target = normalizeSearchText(notification.role || notification.targetRole || notification.toRole);
  const currentRole = normalizeSearchText(role);
  const currentUserId = normalizeSearchText(userId);

  if (!currentRole && !currentUserId) return true;
  if (currentUserId && normalizeSearchText(notification.userId) === currentUserId) return true;
  if (!target) return true;
  if (target === currentRole) return true;
  if (currentRole.includes(target) || target.includes(currentRole)) return true;
  if (currentRole.includes('operations') && (target.includes('operations') || target === 'oh' || target.includes('head'))) return true;
  if (currentRole.includes('admin') && target.includes('admin')) return true;
  if (currentRole.includes('customer') && target.includes('customer')) return true;
  return false;
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, EMPTY_STATE);

  useEffect(() => {
    let mounted = true;
    buildHydratedState()
      .then(nextState => {
        if (mounted) dispatch({ type: 'HYDRATE', payload: nextState });
      })
      .catch(() => {
        if (mounted) dispatch({ type: 'HYDRATE', payload: { hydrated: true } });
      });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!state.hydrated) return;
    AsyncStorage.setItem(APP_STATE_KEY, JSON.stringify(state)).catch(() => {});
  }, [state]);

  const value = useMemo(() => {
    const unitsFromVentures = state.ventures.flatMap(venture =>
      toArray(venture.units).map(unit => normalizeUnit({ ...unit, ventureId: venture.id, ventureName: venture.title }))
    );
    const allUnits = mergeUnique([...state.allUnits.map(normalizeUnit), ...unitsFromVentures], getUnitKey);
    const activeVentures = state.ventures.filter(item => item.active !== false && normalizeSearchText(item.status) !== 'inactive');

    const dashboardCounts = {
      ventures: activeVentures.length,
      employees: state.employees.length,
      activeEmployees: state.employees.filter(item => item.active !== false).length,
      bookings: state.bookings.length,
      pendingBookings: state.bookings.filter(item => normalizeSearchText(item.status).includes('pending') || normalizeSearchText(item.stage).includes('review')).length,
      siteVisits: state.siteVisits.length,
      pendingSiteVisits: state.siteVisits.filter(item => normalizeSearchText(item.status).includes('request') || normalizeSearchText(item.status).includes('pending')).length,
      issues: state.issueRequests.length,
      openIssues: state.issueRequests.filter(item => normalizeSearchText(item.status) !== 'closed' && normalizeSearchText(item.status) !== 'resolved').length,
      reports: state.reports.length,
      unreadNotifications: state.notifications.filter(item => !item.read).length,
    };

    const setCollection = (key, rows) => {
      dispatch({ type: 'SET_COLLECTION', payload: { key, rows } });
    };

    const addNotificationToState = async notificationInput => {
      const notification = normalizeNotification(notificationInput);
      setCollection('notifications', upsert(state.notifications, notification, getNotificationKey));
      await upsertBridgeRows(BRIDGE_KEYS.notifications, notification, getNotificationKey);
      return notification;
    };

    const persistUser = async (user, role) => {
      const finalUser = role === 'employee' ? normalizeEmployee(user) : user;
      const payload = JSON.stringify({ user: finalUser, employee: finalUser, profile: finalUser, role, isLoggedIn: true, loginAt: nowISO() });
      await AsyncStorage.multiSet([
        ...BRIDGE_KEYS.currentUser.map(key => [key, payload]),
        ['CURRENT_ROLE', role],
        ['LOGIN_ROLE', role],
      ]);
      return finalUser;
    };

    const api = {
      ...state,
      dispatch,
      currentUser: state.auth?.user || null,
      currentRole: state.auth?.role || null,
      isLoggedIn: !!state.auth?.isLoggedIn,
      allUnits,
      units: allUnits,
      activeVentures,
      customerVentures: activeVentures,
      dashboardCounts,
      operationsCounts: dashboardCounts,
      attendance: state.attendanceRecords,
      payrolls: state.payrollRecords,
      siteVisitRequests: state.siteVisits,
      visitRequests: state.siteVisits,
      visits: state.siteVisits,
      pdfAssignments: state.workAssignments,
      assignedTasks: state.workAssignments,
      executiveLeaves: state.leaveRequests,
      leaves: state.leaveRequests,
      executiveIssues: state.issueRequests,
      issues: state.issueRequests,
      customers: state.customers || [],
      managers: state.managers || [],
      messages: state.messages || [],

      setAuth(userOrAuth, role) {
        const user = userOrAuth?.user || userOrAuth || null;
        const finalRole = role || userOrAuth?.role || user?.role || null;
        const auth = { role: finalRole, user, isLoggedIn: !!user };
        dispatch({ type: 'SET_AUTH', payload: auth });
        return auth;
      },

      async login(loginId, password, role) {
        const first = normalizeSearchText(loginId);
        if (['customer', 'admin', 'employee', 'staff'].includes(first) && password && typeof password === 'object') {
          const portalRole = first === 'staff' ? 'employee' : first;
          const user = portalRole === 'employee' ? normalizeEmployee(password) : password;
          dispatch({ type: 'SET_AUTH', payload: { role: portalRole, user, isLoggedIn: true } });
          await persistUser(user, portalRole);
          return { success: true, user, employee: user, role: user.role || portalRole, department: user.department };
        }

        return api.loginEmployee({ loginId, employeeId: loginId, email: loginId, phone: loginId, mobile: loginId, password, role });
      },

      async loginEmployee(credentials = {}) {
        const loginId = normalizeSearchText(credentials.loginId || credentials.employeeId || credentials.id || credentials.email || credentials.phone || credentials.mobile);
        const enteredPassword = cleanText(credentials.password);
        const storedEmployees = await readManyArrays(BRIDGE_KEYS.employees);
        const allEmployees = mergeUnique([...state.employees, ...storedEmployees].map(normalizeEmployee), getEmployeeKey);

        const employee = allEmployees.find(item => {
          const normalized = normalizeEmployee(item);
          const passwordOk = cleanText(normalized.password) === enteredPassword || cleanText(normalized.employeePassword) === enteredPassword || cleanText(normalized.pin) === enteredPassword;
          const active = normalized.active !== false && normalizeSearchText(normalized.status) !== 'inactive';
          return active && loginValues(normalized).includes(loginId) && passwordOk;
        });

        if (!employee) return { success: false, error: 'Invalid Employee ID or password' };

        const user = normalizeEmployee(employee);
        dispatch({ type: 'SET_AUTH', payload: { role: 'employee', user, isLoggedIn: true } });
        await persistUser(user, 'employee');
        return { success: true, user, employee: user, role: user.role, department: user.department };
      },

      async employeeLogin(credentials = {}) {
        return api.loginEmployee(credentials);
      },

      async authenticateEmployee(credentials = {}) {
        return api.loginEmployee(credentials);
      },

      async loginWithCredentials(credentials = {}) {
        return api.loginEmployee(credentials);
      },

      async getEmployeeByLogin(credentials = {}) {
        const loginId = normalizeSearchText(credentials.loginId || credentials.employeeId || credentials.id || credentials.email || credentials.phone || credentials.mobile);
        const password = cleanText(credentials.password);
        const storedEmployees = await readManyArrays(BRIDGE_KEYS.employees);
        return mergeUnique([...state.employees, ...storedEmployees].map(normalizeEmployee), getEmployeeKey).find(item => loginValues(item).includes(loginId) && cleanText(item.password) === password) || null;
      },

      logout() {
        dispatch({ type: 'SET_AUTH', payload: EMPTY_STATE.auth });
        AsyncStorage.multiRemove([...BRIDGE_KEYS.currentUser, 'CURRENT_ROLE', 'LOGIN_ROLE', 'ME_AUTH_TOKEN']).catch(() => {});
      },

      signOut() {
        api.logout();
      },

      setProfile(profileKey, profile) {
        dispatch({ type: 'SET_PROFILE', payload: { profileKey, profile } });
        return profile;
      },

      async createEmployee(employeeInput = {}) {
        let backendEmployee = null;
        try {
          backendEmployee = await employeeApi.createEmployee(mapEmployeeToBackend(employeeInput));
        } catch (backendError) {
          // Backend is optional at runtime; keep local fallback without white screen.
        }

        const employee = normalizeEmployee({
          ...employeeInput,
          ...(backendEmployee || {}),
          id: backendEmployee?.employeeCode || backendEmployee?.id || employeeInput.id || employeeInput.employeeId,
          employeeId: backendEmployee?.employeeCode || employeeInput.employeeId || backendEmployee?.id,
          loginId: backendEmployee?.email || employeeInput.loginId || employeeInput.email,
          password: backendEmployee?.temporaryPassword || employeeInput.password,
          backendId: backendEmployee?.id,
        });
        const rows = upsert(state.employees, employee, getEmployeeKey);
        setCollection('employees', rows);
        await upsertBridgeRows(BRIDGE_KEYS.employees, employee, getEmployeeKey);
        await addNotificationToState({
          role: 'Operations Head',
          title: backendEmployee ? 'Employee Created in Backend' : 'Employee Created Locally',
          message: `${employee.name} added as ${employee.role}. ID: ${employee.employeeId}`,
          category: 'Employee',
          relatedType: 'employee',
          relatedId: employee.employeeId,
          route: 'OperationManageEmployee',
          icon: 'person-add-outline',
          read: false,
        });
        return { success: true, employee, user: employee, backend: backendEmployee, credentials: { employeeId: employee.employeeId, loginId: employee.loginId, password: employee.password } };
      },

      async addEmployee(employeeInput = {}) {
        return api.createEmployee(employeeInput);
      },

      async updateEmployee(employeeId, updates = {}) {
        const existing = state.employees.find(item => getEmployeeKey(item) === employeeId || item.id === employeeId) || {};
        const employee = normalizeEmployee({ ...existing, ...updates, id: existing.id || employeeId, employeeId: existing.employeeId || employeeId });
        const rows = upsert(state.employees, employee, getEmployeeKey);
        setCollection('employees', rows);
        await upsertBridgeRows(BRIDGE_KEYS.employees, employee, getEmployeeKey);
        return { success: true, employee };
      },

      async toggleEmployeeActive(employeeId) {
        const employee = state.employees.find(item => getEmployeeKey(item) === employeeId || item.id === employeeId);
        if (!employee) return { success: false };
        return api.updateEmployee(employeeId, { active: !employee.active, status: employee.active ? 'Inactive' : 'Active' });
      },

      async deleteEmployee(employeeId) {
        const rows = state.employees.filter(item => getEmployeeKey(item) !== employeeId && item.id !== employeeId);
        setCollection('employees', rows);
        await writeManyArrays(BRIDGE_KEYS.employees, rows);
        return { success: true };
      },

      getEmployeeById(employeeId) {
        return state.employees.find(item => item.id === employeeId || item.employeeId === employeeId || item.executiveId === employeeId) || null;
      },

      getVentureById(ventureId) {
        return state.ventures.find(item => item.id === ventureId || item.ventureId === ventureId || item.projectId === ventureId) || null;
      },

      getUnitById(unitId) {
        return allUnits.find(item => item.id === unitId || item.unitId === unitId || item.plotId === unitId || item.flatId === unitId || item.villaId === unitId) || null;
      },

      getUnitsByVenture(ventureId) {
        return allUnits.filter(item => item.ventureId === ventureId || item.projectId === ventureId);
      },

      async createVenture(ventureInput = {}) {
        let backendProject = null;
        try {
          backendProject = await projectApi.createProject(mapVentureToProject(ventureInput));
        } catch (backendError) {
          // Fallback to AppContext/AsyncStorage when backend is off.
        }

        const venture = backendProject
          ? backendProjectToVenture(backendProject, ventureInput)
          : normalizeVenture(ventureInput);

        const backendUnits = [];
        if (backendProject?.id && Array.isArray(ventureInput.units)) {
          for (const unitInput of ventureInput.units) {
            try {
              const savedUnit = await propertyApi.createProperty(mapUnitToProperty(unitInput, backendProject.id));
              backendUnits.push(backendPropertyToUnit(savedUnit, unitInput));
            } catch (unitError) {
              backendUnits.push(normalizeUnit({ ...unitInput, ventureId: venture.id, projectId: venture.projectId }));
            }
          }
        }

        const finalVenture = normalizeVenture({
          ...venture,
          units: backendUnits.length ? backendUnits : venture.units,
        });
        const rows = upsert(state.ventures, finalVenture, getVentureKey);
        const unitRows = mergeUnique([...allUnits, ...finalVenture.units], getUnitKey);
        setCollection('ventures', rows);
        setCollection('allUnits', unitRows);
        await Promise.all([
          upsertBridgeRows(BRIDGE_KEYS.ventures, finalVenture, getVentureKey),
          writeManyArrays(BRIDGE_KEYS.units, unitRows),
          addNotificationToState({
            role: 'customer',
            title: backendProject ? 'New Venture Added from Backend' : 'New Venture Added',
            message: `${finalVenture.title} is now available for booking and site visits.`,
            category: 'Venture',
            relatedType: 'venture',
            relatedId: finalVenture.id,
            route: 'ExploreVentures',
            icon: 'business-outline',
            read: false,
          }),
        ]);
        return { success: true, venture: finalVenture, backend: backendProject };
      },

      async addVenture(ventureInput = {}) {
        return api.createVenture(ventureInput);
      },

      async updateVenture(ventureId, updates = {}) {
        const rows = state.ventures.map(item =>
          getVentureKey(item) === ventureId || item.id === ventureId
            ? normalizeVenture({ ...item, ...updates, id: item.id || ventureId })
            : item
        );
        setCollection('ventures', rows);
        await writeManyArrays(BRIDGE_KEYS.ventures, rows);
        return { success: true, venture: rows.find(item => item.id === ventureId || item.ventureId === ventureId) };
      },

      async deleteVenture(ventureId) {
        const rows = state.ventures.filter(item => item.id !== ventureId && item.ventureId !== ventureId);
        const unitRows = allUnits.filter(item => item.ventureId !== ventureId && item.projectId !== ventureId);
        setCollection('ventures', rows);
        setCollection('allUnits', unitRows);
        await Promise.all([writeManyArrays(BRIDGE_KEYS.ventures, rows), writeManyArrays(BRIDGE_KEYS.units, unitRows)]);
        return { success: true };
      },

      async createUnit(ventureId, unitInput = {}) {
        const venture = api.getVentureById(ventureId) || {};
        let backendProperty = null;
        try {
          const projectId = venture.projectId || venture.id || ventureId;
          if (isNumericId(projectId)) {
            backendProperty = await propertyApi.createProperty(mapUnitToProperty(unitInput, projectId));
          }
        } catch (backendError) {
          // Keep local fallback.
        }
        const unit = backendProperty
          ? backendPropertyToUnit(backendProperty, { ...unitInput, ventureId, ventureName: venture.title || venture.ventureName || '' })
          : normalizeUnit({ ...unitInput, ventureId, ventureName: venture.title || venture.ventureName || '' });
        const unitRows = upsert(allUnits, unit, getUnitKey);
        const ventureRows = state.ventures.map(item => {
          if (item.id !== ventureId && item.ventureId !== ventureId) return item;
          return normalizeVenture({ ...item, units: upsert(toArray(item.units), unit, getUnitKey) });
        });
        setCollection('allUnits', unitRows);
        setCollection('ventures', ventureRows);
        await Promise.all([writeManyArrays(BRIDGE_KEYS.units, unitRows), writeManyArrays(BRIDGE_KEYS.ventures, ventureRows)]);
        return { success: true, unit, backend: backendProperty };
      },

      async addUnit(ventureId, unitInput = {}) {
        return api.createUnit(ventureId, unitInput);
      },

      async updateUnit(unitId, updates = {}) {
        const unitRows = allUnits.map(item => (getUnitKey(item) === unitId || item.id === unitId ? normalizeUnit({ ...item, ...updates, id: item.id || unitId }) : item));
        const ventureRows = state.ventures.map(venture => normalizeVenture({
          ...venture,
          units: toArray(venture.units).map(unit => (getUnitKey(unit) === unitId || unit.id === unitId ? normalizeUnit({ ...unit, ...updates, id: unit.id || unitId }) : unit)),
        }));
        setCollection('allUnits', unitRows);
        setCollection('ventures', ventureRows);
        await Promise.all([writeManyArrays(BRIDGE_KEYS.units, unitRows), writeManyArrays(BRIDGE_KEYS.ventures, ventureRows)]);
        return { success: true, unit: unitRows.find(item => getUnitKey(item) === unitId || item.id === unitId) };
      },

      async deleteUnit(unitId) {
        const unitRows = allUnits.filter(item => getUnitKey(item) !== unitId && item.id !== unitId && item.unitId !== unitId);
        const ventureRows = state.ventures.map(venture => normalizeVenture({
          ...venture,
          units: toArray(venture.units).filter(unit => getUnitKey(unit) !== unitId && unit.id !== unitId && unit.unitId !== unitId),
        }));
        setCollection('allUnits', unitRows);
        setCollection('ventures', ventureRows);
        await Promise.all([writeManyArrays(BRIDGE_KEYS.units, unitRows), writeManyArrays(BRIDGE_KEYS.ventures, ventureRows)]);
        return { success: true };
      },

      async setVentureLayoutImage(ventureId, layoutImage) {
        return api.updateVenture(ventureId, { layoutImage, layoutUri: layoutImage, masterLayout: layoutImage });
      },

      async addVentureImages(ventureId, images = []) {
        const venture = api.getVentureById(ventureId);
        const nextImages = [...toArray(venture?.images), ...toArray(images)];
        return api.updateVenture(ventureId, { images: nextImages, galleryImages: nextImages });
      },

      async removeVentureImage(ventureId, imageUri) {
        const venture = api.getVentureById(ventureId);
        const nextImages = toArray(venture?.images).filter(item => item !== imageUri);
        return api.updateVenture(ventureId, { images: nextImages, galleryImages: nextImages });
      },

      async createBooking(bookingInput = {}) {
        let backendBooking = null;
        try {
          const payload = mapBookingToBackend(bookingInput);
          if (payload.customerId && payload.projectId && payload.propertyId) {
            backendBooking = await bookingApi.createBooking(payload);
          }
        } catch (backendError) {
          // Keep local booking fallback if backend is not reachable or ids are still local strings.
        }

        const booking = backendBooking ? backendBookingToLocal(backendBooking, bookingInput) : normalizeBooking(bookingInput);
        const rows = upsert(state.bookings, booking, getBookingKey);
        setCollection('bookings', rows);
        await upsertBridgeRows(BRIDGE_KEYS.bookings, booking, getBookingKey);
        await addNotificationToState({
          role: 'Operations Head',
          title: backendBooking ? 'New Backend Booking Request' : 'New Booking Request',
          message: `${booking.customerName} requested booking for ${booking.ventureName || 'venture'} ${booking.unitNumber ? `- ${booking.unitNumber}` : ''}.`,
          category: 'Booking',
          relatedType: 'booking',
          relatedId: booking.id,
          route: 'OperationAllBooking',
          icon: 'calendar-outline',
          read: false,
        });
        return { success: true, booking, backend: backendBooking };
      },

      async requestReservation(bookingInput = {}) {
        return api.createBooking({ ...bookingInput, status: bookingInput.status || 'PENDING_OH_REVIEW', stage: bookingInput.stage || 'Operations Head Review', bookingStatus: bookingInput.bookingStatus || 'PENDING_OH_REVIEW' });
      },

      async updateBooking(bookingId, updates = {}) {
        const rows = updateRows(state.bookings, item => getBookingKey(item) === bookingId || item.id === bookingId || item.bookingId === bookingId, item => normalizeBooking({ ...item, ...updates }));
        setCollection('bookings', rows);
        await updateBridgeRows(BRIDGE_KEYS.bookings, item => getBookingKey(item) === bookingId || item.id === bookingId || item.bookingId === bookingId, item => normalizeBooking({ ...item, ...updates }));
        return { success: true, booking: rows.find(item => getBookingKey(item) === bookingId || item.id === bookingId || item.bookingId === bookingId) };
      },

      async updateBookingStatus(bookingId, status, remarks = '') {
        let backendBooking = null;
        try {
          if (isNumericId(bookingId)) {
            backendBooking = await bookingApi.updateBookingStatus(bookingId, toBackendStatus(status));
          }
        } catch (backendError) {
          // Fallback to local status update.
        }
        const result = backendBooking
          ? await api.updateBooking(bookingId, backendBookingToLocal(backendBooking, { status, bookingStatus: status, stage: status, remarks, updatedAt: nowISO() }))
          : await api.updateBooking(bookingId, { status, bookingStatus: status, stage: status, remarks, updatedAt: nowISO() });
        const booking = result.booking || state.bookings.find(item => getBookingKey(item) === bookingId || item.id === bookingId || item.bookingId === bookingId);
        if (booking?.customerId) {
          await addNotificationToState({
            role: 'customer',
            userId: booking.customerId,
            customerId: booking.customerId,
            title: 'Booking Status Updated',
            message: `Your booking ${booking.bookingId || booking.id} is ${status}.`,
            category: 'Booking',
            relatedType: 'booking',
            relatedId: booking.id || bookingId,
            route: 'MyBookings',
            read: false,
          });
        }
        return { ...result, backend: backendBooking };
      },

      async deleteBooking(bookingId) {
        const rows = state.bookings.filter(item => getBookingKey(item) !== bookingId && item.id !== bookingId && item.bookingId !== bookingId);
        setCollection('bookings', rows);
        await writeManyArrays(BRIDGE_KEYS.bookings, rows);
        return { success: true };
      },

      async approveReservation(bookingId, remarks = '') {
        return api.updateBooking(bookingId, { status: 'APPROVED', bookingStatus: 'APPROVED', stage: 'Payment Due', remarks, approvedAt: nowISO() });
      },

      async rejectReservation(bookingId, remarks = '') {
        return api.updateBooking(bookingId, { status: 'REJECTED', bookingStatus: 'REJECTED', stage: 'Rejected', remarks, rejectedAt: nowISO() });
      },

      async assignBookingToEmployee(bookingId, employeeId) {
        return api.updateBooking(bookingId, { assignedEmployeeId: employeeId, status: 'Assigned', bookingStatus: 'Assigned' });
      },

      async updateBookingStatusByEmployee(bookingId, status, notes = '') {
        return api.updateBooking(bookingId, { status, bookingStatus: status, employeeNotes: notes });
      },

      getBookingsByCustomer(customerId) {
        return state.bookings.filter(item => !customerId || item.customerId === customerId || item.phone === customerId || item.email === customerId);
      },

      async createSiteVisit(visitInput = {}) {
        let backendVisit = null;
        try {
          const customerId = Number(visitInput.customerId || visitInput.userId);
          const projectId = Number(visitInput.projectId || visitInput.ventureId);
          const propertyIdRaw = visitInput.propertyId || visitInput.unitId;
          if (customerId && projectId) {
            backendVisit = await siteVisitApi.createSiteVisit({
              customerId,
              projectId,
              propertyId: propertyIdRaw && isNumericId(propertyIdRaw) ? Number(propertyIdRaw) : undefined,
              visitDate: visitInput.visitDate || visitInput.date,
              visitTime: visitInput.visitTime || visitInput.time || '10:00',
              remarks: visitInput.remarks || visitInput.notes || '',
              status: toBackendVisitStatus(visitInput.status),
            });
          }
        } catch (backendError) {
          // Fallback to local site visit.
        }
        const visit = backendVisit ? backendVisitToLocal(backendVisit, visitInput) : normalizeSiteVisit(visitInput);
        const rows = upsert(state.siteVisits, visit, getVisitKey);
        setCollection('siteVisits', rows);
        await upsertBridgeRows(BRIDGE_KEYS.visits, visit, getVisitKey);
        await addNotificationToState({
          role: 'Operations Head',
          title: backendVisit ? 'New Backend Site Visit Request' : 'New Site Visit Request',
          message: `${visit.customerName} requested site visit for ${visit.ventureName || 'venture'} on ${visit.visitDate}.`,
          category: 'Site Visit',
          relatedType: 'siteVisit',
          relatedId: visit.id,
          route: 'OperationSiteVisitRequests',
          icon: 'location-outline',
          read: false,
        });
        return { success: true, visit, backend: backendVisit };
      },

      async requestSiteVisit(visitInput = {}) {
        return api.createSiteVisit(visitInput);
      },

      async updateSiteVisit(visitId, updates = {}) {
        const rows = updateRows(state.siteVisits, item => getVisitKey(item) === visitId || item.id === visitId || item.visitId === visitId, item => normalizeSiteVisit({ ...item, ...updates }));
        setCollection('siteVisits', rows);
        await updateBridgeRows(BRIDGE_KEYS.visits, item => getVisitKey(item) === visitId || item.id === visitId || item.visitId === visitId, item => normalizeSiteVisit({ ...item, ...updates }));
        return { success: true, visit: rows.find(item => getVisitKey(item) === visitId || item.id === visitId || item.visitId === visitId) };
      },

      async updateVisit(visitId, updates = {}) {
        return api.updateSiteVisit(visitId, updates);
      },

      async updateVisitRequest(visitId, updates = {}) {
        return api.updateSiteVisit(visitId, updates);
      },

      async updateVisitStatus(visitId, status, notes = '') {
        return api.updateSiteVisit(visitId, { status, visitStatus: status, notes });
      },

      async updateSiteVisitStatus(visitId, status, remarks = '') {
        let backendVisit = null;
        try {
          if (isNumericId(visitId)) {
            backendVisit = await siteVisitApi.updateSiteVisitStatus(visitId, toBackendVisitStatus(status));
          }
        } catch (backendError) {
          // Fallback to local update.
        }
        return api.updateSiteVisit(visitId, backendVisit ? backendVisitToLocal(backendVisit, { status, visitStatus: status, remarks, notes: remarks, updatedAt: nowISO() }) : { status, visitStatus: status, remarks, notes: remarks, updatedAt: nowISO() });
      },

      async deleteSiteVisit(visitId) {
        const rows = state.siteVisits.filter(item => getVisitKey(item) !== visitId && item.id !== visitId && item.visitId !== visitId);
        setCollection('siteVisits', rows);
        await writeManyArrays(BRIDGE_KEYS.visits, rows);
        return { success: true };
      },

      async assignVisitToEmployee(visitId, employeeId) {
        return api.updateSiteVisit(visitId, { assignedEmployeeId: employeeId, status: 'Assigned', visitStatus: 'Assigned' });
      },

      async addPayment(paymentInput = {}) {
        let backendPayment = null;
        try {
          const customerId = Number(paymentInput.customerId);
          if (customerId) {
            backendPayment = await paymentApi.createPayment({
              bookingId: paymentInput.bookingId && isNumericId(paymentInput.bookingId) ? Number(paymentInput.bookingId) : undefined,
              customerId,
              amount: Number(paymentInput.amount || paymentInput.paidAmount || 0),
              currency: 'INR',
              status: 'PENDING',
              paymentMode: String(paymentInput.paymentMode || paymentInput.mode || 'OTHER').toUpperCase().replace(/\s+/g, '_'),
              customerName: paymentInput.customerName,
              customerEmail: paymentInput.customerEmail || paymentInput.email,
              customerPhone: paymentInput.customerPhone || paymentInput.phone,
            });
          }
        } catch (backendError) {
          // Fallback local.
        }
        const payment = normalizePayment({ ...paymentInput, ...(backendPayment || {}), id: backendPayment?.id || paymentInput.id });
        const rows = upsert(state.payments, payment, getPaymentKey);
        setCollection('payments', rows);
        await upsertBridgeRows(BRIDGE_KEYS.payments, payment, getPaymentKey);
        await addNotificationToState({
          role: 'Operations Head',
          title: backendPayment ? 'Backend Payment Submitted' : 'Payment Submitted',
          message: `Payment ₹${payment.amount} submitted for booking ${payment.bookingId}.`,
          category: 'Payment',
          relatedType: 'payment',
          relatedId: payment.id,
          route: 'OperationsFinanceMonitor',
          icon: 'wallet-outline',
          read: false,
        });
        return { success: true, payment, backend: backendPayment };
      },

      async updatePaymentStatus(paymentId, status, remarks = '') {
        let updatedPayment = null;
        const rows = updateRows(state.payments, item => getPaymentKey(item) === paymentId || item.id === paymentId || item.paymentId === paymentId || item.bookingId === paymentId, item => {
          updatedPayment = normalizePayment({ ...item, status, paymentStatus: status, remarks, updatedAt: nowISO() });
          return updatedPayment;
        });
        setCollection('payments', rows);
        await updateBridgeRows(BRIDGE_KEYS.payments, item => getPaymentKey(item) === paymentId || item.id === paymentId || item.paymentId === paymentId || item.bookingId === paymentId, item => normalizePayment({ ...item, status, paymentStatus: status, remarks, updatedAt: nowISO() }));
        const payment = updatedPayment || rows.find(item => getPaymentKey(item) === paymentId || item.id === paymentId || item.paymentId === paymentId || item.bookingId === paymentId);
        if (payment?.bookingId) {
          await api.updateBooking(payment.bookingId, { paymentStatus: status, status: status === 'Verified' ? 'Confirmed' : status === 'Rejected' ? 'Payment Rejected' : 'Payment Pending', paidAmount: payment.amount });
        }
        await addNotificationToState({
          role: 'customer',
          userId: payment?.customerId || '',
          customerId: payment?.customerId || '',
          title: 'Payment Status Updated',
          message: `Your payment is ${status}.`,
          category: 'Payment',
          relatedType: 'payment',
          relatedId: payment?.id || paymentId,
          route: 'MyBookings',
          read: false,
        });
        return { success: true, payment };
      },

      async deletePayment(paymentId) {
        const rows = state.payments.filter(item => getPaymentKey(item) !== paymentId && item.id !== paymentId && item.paymentId !== paymentId);
        setCollection('payments', rows);
        await writeManyArrays(BRIDGE_KEYS.payments, rows);
        return { success: true };
      },

      async verifyPayment(bookingId, payment = {}) {
        await api.updateBooking(bookingId, {
          paymentStatus: payment.approved === false ? 'Rejected' : 'Verified',
          status: payment.approved === false ? 'Payment Rejected' : 'Confirmed',
          bookingStatus: payment.approved === false ? 'Payment Rejected' : 'Confirmed',
          paidAmount: payment.amount || payment.paidAmount || 0,
          paymentVerifiedAt: nowISO(),
        });
        return { success: true };
      },

      async rejectPayment(paymentId, remarks = '') {
        return api.updatePaymentStatus(paymentId, 'Rejected', remarks);
      },

      async createWorkAssignment(workInput = {}) {
        const employee = api.getEmployeeById(workInput.employeeId || workInput.assignedEmployeeId || workInput.executiveId) || {};
        const work = normalizeWorkAssignment(workInput, employee);
        const rows = upsert(state.workAssignments, work, getWorkKey);
        setCollection('workAssignments', rows);
        await upsertBridgeRows(BRIDGE_KEYS.assignments, work, getWorkKey);
        await addNotificationToState({
          role: 'employee',
          userId: work.employeeId,
          employeeId: work.employeeId,
          title: 'PDF Work Assigned',
          message: `${work.title} assigned by ${work.assignedBy}`,
          category: 'PDF Work',
          relatedType: 'work',
          relatedId: work.id,
          route: 'MEAssignedTasks',
          icon: 'document-text-outline',
          read: false,
        });
        return { success: true, work, assignment: work, task: work };
      },

      async assignPdfWork(workInput = {}) {
        return api.createWorkAssignment(workInput);
      },

      async assignWork(workInput = {}) {
        return api.createWorkAssignment(workInput);
      },

      async updateWorkAssignment(workId, updates = {}) {
        const rows = updateRows(state.workAssignments, item => getWorkKey(item) === workId, item => normalizeWorkAssignment({ ...item, ...updates }));
        setCollection('workAssignments', rows);
        await updateBridgeRows(BRIDGE_KEYS.assignments, item => getWorkKey(item) === workId, item => normalizeWorkAssignment({ ...item, ...updates }));
        return { success: true };
      },

      async submitCompletedWork(submissionInput = {}) {
        const submission = normalizeSubmission(submissionInput);
        const rows = upsert(state.submittedWorks, submission, getSubmissionKey);
        const dailyRows = upsert(state.dailyUploads, submission, getSubmissionKey);
        setCollection('submittedWorks', rows);
        setCollection('dailyUploads', dailyRows);
        await upsertBridgeRows(BRIDGE_KEYS.submissions, submission, getSubmissionKey);
        if (submission.taskId || submission.taskKey) {
          await api.updateWorkAssignment(submission.taskId || submission.taskKey, { status: 'Completed', reviewStatus: 'Pending Review', submittedAt: submission.submittedAt, submittedFile: submission.fileName, submittedUri: submission.uri, remarks: submission.remarks });
        }
        await addNotificationToState({
          role: 'manager',
          title: 'Work Submitted',
          message: `${submission.employeeName} submitted ${submission.title}`,
          category: 'PDF Work',
          relatedType: 'submission',
          relatedId: submission.id,
          route: 'MMSubmittedWorkReview',
          icon: 'checkmark-circle-outline',
          read: false,
        });
        return { success: true, submission, upload: submission };
      },

      async submitWork(submissionInput = {}) {
        return api.submitCompletedWork(submissionInput);
      },

      async uploadDailyWorkPdf(submissionInput = {}) {
        return api.submitCompletedWork(submissionInput);
      },

      async addSubmittedWork(submissionInput = {}) {
        return api.submitCompletedWork(submissionInput);
      },

      async updateSubmittedWorkReview(submissionId, updates = {}) {
        const rows = updateRows(state.submittedWorks, item => getSubmissionKey(item) === submissionId || item.id === submissionId, item => normalizeSubmission({ ...item, ...updates }));
        setCollection('submittedWorks', rows);
        setCollection('dailyUploads', updateRows(state.dailyUploads, item => getSubmissionKey(item) === submissionId || item.id === submissionId, item => normalizeSubmission({ ...item, ...updates })));
        await updateBridgeRows(BRIDGE_KEYS.submissions, item => getSubmissionKey(item) === submissionId || item.id === submissionId, item => normalizeSubmission({ ...item, ...updates }));
        return { success: true };
      },

      async createLeaveRequest(leaveInput = {}) {
        let backendLeave = null;
        const draftLeave = normalizeLeaveRequest(leaveInput);
        try {
          const authUser = state.auth?.user || {};
          const requestedById = Number(leaveInput.requestedById || authUser.userId || authUser.id || 0) || undefined;
          const managerId = Number(leaveInput.assignedToManagerId || leaveInput.managerId || leaveInput.reportingManagerId || 0) || undefined;
          const totalDays = Number(String(draftLeave.days || leaveInput.totalDays || '').replace(/[^0-9]/g, '')) || undefined;
          backendLeave = await leaveApi.createLeave({
            requestedById,
            assignedToManagerId: managerId,
            employeeName: draftLeave.employeeName,
            employeeCode: draftLeave.employeeId || draftLeave.employeeCode || authUser.employeeCode,
            employeeRole: draftLeave.employeeRole,
            leaveType: draftLeave.leaveType,
            fromDate: draftLeave.fromDate,
            toDate: draftLeave.toDate,
            totalDays,
            reason: draftLeave.reason,
            status: 'PENDING',
            adminVisible: true,
            managerVisible: true,
            hrVisible: true,
          });
        } catch (backendError) {
          // Keep existing AsyncStorage workflow if backend is not reachable.
        }

        const leave = normalizeLeaveRequest({
          ...draftLeave,
          ...(backendLeave || {}),
          id: backendLeave?.id ? String(backendLeave.id) : draftLeave.id,
          leaveId: backendLeave?.id ? String(backendLeave.id) : draftLeave.leaveId,
          status: backendLeave?.status || draftLeave.status,
        });
        const rows = upsert(state.leaveRequests, leave, getLeaveKey);
        setCollection('leaveRequests', rows);
        await upsertBridgeRows(BRIDGE_KEYS.leaves, leave, getLeaveKey);

        const notificationTargets = [
          { role: 'Operations Head', route: 'OperationsHRMS' },
          { role: 'Admin', route: 'OperationsHRMS' },
          { role: 'HR & Administration', route: 'HRLeaveRequests' },
          { role: 'Marketing Manager', route: 'MMLeaveRequests' },
          { role: 'Sales Manager', route: 'SMLeaveRequests' },
          { role: 'CRM Manager', route: 'TMLeaveRequests' },
        ];

        await Promise.all(notificationTargets.map(target => addNotificationToState({
          role: target.role,
          title: backendLeave ? 'Backend Leave Request' : 'Leave Request',
          message: `${leave.employeeName} requested ${leave.leaveType}.`,
          category: 'Leave',
          relatedType: 'leave',
          relatedId: leave.id,
          route: target.route,
          icon: 'calendar-outline',
          read: false,
        })));
        return { success: true, leave, backend: backendLeave, message: 'Leave request sent to Manager, Admin and HR.' };
      },

      async submitLeaveRequest(leaveInput = {}) {
        return api.createLeaveRequest(leaveInput);
      },

      async requestLeave(leaveInput = {}) {
        return api.createLeaveRequest(leaveInput);
      },

      async applyLeave(leaveInput = {}) {
        return api.createLeaveRequest(leaveInput);
      },

      async addLeaveRequest(leaveInput = {}) {
        return api.createLeaveRequest(leaveInput);
      },

      async updateLeaveStatus(leaveId, status, remarks = '') {
        let backendLeave = null;
        try {
          if (isNumericId(leaveId)) {
            const backendStatus = normalizeSearchText(status).includes('approve') ? 'APPROVED' : normalizeSearchText(status).includes('reject') ? 'REJECTED' : normalizeSearchText(status).includes('cancel') ? 'CANCELLED' : 'PENDING';
            backendLeave = await leaveApi.updateLeaveStatus(leaveId, backendStatus, remarks);
          }
        } catch (backendError) {
          // Keep local update if backend fails.
        }
        const updates = { ...(backendLeave || {}), status: backendLeave?.status || status, managerRemarks: remarks, reviewedAt: nowISO() };
        const rows = updateRows(state.leaveRequests, item => getLeaveKey(item) === leaveId || item.id === leaveId, item => normalizeLeaveRequest({ ...item, ...updates }));
        setCollection('leaveRequests', rows);
        await updateBridgeRows(BRIDGE_KEYS.leaves, item => getLeaveKey(item) === leaveId || item.id === leaveId, item => normalizeLeaveRequest({ ...item, ...updates }));
        return { success: true, leave: backendLeave };
      },

      async createIssueRequest(issueInput = {}) {
        let backendIssue = null;
        const draftIssue = normalizeIssueRequest({ ...issueInput, sendTo: issueInput.sendTo || 'Operations Head', sentTo: issueInput.sentTo || 'Operations Head' });
        try {
          const authUser = state.auth?.user || {};
          const raisedById = Number(issueInput.raisedById || authUser.userId || authUser.id || 0) || undefined;
          const managerId = Number(issueInput.assignedToManagerId || issueInput.managerId || issueInput.reportingManagerId || 0) || undefined;
          backendIssue = await complaintApi.createComplaint({
            raisedById,
            assignedToManagerId: managerId,
            title: draftIssue.title,
            description: draftIssue.description || draftIssue.message,
            roleSource: draftIssue.employeeRole,
            status: 'OPEN',
            adminVisible: true,
            managerVisible: true,
          });
        } catch (backendError) {
          // Keep existing AsyncStorage workflow if backend is off.
        }
        const issue = normalizeIssueRequest({
          ...draftIssue,
          ...(backendIssue || {}),
          id: backendIssue?.id ? String(backendIssue.id) : draftIssue.id,
          issueId: backendIssue?.id ? String(backendIssue.id) : draftIssue.issueId,
          status: backendIssue?.status || draftIssue.status,
        });
        const rows = upsert(state.issueRequests, issue, getIssueKey);
        setCollection('issueRequests', rows);
        await upsertBridgeRows(BRIDGE_KEYS.issues, issue, getIssueKey);

        const notificationTargets = [
          { role: 'Operations Head', route: 'OperationsApprovals' },
          { role: 'Admin', route: 'OperationsApprovals' },
          { role: 'Marketing Manager', route: 'MMExecutiveIssues' },
          { role: 'Sales Manager', route: 'SMExecutiveIssues' },
          { role: 'CRM Manager', route: 'TMExecutiveIssues' },
        ];
        await Promise.all(notificationTargets.map(target => addNotificationToState({
          role: target.role,
          title: 'New Issue Reported',
          message: `${issue.employeeName}: ${issue.title}`,
          category: 'Issue',
          relatedType: 'issue',
          relatedId: issue.id,
          route: target.route,
          icon: 'alert-circle-outline',
          read: false,
        })));
        await addNotificationToState({
          role: issue.employeeRole,
          userId: issue.employeeId,
          title: 'Issue Sent',
          message: 'Sent to admin successfully.',
          category: 'Issue',
          relatedType: 'issue',
          relatedId: issue.id,
          route: 'MEIssueStatus',
          icon: 'paper-plane-outline',
          read: false,
        });
        return { success: true, issue, backend: backendIssue, message: 'Sent to admin successfully.' };
      },

      async raiseIssue(issueInput = {}) {
        return api.createIssueRequest(issueInput);
      },

      async submitIssue(issueInput = {}) {
        return api.createIssueRequest(issueInput);
      },

      async addIssueRequest(issueInput = {}) {
        return api.createIssueRequest(issueInput);
      },

      async updateIssueStatus(issueId, status, response = '') {
        let backendIssue = null;
        try {
          if (isNumericId(issueId)) {
            const text = normalizeSearchText(status);
            const backendStatus = text.includes('resolve') ? 'RESOLVED' : text.includes('close') ? 'CLOSED' : text.includes('reject') ? 'REJECTED' : text.includes('progress') ? 'IN_PROGRESS' : 'OPEN';
            backendIssue = await complaintApi.updateComplaintStatus(issueId, backendStatus);
          }
        } catch (backendError) {
          // Keep local update if backend fails.
        }
        const updates = { ...(backendIssue || {}), status: backendIssue?.status || status, response, reviewedAt: nowISO() };
        const rows = updateRows(state.issueRequests, item => getIssueKey(item) === issueId || item.id === issueId, item => normalizeIssueRequest({ ...item, ...updates }));
        setCollection('issueRequests', rows);
        await updateBridgeRows(BRIDGE_KEYS.issues, item => getIssueKey(item) === issueId || item.id === issueId, item => normalizeIssueRequest({ ...item, ...updates }));
        return { success: true, issue: backendIssue };
      },

      async replyIssue(issueId, reply = '', status = 'Replied') {
        return api.updateIssueRequest(issueId, { reply, response: reply, status, reviewedAt: nowISO() });
      },

      async deleteIssue(issueId) {
        const rows = state.issueRequests.filter(item => getIssueKey(item) !== issueId && item.id !== issueId && item.issueId !== issueId);
        setCollection('issueRequests', rows);
        await writeManyArrays(BRIDGE_KEYS.issues, rows);
        return { success: true };
      },

      async updateIssueRequest(issueId, updates = {}) {
        const rows = updateRows(state.issueRequests, item => getIssueKey(item) === issueId || item.id === issueId, item => normalizeIssueRequest({ ...item, ...updates }));
        setCollection('issueRequests', rows);
        await updateBridgeRows(BRIDGE_KEYS.issues, item => getIssueKey(item) === issueId || item.id === issueId, item => normalizeIssueRequest({ ...item, ...updates }));
        return { success: true };
      },

      async addNotification(notificationInput = {}) {
        return addNotificationToState(notificationInput);
      },

      getNotifications(role = '', userId = '') {
        return state.notifications.filter(item => isNotificationForRole(item, role, userId));
      },

      async markNotificationRead(notificationId) {
        const rows = state.notifications.map(item => (getNotificationKey(item) === notificationId || item.id === notificationId ? { ...item, read: true } : item));
        setCollection('notifications', rows);
        await updateBridgeRows(BRIDGE_KEYS.notifications, item => getNotificationKey(item) === notificationId || item.id === notificationId, item => ({ ...item, read: true }));
      },

      async markAllNotificationsRead(role = '', userId = '') {
        const rows = state.notifications.map(item => (isNotificationForRole(item, role, userId) ? { ...item, read: true } : item));
        setCollection('notifications', rows);
        await writeManyArrays(BRIDGE_KEYS.notifications, rows);
      },

      async addReport(reportInput = {}) {
        const report = normalizeReport(reportInput);
        const rows = upsert(state.reports, report, getReportKey);
        setCollection('reports', rows);
        await upsertBridgeRows(reportBridgeKeys(report), report, getReportKey);
        await addNotificationToState({
          role: 'Operations Head',
          title: `${report.department} Report Received`,
          message: `${report.title} received for ${report.dateKey}.`,
          category: 'Report',
          relatedType: 'report',
          relatedId: report.id,
          route: report.system === 'sales' ? 'OperationsSales' : report.system === 'marketing' ? 'OperationsMarketing' : report.system === 'crm' ? 'OperationsCRM' : 'OperationsReportsCenter',
          icon: 'document-text-outline',
          read: false,
        });
        return { success: true, report };
      },

      async sendReportToAdmin(reportInput = {}) {
        return api.addReport({ ...reportInput, sentTo: 'Operations Head' });
      },

      async sendMonthlyReportsToAdmin(reportsInput = []) {
        const reports = toArray(reportsInput).map(report => normalizeReport({ ...report, sentTo: 'Operations Head' }));
        for (const report of reports) {
          await api.addReport(report);
        }
        return { success: true, reports };
      },

      async addAdminReports(reportsInput = []) {
        return api.sendMonthlyReportsToAdmin(reportsInput);
      },

      async getReportsByDate(dateKey = todayKey(), system = '') {
        return state.reports.filter(report => {
          const item = normalizeReport(report);
          return item.dateKey === dateKey && (!system || item.system === system || normalizeSearchText(item.department).includes(normalizeSearchText(system)));
        });
      },

      getReportsBySystem(system = '') {
        return state.reports.filter(report => {
          const item = normalizeReport(report);
          return !system || item.system === normalizeSearchText(system) || normalizeSearchText(item.department).includes(normalizeSearchText(system));
        });
      },

      async addAttendanceRecord(rowInput = {}) {
        const row = normalizeAttendance(rowInput);
        const rows = upsert(state.attendanceRecords, row, getAttendanceKey);
        setCollection('attendanceRecords', rows);
        await upsertBridgeRows(BRIDGE_KEYS.attendance, row, getAttendanceKey);
        return { success: true, attendance: row };
      },

      async addPayrollRecord(rowInput = {}) {
        const row = normalizePayroll(rowInput);
        const rows = upsert(state.payrollRecords, row, getPayrollKey);
        setCollection('payrollRecords', rows);
        await upsertBridgeRows(BRIDGE_KEYS.payroll, row, getPayrollKey);
        return { success: true, payroll: row };
      },

      async addFinanceReport(reportInput = {}) {
        const report = normalizeReport({ ...reportInput, system: 'finance', department: 'Finance' });
        const rows = upsert(state.financeReports, report, getReportKey);
        setCollection('financeReports', rows);
        await upsertBridgeRows(BRIDGE_KEYS.financeReports, report, getReportKey);
        return api.addReport(report);
      },

      async createSupportTicket(ticketInput = {}) {
        const ticket = normalizeSupportTicket(ticketInput);
        const rows = upsert(state.supportTickets, ticket, getSupportKey);
        setCollection('supportTickets', rows);
        await upsertBridgeRows(BRIDGE_KEYS.supportTickets, ticket, getSupportKey);
        await addNotificationToState({
          role: 'Operations Head',
          title: 'Support Ticket',
          message: `${ticket.customerName}: ${ticket.subject}`,
          category: 'Support',
          relatedType: 'support',
          relatedId: ticket.id,
          route: 'OperationsApprovals',
          icon: 'headset-outline',
          read: false,
        });
        const issue = normalizeIssueRequest({
          id: ticket.id,
          issueId: ticket.id,
          senderId: ticket.customerId,
          senderName: ticket.customerName,
          senderRole: 'Customer',
          department: 'Customer',
          title: ticket.subject,
          message: ticket.description,
          priority: ticket.priority,
          status: ticket.status || 'Open',
          createdAt: ticket.createdAt,
          reply: ticket.reply || '',
          source: 'customer_message',
        });
        setCollection('issueRequests', upsert(state.issueRequests, issue, getIssueKey));
        await upsertBridgeRows(BRIDGE_KEYS.issues, issue, getIssueKey);
        return { success: true, ticket, issue };
      },

      async addSupportTicket(ticketInput = {}) {
        return api.createSupportTicket(ticketInput);
      },

      async sendMessageToAdmin(ticketInput = {}) {
        return api.createSupportTicket(ticketInput);
      },

      async addBookingDocument(bookingId, document = {}) {
        const docId = document.id || document.documentId || makeId('DOC');
        const doc = {
          ...document,
          id: docId,
          documentId: document.documentId || document.id || docId,
          bookingId: cleanText(bookingId || document.bookingId, ''),
          customerId: cleanText(document.customerId || document.userId, ''),
          title: cleanText(document.title || document.name, 'Booking Document'),
          name: cleanText(document.name || document.title, 'Booking Document'),
          uri: cleanText(document.uri || document.url || document.file || document.fileUri || document.documentUrl, ''),
          permission: cleanText(document.permission || document.access || document.downloadPermission, 'View Only'),
          canDownload: document.canDownload === true || normalizeSearchText(document.permission || document.access).includes('download'),
          uploadedBy: cleanText(document.uploadedBy, 'Operations Head'),
          createdAt: document.createdAt || document.uploadedAt || nowISO(),
          uploadedAt: document.uploadedAt || document.createdAt || nowISO(),
          updatedAt: nowISO(),
        };
        const rows = upsert(state.documents, doc, item => cleanText(item.id || item.documentId, makeId('DOC')));
        setCollection('documents', rows);
        await upsertBridgeRows(BRIDGE_KEYS.documents, doc, item => cleanText(item.id || item.documentId, makeId('DOC')));
        await addNotificationToState({
          role: 'customer',
          userId: doc.customerId,
          customerId: doc.customerId,
          title: 'Booking Document Uploaded',
          message: `${doc.title} is available for your booking.`,
          category: 'Document',
          relatedType: 'document',
          relatedId: doc.id,
          route: 'BookingDocumentsScreen',
          read: false,
        });
        return { success: true, document: doc };
      },

      async uploadBookingDocument(bookingId, document = {}) {
        return api.addBookingDocument(bookingId, document);
      },

      async updateBookingDocumentPermission(documentId, permission = 'View Only', updates = {}) {
        const rows = updateRows(state.documents, item => cleanText(item.id || item.documentId) === documentId, item => ({
          ...item,
          ...updates,
          permission,
          canDownload: normalizeSearchText(permission).includes('download'),
          updatedAt: nowISO(),
        }));
        setCollection('documents', rows);
        await updateBridgeRows(BRIDGE_KEYS.documents, item => cleanText(item.id || item.documentId) === documentId, item => ({
          ...item,
          ...updates,
          permission,
          canDownload: normalizeSearchText(permission).includes('download'),
          updatedAt: nowISO(),
        }));
        return { success: true, document: rows.find(item => item.id === documentId || item.documentId === documentId) };
      },

      async deleteBookingDocument(documentId) {
        const rows = state.documents.filter(item => item.id !== documentId && item.documentId !== documentId);
        setCollection('documents', rows);
        await writeManyArrays(BRIDGE_KEYS.documents, rows);
        return { success: true };
      },

      getDocumentsByBooking(bookingId) {
        return state.documents.filter(item => item.bookingId === bookingId);
      },

      saveDocument(documentOrId = {}, customerId = '') {
        const document = typeof documentOrId === 'string'
          ? (state.documents.find(item => item.id === documentOrId || item.documentId === documentOrId) || { id: documentOrId, documentId: documentOrId })
          : documentOrId;
        const doc = {
          ...document,
          id: document.id || document.documentId || makeId('SAVED_DOC'),
          documentId: document.documentId || document.id || '',
          customerId: cleanText(customerId || document.customerId, state.auth?.user?.id || ''),
          savedAt: nowISO(),
        };
        const rows = upsert(state.savedDocuments, doc, item => cleanText(item.id || item.documentId, makeId('SAVED_DOC')));
        setCollection('savedDocuments', rows);
        upsertBridgeRows(BRIDGE_KEYS.savedDocuments, doc, item => cleanText(item.id || item.documentId, makeId('SAVED_DOC'))).catch(() => {});
        return { success: true, document: doc };
      },

      unsaveDocument(documentId, customerId = '') {
        const rows = state.savedDocuments.filter(item => {
          const sameDoc = item.id === documentId || item.documentId === documentId;
          const sameCustomer = !customerId || item.customerId === customerId;
          return !(sameDoc && sameCustomer);
        });
        setCollection('savedDocuments', rows);
        writeManyArrays(BRIDGE_KEYS.savedDocuments, rows).catch(() => {});
        return { success: true };
      },

      getSavedDocumentsByCustomer(customerId = '') {
        return state.savedDocuments.filter(item => !customerId || item.customerId === customerId);
      },

      addWishlist(item = {}) {
        const row = { ...item, id: item.id || item.unitId || makeId('WISH'), customerId: item.customerId || state.auth?.user?.id || '', createdAt: item.createdAt || nowISO() };
        const rows = upsert(state.wishlist, row, item => cleanText(item.id || item.unitId, makeId('WISH')));
        setCollection('wishlist', rows);
        upsertBridgeRows(BRIDGE_KEYS.wishlist, row, item => cleanText(item.id || item.unitId, makeId('WISH'))).catch(() => {});
        return { success: true, item: row };
      },

      removeWishlist(id) {
        const rows = state.wishlist.filter(item => item.id !== id && item.unitId !== id);
        setCollection('wishlist', rows);
        writeManyArrays(BRIDGE_KEYS.wishlist, rows).catch(() => {});
        return { success: true };
      },

      toggleWishlist(item = {}) {
        const id = item.id || item.unitId;
        const exists = state.wishlist.some(row => row.id === id || row.unitId === id);
        return exists ? api.removeWishlist(id) : api.addWishlist(item);
      },

      getWishlistByCustomer(customerId = '') {
        return state.wishlist.filter(item => !customerId || item.customerId === customerId);
      },

      clearAllLocalData() {
        dispatch({ type: 'RESET_APP' });
        AsyncStorage.removeItem(APP_STATE_KEY).catch(() => {});
      },
    };

    return api;
  }, [state]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used inside AppProvider');
  return context;
}

export default AppContext;
