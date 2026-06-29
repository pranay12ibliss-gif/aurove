import api, { unwrap } from './api';
export const createCustomer = async data => unwrap(await api.post('/customers', data));
export const getCustomers = async () => unwrap(await api.get('/customers'));
export const getCustomerById = async id => unwrap(await api.get(`/customers/${id}`));
export const updateCustomer = async (id, data) => unwrap(await api.put(`/customers/${id}`, data));
export const deleteCustomer = async id => unwrap(await api.delete(`/customers/${id}`));
export default { createCustomer, getCustomers, getCustomerById, updateCustomer, deleteCustomer };
