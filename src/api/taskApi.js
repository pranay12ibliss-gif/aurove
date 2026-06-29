import api, { unwrap } from './api';
export const createTask = async data => unwrap(await api.post('/tasks', data));
export const getTasks = async () => unwrap(await api.get('/tasks'));
export const getTaskById = async id => unwrap(await api.get(`/tasks/${id}`));
export const getAssignedTasks = async userId => unwrap(await api.get(`/tasks/assigned/${userId}`));
export const updateTask = async (id, data) => unwrap(await api.put(`/tasks/${id}`, data));
export const updateTaskStatus = async (id, status) => unwrap(await api.put(`/tasks/${id}/status?status=${encodeURIComponent(status)}`));
export const deleteTask = async id => unwrap(await api.delete(`/tasks/${id}`));
export default { createTask, getTasks, getTaskById, getAssignedTasks, updateTask, updateTaskStatus, deleteTask };
