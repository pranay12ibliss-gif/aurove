import api, { unwrap, saveAuthSession } from './api';

export async function login(email, password) {
  const response = await api.post('/auth/login', { email, password });
  const data = unwrap(response);
  await saveAuthSession(data);
  return data;
}

export async function register(data) {
  const response = await api.post('/auth/register', data);
  const auth = unwrap(response);
  await saveAuthSession(auth);
  return auth;
}

export default { login, register };
