import api from './api';

export const bookAppointmentAPI        = (data)       => api.post('/appointments', data);
export const getMyAppointmentsAPI      = ()           => api.get('/appointments/my');
export const getDoctorAppointmentsAPI  = ()           => api.get('/appointments/doctor');
export const getAllAppointmentsAPI     = ()           => api.get('/appointments/all');
export const approveAppointmentAPI     = (id)         => api.put(`/appointments/${id}/approve`);
export const rejectAppointmentAPI      = (id, reason) => api.put(`/appointments/${id}/reject`, { reason });
export const getAppointmentByIdAPI     = (id)         => api.get(`/appointments/${id}`);
export const completeAppointmentAPI    = (id)         => api.put(`/appointments/${id}/complete`);