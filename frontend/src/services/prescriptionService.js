import api from './api';

export const createPrescriptionAPI      = (data) => api.post('/prescriptions', data);
export const getMyPrescriptionsAPI      = ()     => api.get('/prescriptions/my');
export const getDoctorPrescriptionsAPI  = ()     => api.get('/prescriptions/doctor');