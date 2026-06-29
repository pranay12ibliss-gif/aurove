import api, { unwrap } from './api';
export const createBooking = async data => unwrap(await api.post('/bookings', data));
export const getBookings = async () => unwrap(await api.get('/bookings'));
export const getBookingById = async id => unwrap(await api.get(`/bookings/${id}`));
export const getCustomerBookings = async customerId => unwrap(await api.get(`/bookings/customer/${customerId}`));
export const updateBooking = async (id, data) => unwrap(await api.put(`/bookings/${id}`, data));
export const updateBookingStatus = async (id, status) => unwrap(await api.put(`/bookings/${id}/status?status=${encodeURIComponent(status)}`));
export const deleteBooking = async id => unwrap(await api.delete(`/bookings/${id}`));
export default { createBooking, getBookings, getBookingById, getCustomerBookings, updateBooking, updateBookingStatus, deleteBooking };
