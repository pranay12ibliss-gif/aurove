import api, { unwrap } from './api';
export const createNotification = async data => unwrap(await api.post('/notifications', data));
export const getNotifications = async () => unwrap(await api.get('/notifications'));
export const getUserNotifications = async userId => unwrap(await api.get(`/notifications/user/${userId}`));
export const markNotificationRead = async id => unwrap(await api.put(`/notifications/${id}/read`));
export const deleteNotification = async id => unwrap(await api.delete(`/notifications/${id}`));
export default { createNotification, getNotifications, getUserNotifications, markNotificationRead, deleteNotification };
