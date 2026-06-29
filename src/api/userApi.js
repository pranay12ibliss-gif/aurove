import api, { unwrap } from './api';
export const getUsers = async () => unwrap(await api.get('/users'));
export const getUserById = async id => unwrap(await api.get(`/users/${id}`));
export const createUser = async data => unwrap(await api.post('/users', data));
export const updateUser = async (id, data) => unwrap(await api.put(`/users/${id}`, data));
export const deleteUser = async id => unwrap(await api.delete(`/users/${id}`));
export default { getUsers, getUserById, createUser, updateUser, deleteUser };
