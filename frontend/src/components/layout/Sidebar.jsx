import { NavLink, useNavigate } from 'react-router-dom';
import useAuthStore from '../../store/authStore';
import toast from 'react-hot-toast';

const menus = {
  patient: [
    { path: '/patient/dashboard',    icon: '🏠', label: 'Dashboard' },
    { path: '/patient/book',         icon: '📅', label: 'Book Appointment' },
    { path: '/patient/appointments', icon: '🗒️', label: 'My Appointments' },
    { path: '/patient/beds',         icon: '🛏️', label: 'Bed Booking' },
    { path: '/patient/records',      icon: '📋', label: 'Health Records' },
    { path: '/patient/pharmacy',     icon: '💊', label: 'Pharmacy' },
  ],
  doctor: [
    { path: '/doctor/dashboard',    icon: '🏠', label: 'Dashboard' },
    { path: '/doctor/appointments', icon: '📅', label: 'Appointments' },
    { path: '/doctor/patients',     icon: '👥', label: 'My Patients' },
    { path: '/doctor/profile',      icon: '👤', label: 'My Profile' },
  ],
  admin: [
    { path: '/admin/dashboard', icon: '🏠', label: 'Dashboard' },
    { path: '/admin/doctors',   icon: '👨‍⚕️', label: 'Manage Doctors' },
    { path: '/admin/patients',  icon: '👥', label: 'Manage Patients' },
    { path: '/admin/beds',      icon: '🛏️', label: 'Manage Beds' },
    { path: '/admin/reports',   icon: '📊', label: 'Reports' },
    { path: '/admin/settings',  icon: '⚙️', label: 'Settings' },
  ],
  asha: [
    { path: '/asha/dashboard', icon: '🏠', label: 'Dashboard' },
    { path: '/asha/camps',     icon: '🏕️', label: 'Health Camps' },
  ],
};

export default function Sidebar() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const items = menus[user?.role] || [];

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const roleColors = {
    patient: 'from-blue-800 to-blue-600',
    doctor:  'from-green-800 to-green-600',
    admin:   'from-purple-800 to-purple-600',
    asha:    'from-yellow-700 to-yellow-500',
  };

  return (
    <aside className={`fixed top-0 left-0 bottom-0 w-64 bg-gradient-to-b ${roleColors[user?.role] || 'from-green-800 to-green-600'} flex flex-col z-50 shadow-2xl`}>
      
      {/* Logo */}
      <div className="px-6 py-6 border-b border-white border-opacity-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center text-xl shadow-lg">
            🌿
          </div>
          <div>
            <h1 className="text-white font-bold text-lg leading-tight">NabhaSehat</h1>
            <p className="text-white text-opacity-60 text-xs uppercase tracking-wider">Rural Telemedicine</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        <p className="text-white text-opacity-40 text-xs uppercase tracking-widest px-3 mb-3">Menu</p>
        {items.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl mb-1 text-sm font-medium transition-all ${
                isActive
                  ? 'bg-white bg-opacity-20 text-white shadow-md'
                  : 'text-white text-opacity-70 hover:bg-white hover:bg-opacity-10 hover:text-white'
              }`
            }
          >
            <span className="text-lg w-6 text-center">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* User + Logout */}
      <div className="px-3 py-4 border-t border-white border-opacity-10">
        <div className="flex items-center gap-3 px-3 py-3 bg-white bg-opacity-10 rounded-xl mb-3">
          <div className="w-9 h-9 rounded-full bg-yellow-400 flex items-center justify-center text-sm font-bold text-white flex-shrink-0">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="overflow-hidden">
            <p className="text-white text-sm font-semibold truncate">{user?.name}</p>
            <p className="text-white text-opacity-50 text-xs capitalize">{user?.role}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-2 rounded-xl text-white text-opacity-70 hover:bg-white hover:bg-opacity-10 hover:text-white transition text-sm font-medium"
        >
          <span>🚪</span> Logout
        </button>
      </div>
    </aside>
  );
}