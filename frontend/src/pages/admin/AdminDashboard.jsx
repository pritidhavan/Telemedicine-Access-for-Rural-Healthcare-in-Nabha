import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { getAllAppointmentsAPI } from '../../services/appointmentService';
import { getAllDoctorsAPI, getPendingDoctorsAPI, getAllPatientsAPI, approveDoctorAPI, blockUserAPI } from '../../services/doctorService';
import { getAllBedsAPI } from '../../services/bedService';
import { formatDate, getStatusColor } from '../../utils/helpers';
import toast from 'react-hot-toast';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ doctors: 0, patients: 0, appointments: 0, beds: 0, pendingDoctors: 0 });
  const [pendingDoctors, setPendingDoctors] = useState([]);
  const [recentAppointments, setRecentAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      const [docRes, patRes, apptRes, bedRes, pendRes] = await Promise.all([
        getAllDoctorsAPI(),
        getAllPatientsAPI(),
        getAllAppointmentsAPI(),
        getAllBedsAPI(),
        getPendingDoctorsAPI(),
      ]);
      setStats({
        doctors: docRes.data.length,
        patients: patRes.data.length,
        appointments: apptRes.data.length,
        beds: bedRes.data.filter(b => b.status === 'available').length,
        pendingDoctors: pendRes.data.length,
      });
      setPendingDoctors(pendRes.data);
      setRecentAppointments(apptRes.data.slice(0, 5));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleApproveDoctor = async (id) => {
    try {
      await approveDoctorAPI(id);
      toast.success('Doctor approved!');
      fetchAll();
    } catch {
      toast.error('Failed to approve');
    }
  };

  const handleBlockUser = async (id) => {
    if (!window.confirm('Block this user?')) return;
    try {
      await blockUserAPI(id);
      toast.success('User blocked');
      fetchAll();
    } catch {
      toast.error('Failed to block');
    }
  };

  const statCards = [
    { label: 'Total Doctors',   value: stats.doctors,        icon: '👨‍⚕️', color: 'bg-green-50',  text: 'text-green-700',  path: '/admin/doctors' },
    { label: 'Total Patients',  value: stats.patients,       icon: '👥',   color: 'bg-blue-50',   text: 'text-blue-700',   path: '/admin/patients' },
    { label: 'Appointments',    value: stats.appointments,   icon: '📅',   color: 'bg-purple-50', text: 'text-purple-700', path: null },
    { label: 'Available Beds',  value: stats.beds,           icon: '🛏️',   color: 'bg-yellow-50', text: 'text-yellow-700', path: '/admin/beds' },
    { label: 'Pending Doctors', value: stats.pendingDoctors, icon: '⏳',   color: 'bg-red-50',    text: 'text-red-700',    path: '/admin/doctors' },
  ];

  return (
    <DashboardLayout>
      {/* Banner */}
      <div className="bg-gradient-to-r from-purple-700 to-purple-500 rounded-2xl p-6 mb-8 text-white">
        <h3 className="text-2xl font-bold mb-1">Admin Dashboard 🏥</h3>
        <p className="text-purple-100">
          {stats.pendingDoctors > 0
            ? `⚠️ ${stats.pendingDoctors} doctor(s) waiting for approval`
            : '✅ All systems running smoothly'}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        {statCards.map((s, i) => (
          <div key={i}
            onClick={() => s.path && navigate(s.path)}
            className={`${s.color} border rounded-2xl p-5 ${s.path ? 'cursor-pointer hover:shadow-md transition' : ''}`}>
            <div className="text-3xl mb-2">{s.icon}</div>
            <div className={`text-3xl font-bold ${s.text}`}>{loading ? '...' : s.value}</div>
            <div className="text-xs text-gray-500 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Doctor Approvals */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <h3 className="font-bold text-gray-800">⏳ Pending Doctor Approvals</h3>
            <button onClick={() => navigate('/admin/doctors')}
              className="text-purple-600 text-sm font-semibold hover:underline">View all</button>
          </div>
          <div className="divide-y divide-gray-50">
            {pendingDoctors.length === 0 ? (
              <div className="text-center py-10">
                <div className="text-4xl mb-2">✅</div>
                <p className="text-gray-400 text-sm">No pending approvals</p>
              </div>
            ) : (
              pendingDoctors.slice(0, 4).map((doc) => (
                <div key={doc._id} className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-lg">👨‍⚕️</div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-gray-800">Dr. {doc.name}</p>
                    <p className="text-xs text-gray-400">{doc.specialization} · {doc.qualification}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => handleApproveDoctor(doc._id)}
                      className="bg-green-600 text-white text-xs font-semibold px-3 py-2 rounded-xl hover:bg-green-700">
                      ✅ Approve
                    </button>
                    <button onClick={() => handleBlockUser(doc._id)}
                      className="bg-red-500 text-white text-xs font-semibold px-3 py-2 rounded-xl hover:bg-red-600">
                      🚫 Block
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Appointments */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
          <div className="px-6 py-4 border-b border-gray-100">
            <h3 className="font-bold text-gray-800">📋 Recent Appointments</h3>
          </div>
          <div className="divide-y divide-gray-50">
            {recentAppointments.length === 0 ? (
              <p className="text-center py-8 text-gray-400 text-sm">No appointments yet</p>
            ) : (
              recentAppointments.map((appt) => (
                <div key={appt._id} className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50">
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-gray-800">{appt.patient?.name}</p>
                    <p className="text-xs text-gray-400">Dr. {appt.doctor?.name} · {formatDate(appt.date)}</p>
                  </div>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${getStatusColor(appt.status)}`}>
                    {appt.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}