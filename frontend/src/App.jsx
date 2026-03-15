import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import ProtectedRoute from './components/layout/ProtectedRoute';
import useAuthStore from './store/authStore';

// Auth
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';

// Patient
import PatientDashboard  from './pages/patient/PatientDashboard';
import BookAppointment   from './pages/patient/BookAppointment';
import MyAppointments    from './pages/patient/MyAppointments';
import BedBooking        from './pages/patient/BedBooking';
import HealthRecords     from './pages/patient/HealthRecords';
import Pharmacy          from './pages/patient/Pharmacy';
import PatientVideo      from './pages/patient/VideoConsult';
import Feedback          from './pages/patient/Feedback';

// Doctor
import DoctorDashboard     from './pages/doctor/DoctorDashboard';
import AppointmentRequests from './pages/doctor/AppointmentRequests';
import PatientList         from './pages/doctor/PatientList';
import WritePrescription   from './pages/doctor/WritePrescription';
import DoctorVideo         from './pages/doctor/VideoConsult';
import DoctorProfile       from './pages/doctor/DoctorProfile';

// Admin
import AdminDashboard  from './pages/admin/AdminDashboard';
import ManageDoctors   from './pages/admin/ManageDoctors';
import ManagePatients  from './pages/admin/ManagePatients';
import ManageBeds      from './pages/admin/ManageBeds';
import Reports         from './pages/admin/Reports';
import Settings        from './pages/admin/Settings';

// ASHA
import ASHADashboard  from './pages/asha/ASHADashboard';
import CampManagement from './pages/asha/CampManagement';

const RoleHome = () => {
  const { user } = useAuthStore();
  if (!user) return <Navigate to="/login" />;
  const routes = {
    patient: '/patient/dashboard',
    doctor:  '/doctor/dashboard',
    admin:   '/admin/dashboard',
    asha:    '/asha/dashboard',
  };
  return <Navigate to={routes[user.role] || '/login'} />;
};

export default function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
      <Routes>
        {/* Public */}
        <Route path="/"                element={<RoleHome />} />
        <Route path="/login"           element={<Login />} />
        <Route path="/register"        element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Patient */}
        <Route path="/patient/dashboard"    element={<ProtectedRoute roles={['patient']}><PatientDashboard /></ProtectedRoute>} />
        <Route path="/patient/book"         element={<ProtectedRoute roles={['patient']}><BookAppointment /></ProtectedRoute>} />
        <Route path="/patient/appointments" element={<ProtectedRoute roles={['patient']}><MyAppointments /></ProtectedRoute>} />
        <Route path="/patient/beds"         element={<ProtectedRoute roles={['patient']}><BedBooking /></ProtectedRoute>} />
        <Route path="/patient/records"      element={<ProtectedRoute roles={['patient']}><HealthRecords /></ProtectedRoute>} />
        <Route path="/patient/pharmacy"     element={<ProtectedRoute roles={['patient']}><Pharmacy /></ProtectedRoute>} />
        <Route path="/patient/video/:roomId" element={<ProtectedRoute roles={['patient']}><PatientVideo /></ProtectedRoute>} />
        <Route path="/patient/feedback/:appointmentId" element={<ProtectedRoute roles={['patient']}><Feedback /></ProtectedRoute>} />

        {/* Doctor */}
        <Route path="/doctor/dashboard"    element={<ProtectedRoute roles={['doctor']}><DoctorDashboard /></ProtectedRoute>} />
        <Route path="/doctor/appointments" element={<ProtectedRoute roles={['doctor']}><AppointmentRequests /></ProtectedRoute>} />
        <Route path="/doctor/patients"     element={<ProtectedRoute roles={['doctor']}><PatientList /></ProtectedRoute>} />
        <Route path="/doctor/prescription/:appointmentId" element={<ProtectedRoute roles={['doctor']}><WritePrescription /></ProtectedRoute>} />
        <Route path="/doctor/video/:roomId" element={<ProtectedRoute roles={['doctor']}><DoctorVideo /></ProtectedRoute>} />
        <Route path="/doctor/profile"      element={<ProtectedRoute roles={['doctor']}><DoctorProfile /></ProtectedRoute>} />

        {/* Admin */}
        <Route path="/admin/dashboard" element={<ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/doctors"   element={<ProtectedRoute roles={['admin']}><ManageDoctors /></ProtectedRoute>} />
        <Route path="/admin/patients"  element={<ProtectedRoute roles={['admin']}><ManagePatients /></ProtectedRoute>} />
        <Route path="/admin/beds"      element={<ProtectedRoute roles={['admin']}><ManageBeds /></ProtectedRoute>} />
        <Route path="/admin/reports"   element={<ProtectedRoute roles={['admin']}><Reports /></ProtectedRoute>} />
        <Route path="/admin/settings"  element={<ProtectedRoute roles={['admin']}><Settings /></ProtectedRoute>} />

        {/* ASHA */}
        <Route path="/asha/dashboard" element={<ProtectedRoute roles={['asha']}><ASHADashboard /></ProtectedRoute>} />
        <Route path="/asha/camps"     element={<ProtectedRoute roles={['asha']}><CampManagement /></ProtectedRoute>} />

        {/* Fallback */}
        <Route path="/unauthorized" element={
          <div className="flex items-center justify-center h-screen text-2xl font-bold text-red-500">
            ⛔ Unauthorized Access
          </div>
        } />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}