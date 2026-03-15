import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { getMyAppointmentsAPI } from '../../services/appointmentService';
import { getAllDoctorsAPI } from '../../services/doctorService';
import useAuthStore from '../../store/authStore';
import { formatDate, getStatusColor } from '../../utils/helpers';

export default function PatientDashboard() {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [apptRes, docRes] = await Promise.all([
          getMyAppointmentsAPI(),
          getAllDoctorsAPI()
        ]);
        setAppointments(apptRes.data);
        setDoctors(docRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const stats = [
    { label: 'Total Appointments', value: appointments.length, icon: '📅', color: 'bg-blue-50 border-blue-100', text: 'text-blue-600' },
    { label: 'Upcoming',  value: appointments.filter(a => a.status === 'approved').length,  icon: '✅', color: 'bg-green-50 border-green-100',  text: 'text-green-600' },
    { label: 'Pending',   value: appointments.filter(a => a.status === 'pending').length,   icon: '⏳', color: 'bg-yellow-50 border-yellow-100', text: 'text-yellow-600' },
    { label: 'Completed', value: appointments.filter(a => a.status === 'completed').length, icon: '🏥', color: 'bg-purple-50 border-purple-100', text: 'text-purple-600' },
  ];

  return (
    <DashboardLayout>
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-green-700 to-green-500 rounded-2xl p-6 mb-8 text-white flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold mb-1">Welcome, {user?.name}! 👋</h3>
          <p className="text-green-100">Your health is our priority. How can we help you today?</p>
        </div>
        <div className="hidden md:flex gap-3">
          <button onClick={() => navigate('/patient/book')}
            className="bg-white text-green-700 font-semibold px-5 py-2 rounded-xl hover:bg-green-50 transition text-sm">
            📅 Book Appointment
          </button>
          <button onClick={() => navigate('/patient/beds')}
            className="bg-green-600 text-white font-semibold px-5 py-2 rounded-xl hover:bg-green-800 transition text-sm border border-white border-opacity-30">
            🛏️ Book Bed
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((s, i) => (
          <div key={i} className={`${s.color} border rounded-2xl p-5`}>
            <div className="text-3xl mb-2">{s.icon}</div>
            <div className={`text-3xl font-bold ${s.text}`}>{loading ? '...' : s.value}</div>
            <div className="text-sm text-gray-500 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Appointments */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <h3 className="font-bold text-gray-800">Recent Appointments</h3>
            <button onClick={() => navigate('/patient/appointments')}
              className="text-green-600 text-sm font-semibold hover:underline">View all</button>
          </div>
          <div className="divide-y divide-gray-50">
            {loading ? (
              <p className="text-center text-gray-400 py-8">Loading...</p>
            ) : appointments.length === 0 ? (
              <div className="text-center py-10">
                <div className="text-4xl mb-2">📅</div>
                <p className="text-gray-400 text-sm">No appointments yet</p>
                <button onClick={() => navigate('/patient/book')}
                  className="mt-3 bg-green-600 text-white text-sm px-4 py-2 rounded-xl">
                  Book Now
                </button>
              </div>
            ) : (
              appointments.slice(0, 4).map((appt) => (
                <div key={appt._id} className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-lg flex-shrink-0">
                    👨‍⚕️
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-gray-800 truncate">
                      Dr. {appt.doctor?.name}
                    </p>
                    <p className="text-xs text-gray-400">{formatDate(appt.date)} · {appt.timeSlot}</p>
                  </div>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${getStatusColor(appt.status)}`}>
                    {appt.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Available Doctors */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <h3 className="font-bold text-gray-800">Doctors Available</h3>
            <span className="text-xs text-green-600 font-semibold">● {doctors.length} online</span>
          </div>
          <div className="divide-y divide-gray-50">
            {doctors.length === 0 ? (
              <p className="text-center text-gray-400 py-8 text-sm">No doctors available</p>
            ) : (
              doctors.slice(0, 4).map((doc) => (
                <div key={doc._id} className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-lg flex-shrink-0">
                    👨‍⚕️
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-gray-800">Dr. {doc.name}</p>
                    <p className="text-xs text-gray-400">{doc.specialization}</p>
                  </div>
                  <button
                    onClick={() => navigate('/patient/book')}
                    className="bg-green-600 hover:bg-green-700 text-white text-xs font-semibold px-3 py-2 rounded-xl transition">
                    Book
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Health Tips */}
      <div className="mt-6 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h3 className="font-bold text-gray-800 mb-4">🌿 Health Tips for Nabha</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon: '🦟', title: 'Dengue Alert', tip: 'Cases rising in Punjab. Use mosquito nets and remove standing water.', color: 'bg-red-50' },
            { icon: '🌾', title: "Farmer's Health", tip: 'Free pesticide exposure screening at Nabha PHC every Thursday.', color: 'bg-yellow-50' },
            { icon: '💉', title: 'Vaccination Drive', tip: 'Polio camp for children under 5 — 20 March at Nabha Community Center.', color: 'bg-blue-50' },
          ].map((tip, i) => (
            <div key={i} className={`${tip.color} rounded-xl p-4`}>
              <div className="text-2xl mb-2">{tip.icon}</div>
              <p className="font-semibold text-sm text-gray-800 mb-1">{tip.title}</p>
              <p className="text-xs text-gray-500">{tip.tip}</p>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}