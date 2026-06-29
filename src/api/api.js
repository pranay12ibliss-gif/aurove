import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const API_BASE_URL = 'http://192.168.0.25/api';

export const AUTH_KEYS = {
  TOKEN: 'AUROV_AUTH_TOKEN',
  USER: 'AUROV_USER',
  ROLE: 'AUROV_ROLE',
};

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(async config => {
  try {
    const token = await AsyncStorage.getItem(AUTH_KEYS.TOKEN);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch (error) {
    // Keep request safe even when storage fails.
  }
  return config;
});

api.interceptors.response.use(
  response => response,
  async error => {
    if (error?.response?.status === 401) {
      await AsyncStorage.multiRemove([AUTH_KEYS.TOKEN, AUTH_KEYS.USER, AUTH_KEYS.ROLE]);
    }

    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      error?.message ||
      'Network request failed. Please check backend connection.';

    return Promise.reject({ ...error, friendlyMessage: message });
  }
);

export function unwrap(response) {
  return response?.data?.data ?? response?.data ?? null;
}

export async function saveAuthSession(authData = {}) {
  const token = authData.token || authData.jwt || authData.accessToken || '';
  const role = authData.role || authData.user?.role || '';
  const user = {
    id: authData.userId || authData.id || authData.user?.id,
    userId: authData.userId || authData.id || authData.user?.id,
    customerId: authData.customerId || authData.user?.customerId,
    employeeId: authData.employeeId || authData.user?.employeeId,
    employeeCode: authData.employeeCode || authData.user?.employeeCode,
    name: authData.name || authData.user?.name,
    email: authData.email || authData.user?.email,
    phone: authData.phone || authData.user?.phone,
    role,
    backendRole: role,
    token,
  };

  const entries = [];
  if (token) entries.push([AUTH_KEYS.TOKEN, token]);
  entries.push([AUTH_KEYS.USER, JSON.stringify(user)]);
  if (role) entries.push([AUTH_KEYS.ROLE, String(role)]);
  await AsyncStorage.multiSet(entries);
  return user;
}

export default api;
