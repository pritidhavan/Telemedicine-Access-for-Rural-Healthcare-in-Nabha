import { useLocation } from 'react-router-dom';
import useAuthStore from '../../store/authStore';

const pageTitles = {
  '/patient/dashboard':    { title: 'Dashboard',        sub: 'Welcome back!' },
  '/patient/book':         { title: 'Book Appointment', sub: 'Schedule a consultation' },
  '/patient/appointments': { title: 'My Appointments',  sub: 'View all your appointments' },
  '/patient/beds':         { title: 'Bed Booking',      sub: 'Check bed availability' },
  '/patient/records':      { title: 'Health Records',   sub: 'Your medical history' },
  '/patient/pharmacy':     { title: 'Pharmacy',         sub: 'Order medicines' },
  '/doctor/dashboard':     { title: 'Dashboard',        sub: 'Manage your practice' },
  '/doctor/appointments':  { title: 'Appointments',     sub: 'Review requests' },
  '/doctor/patients':      { title: 'My Patients',      sub: 'Patient list' },
  '/doctor/profile':       { title: 'My Profile',       sub: 'Update your details' },
  '/admin/dashboard':      { title: 'Admin Dashboard',  sub: 'System overview' },
  '/admin/doctors':        { title: 'Manage Doctors',   sub: 'Approve and manage doctors' },
  '/admin/patients':       { title: 'Manage Patients',  sub: 'All registered patients' },
  '/admin/beds':           { title: 'Manage Beds',      sub: 'Bed availability management' },
  '/admin/reports':        { title: 'Reports',          sub: 'Analytics and statistics' },
  '/admin/settings':       { title: 'Settings',         sub: 'System configuration' },
  '/asha/dashboard':       { title: 'ASHA Dashboard',   sub: 'Community health overview' },
  '/asha/camps':           { title: 'Health Camps',     sub: 'Manage upcoming camps' },
};

export default function Topbar() {
  const { user } = useAuthStore();
  const location = useLocation();
  const page = pageTitles[location.pathname] || { title: 'NabhaSehat', sub: '' };
  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });

  return (
    <header className="bg-white border-b border-gray-100 px-8 py-4 flex items-center justify-between sticky top-0 z-40 shadow-sm">
      <div>
        <h2 className="text-xl font-bold text-gray-800">{page.title}</h2>
        <p className="text-sm text-gray-400">{page.sub} · {today}</p>
      </div>
      <div className="flex items-center gap-4">
        <button
          onClick={() => alert('📞 Emergency: 108')}
          className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white text-sm font-semibold px-4 py-2 rounded-xl transition animate-pulse"
        >
          🚨 Emergency
        </button>
        <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2">
          <div className="w-8 h-8 rounded-full bg-green-700 flex items-center justify-center text-white text-sm font-bold">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-700">{user?.name}</p>
            <p className="text-xs text-gray-400 capitalize">{user?.role}</p>
          </div>
        </div>
      </div>
    </header>
  );
}