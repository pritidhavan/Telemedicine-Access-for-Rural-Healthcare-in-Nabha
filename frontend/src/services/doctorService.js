import api from './api.js';
export const getAllDoctorsAPI    = ()   => api.get('/doctors');
export const getDoctorByIdAPI   = (id) => api.get(`/doctors/${id}`);
export const getPendingDoctorsAPI = () => api.get('/doctors/pending');
export const getAllPatientsAPI   = ()   => api.get('/doctors/patients');
export const approveDoctorAPI   = (id) => api.put(`/doctors/${id}/approve`);
export const blockUserAPI       = (id) => api.put(`/doctors/${id}/block`);
export const unblockUserAPI     = (id) => api.put(`/doctors/${id}/unblock`);