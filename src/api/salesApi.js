import api from './axios';

export const getSales     = (params)       => api.get('/api/sales', { params });
export const createSale   = (items)        => api.post('/api/sales', { items });
export const updateStatus = (id, status)   => api.patch(`/api/sales/${id}/status`, { status });