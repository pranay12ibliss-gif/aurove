import api, { unwrap } from './api';
export const createComplaint = async data => unwrap(await api.post('/complaints', data));
export const getComplaints = async () => unwrap(await api.get('/complaints'));
export const getAdminComplaints = async () => unwrap(await api.get('/complaints/admin'));
export const getManagerComplaints = async managerId => unwrap(await api.get(`/complaints/manager/${managerId}`));
export const getUserComplaints = async userId => unwrap(await api.get(`/complaints/user/${userId}`));
export const updateComplaintStatus = async (id, status) => unwrap(await api.put(`/complaints/${id}/status?status=${encodeURIComponent(status)}`));
export const deleteComplaint = async id => unwrap(await api.delete(`/complaints/${id}`));
export default { createComplaint, getComplaints, getAdminComplaints, getManagerComplaints, getUserComplaints, updateComplaintStatus, deleteComplaint };
