import api, { unwrap } from './api';
export const createProject = async data => unwrap(await api.post('/projects', data));
export const getProjects = async () => unwrap(await api.get('/projects'));
export const getProjectById = async id => unwrap(await api.get(`/projects/${id}`));
export const updateProject = async (id, data) => unwrap(await api.put(`/projects/${id}`, data));
export const deleteProject = async id => unwrap(await api.delete(`/projects/${id}`));
export default { createProject, getProjects, getProjectById, updateProject, deleteProject };
