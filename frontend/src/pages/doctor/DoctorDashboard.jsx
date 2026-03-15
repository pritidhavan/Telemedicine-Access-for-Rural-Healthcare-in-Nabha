import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { getDoctorAppointmentsAPI, approveAppointmentAPI, rejectAppointmentAPI } from '../../services/appointmentService';
import useAuthStore from '../../store/authStore';
import { formatDate, getStatusColor } from '../../utils/helpers';
import toast from 'react-hot-toast';

export default function DoctorDashboard() {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const { data } = await getDoctorAppointmentsAPI();
      setAppointments(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      await approveAppointmentAPI(id);
      toast.success('Appointment approved!');
      fetchAppointments();
    } catch {
      toast.error('Failed to approve');
    }
  };

  const handleReject = async (id) => {
    const reason = prompt('Reason for rejection:');
    if (!reason) return;
    try {
      await rejectAppointmentAPI(id, reason);
      toast.success('Appointment rejected');
      fetchAppointments();
    } catch {
      toast.error('Failed to reject');
    }
  };

  const pending   = appointments.filter(a => a.status === 'pending');
  const approved  = appointments.filter(a => a.status === 'approved');
  const completed = appointments.filter(a => a.status === 'completed');

  const stats = [
    { label: 'Total',     value: appointments.length, icon: '📋', color: 'bg-blue-50',   text: 'text-blue-600' },
    { label: 'Pending',   value: pending.length,      icon: '⏳', color: 'bg-yellow-50', text: 'text-yellow-600' },
    { label: 'Approved',  value: approved.length,     icon: '✅', color: 'bg-green-50',  text: 'text-green-600' },
    { label: 'Completed', value: completed.length,    icon: '🏥', color: 'bg-purple-50', text: 'text-purple-600' },
  ];

  return (
    <DashboardLayout>
      {/* Banner */}
      <div className="bg-gradient-to-r from-green-700 to-green-500 rounded-2xl p-6 mb-8 text-white">
        <h3 className="text-2xl font-bold mb-1">Good day, Dr. {user?.name}! 👨‍⚕️</h3>
        <p className="text-green-100">You have <strong>{pending.length}</strong> pending appointment requests today.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((s, i) => (
          <div key={i} className={`${s.color} border rounded-2xl p-5`}>
            <div className="text-3xl mb-2">{s.icon}</div>
            <div className={`text-3xl font-bold ${s.text}`}>{s.value}</div>
            <div className="text-sm text-gray-500 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Pending Requests */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mb-6">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="font-bold text-gray-800">⏳ Pending Requests</h3>
          <button onClick={() => navigate('/doctor/appointments')}
            className="text-green-600 text-sm font-semibold hover:underline">View all</button>
        </div>
        <div className="divide-y divide-gray-50">
          {loading ? (
            <p className="text-center py-8 text-gray-400">Loading...</p>
          ) : pending.length === 0 ? (
            <div className="text-center py-10">
              <div className="text-4xl mb-2">✅</div>
              <p className="text-gray-400 text-sm">No pending requests</p>
            </div>
          ) : (
            pending.slice(0, 5).map((appt) => (
              <div key={appt._id} className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-lg">🧑</div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-gray-800">{appt.patient?.name}</p>
                  <p className="text-xs text-gray-400">{formatDate(appt.date)} · {appt.timeSlot} · {appt.type}</p>
                  {appt.symptoms && <p className="text-xs text-gray-500 mt-1 truncate">💬 {appt.symptoms}</p>}
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleApprove(appt._id)}
                    className="bg-green-600 hover:bg-green-700 text-white text-xs font-semibold px-3 py-2 rounded-xl transition">
                    ✅ Approve
                  </button>
                  <button onClick={() => handleReject(appt._id)}
                    className="bg-red-500 hover:bg-red-600 text-white text-xs font-semibold px-3 py-2 rounded-xl transition">
                    ❌ Reject
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Today's Approved */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
        <div className="px-6 py-4 border-b border-gray-100">
          <h3 className="font-bold text-gray-800">✅ Approved Appointments</h3>
        </div>
        <div className="divide-y divide-gray-50">
          {approved.length === 0 ? (
            <p className="text-center py-8 text-gray-400 text-sm">No approved appointments</p>
          ) : (
            approved.slice(0, 4).map((appt) => (
              <div key={appt._id} className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-lg">🧑</div>
                <div className="flex-1">
                  <p className="font-semibold text-sm text-gray-800">{appt.patient?.name}</p>
                  <p className="text-xs text-gray-400">{formatDate(appt.date)} · {appt.timeSlot}</p>
                </div>
                <div className="flex gap-2">
                  {appt.type === 'video' && (
                    <button
                      onClick={() => navigate(`/doctor/video/${appt.roomId}`)}
                      className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-3 py-2 rounded-xl">
                      🎥 Start Call
                    </button>
                  )}
                  <button
                    onClick={() => navigate(`/doctor/prescription/${appt._id}`)}
                    className="bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold px-3 py-2 rounded-xl">
                    💊 Prescribe
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}