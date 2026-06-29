import api, { unwrap } from './api';
export const createSiteVisit = async data => unwrap(await api.post('/site-visits', data));
export const getSiteVisits = async () => unwrap(await api.get('/site-visits'));
export const getSiteVisitById = async id => unwrap(await api.get(`/site-visits/${id}`));
export const getCustomerSiteVisits = async customerId => unwrap(await api.get(`/site-visits/customer/${customerId}`));
export const updateSiteVisit = async (id, data) => unwrap(await api.put(`/site-visits/${id}`, data));
export const updateSiteVisitStatus = async (id, status) => unwrap(await api.put(`/site-visits/${id}/status?status=${encodeURIComponent(status)}`));
export const deleteSiteVisit = async id => unwrap(await api.delete(`/site-visits/${id}`));
export default { createSiteVisit, getSiteVisits, getSiteVisitById, getCustomerSiteVisits, updateSiteVisit, updateSiteVisitStatus, deleteSiteVisit };
