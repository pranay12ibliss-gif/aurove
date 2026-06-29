import api, { unwrap } from './api';
export const createOrder = async data => unwrap(await api.post('/payments/create-order', data));
export const verifyPayment = async data => unwrap(await api.post('/payments/verify', data));
export const getPaymentHistory = async () => unwrap(await api.get('/payments/history'));
export const getCustomerPayments = async customerId => unwrap(await api.get(`/payments/customer/${customerId}`));
export const getBookingPayments = async bookingId => unwrap(await api.get(`/payments/booking/${bookingId}`));
export const createPayment = async data => unwrap(await api.post('/payments', data));
export default { createOrder, verifyPayment, getPaymentHistory, getCustomerPayments, getBookingPayments, createPayment };
