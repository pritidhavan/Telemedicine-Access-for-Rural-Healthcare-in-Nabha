import api from './api.js';
export const getAllBedsAPI  = ()       => api.get('/beds');
export const createBedAPI  = (data)   => api.post('/beds', data);
export const bookBedAPI    = (data)   => api.post('/beds/book', data);
export const releaseBedAPI = (id)     => api.put(`/beds/${id}/release`);
export const updateBedAPI  = (id, data) => api.put(`/beds/${id}`, data);