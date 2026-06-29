import api, { unwrap } from './api';

export const createLeave = async data => unwrap(await api.post('/leaves', data));
export const getLeaves = async () => unwrap(await api.get('/leaves'));
export const getAdminLeaves = async () => unwrap(await api.get('/leaves/admin'));
export const getHrLeaves = async () => unwrap(await api.get('/leaves/hr'));
export const getManagerLeaves = async managerId => unwrap(await api.get(`/leaves/manager/${managerId}`));
export const getUserLeaves = async userId => unwrap(await api.get(`/leaves/user/${userId}`));
export const updateLeaveStatus = async (id, status, remarks = '') => unwrap(await api.put(`/leaves/${id}/status?status=${encodeURIComponent(status)}&remarks=${encodeURIComponent(remarks)}`));
export const deleteLeave = async id => unwrap(await api.delete(`/leaves/${id}`));

export default {
  createLeave,
  getLeaves,
  getAdminLeaves,
  getHrLeaves,
  getManagerLeaves,
  getUserLeaves,
  updateLeaveStatus,
  deleteLeave,
};
