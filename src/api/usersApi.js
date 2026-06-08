import api from './axios';

export const getUser    = (id)       => api.get(`/api/users/${id}`);
export const updateUser = (id, data) => api.put(`/api/users/${id}`, data);
export const patchUser  = (id, data) => api.patch(`/api/users/${id}`, data);