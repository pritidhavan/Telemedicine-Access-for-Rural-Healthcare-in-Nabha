export const ROLES = {
  PATIENT: 'patient',
  DOCTOR:  'doctor',
  ADMIN:   'admin',
  ASHA:    'asha',
};

export const APPOINTMENT_STATUS = {
  PENDING:   'pending',
  APPROVED:  'approved',
  REJECTED:  'rejected',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
};

export const BED_STATUS = {
  AVAILABLE:   'available',
  OCCUPIED:    'occupied',
  MAINTENANCE: 'maintenance',
};

export const WARDS = ['general', 'icu', 'maternity', 'paediatric', 'emergency'];

export const SPECIALIZATIONS = [
  'General Physician', 'Cardiologist', 'Paediatrician',
  'Gynaecologist', 'Dermatologist', 'Orthopaedic',
  'ENT Specialist', 'Ophthalmologist', 'Psychiatrist',
  'Dentist', 'Neurologist', 'Diabetologist',
];

export const TIME_SLOTS = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '12:00 PM', '02:00 PM',
  '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM',
  '04:30 PM', '05:00 PM',
];