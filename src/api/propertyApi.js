import api, { unwrap } from './api';
export const createProperty = async data => unwrap(await api.post('/properties', data));
export const getProperties = async () => unwrap(await api.get('/properties'));
export const getPropertyById = async id => unwrap(await api.get(`/properties/${id}`));
export const getPropertiesByProject = async projectId => unwrap(await api.get(`/properties/project/${projectId}`));
export const updateProperty = async (id, data) => unwrap(await api.put(`/properties/${id}`, data));
export const deleteProperty = async id => unwrap(await api.delete(`/properties/${id}`));
export default { createProperty, getProperties, getPropertyById, getPropertiesByProject, updateProperty, deleteProperty };
