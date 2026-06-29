import api, { unwrap } from './api';
export const createEmployee = async data => unwrap(await api.post('/employees', data));
export const getEmployees = async () => unwrap(await api.get('/employees'));
export const getEmployeeById = async id => unwrap(await api.get(`/employees/${id}`));
export const getEmployeesByRole = async role => unwrap(await api.get(`/employees/role/${role}`));
export const getEmployeesByManager = async managerId => unwrap(await api.get(`/employees/manager/${managerId}`));
export const updateEmployee = async (id, data) => unwrap(await api.put(`/employees/${id}`, data));
export const deleteEmployee = async id => unwrap(await api.delete(`/employees/${id}`));
export default { createEmployee, getEmployees, getEmployeeById, getEmployeesByRole, getEmployeesByManager, updateEmployee, deleteEmployee };
