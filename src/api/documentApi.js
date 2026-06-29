import api, { unwrap } from './api';
export const createDocument = async data => unwrap(await api.post('/documents', data));
export const getBookingDocuments = async bookingId => unwrap(await api.get(`/documents/booking/${bookingId}`));
export const getCustomerDocuments = async customerId => unwrap(await api.get(`/documents/customer/${customerId}`));
export const updateDocumentPermissions = async (id, data) => unwrap(await api.put(`/documents/${id}/permissions`, data));
export const deleteDocument = async id => unwrap(await api.delete(`/documents/${id}`));
export default { createDocument, getBookingDocuments, getCustomerDocuments, updateDocumentPermissions, deleteDocument };
