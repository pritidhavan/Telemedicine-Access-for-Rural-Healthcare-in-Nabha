import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { getDoctorAppointmentsAPI, approveAppointmentAPI, rejectAppointmentAPI } from '../../services/appointmentService';
import { formatDate, getStatusColor } from '../../utils/helpers';
import toast from 'react-hot-toast';

export default function AppointmentRequests() {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading]           = useState(true);
  const [filter, setFilter]             = useState('all');

  useEffect(() => { fetchAppointments(); }, []);

  const fetchAppointments = async () => {
    try {
      const { data } = await getDoctorAppointmentsAPI();
      setAppointments(data);
    } catch { toast.error('Failed to load'); }
    finally { setLoading(false); }
  };

  const handleApprove = async (id) => {
    try {
      await approveAppointmentAPI(id);
      toast.success('Appointment approved!');
      fetchAppointments();
    } catch { toast.error('Failed'); }
  };

  const handleReject = async (id) => {
    const reason = prompt('Reason for rejection:');
    if (!reason) return;
    try {
      await rejectAppointmentAPI(id, reason);
      toast.success('Appointment rejected');
      fetchAppointments();
    } catch { toast.error('Failed'); }
  };

  const filtered = filter === 'all'
    ? appointments
    : appointments.filter(a => a.status === filter);

  const counts = {
    all:       appointments.length,
    pending:   appointments.filter(a => a.status === 'pending').length,
    approved:  appointments.filter(a => a.status === 'approved').length,
    completed: appointments.filter(a => a.status === 'completed').length,
    rejected:  appointments.filter(a => a.status === 'rejected').length,
  };

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto">

        <div className="bg-gradient-to-r from-green-700 to-green-500 rounded-2xl p-6 mb-6 text-white">
          <h3 className="text-2xl font-bold mb-1">Appointment Requests 📅</h3>
          <p className="text-green-100">Manage all patient appointment requests</p>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {['all','pending','approved','completed','rejected'].map(s => (
            <button key={s}
              onClick={() => setFilter(s)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold capitalize border-2 transition ${
                filter === s
                  ? 'border-green-500 bg-green-50 text-green-700'
                  : 'border-gray-200 text-gray-500 hover:border-gray-300'
              }`}>
              {s}
              <span className="ml-2 bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full">
                {counts[s]}
              </span>
            </button>
          ))}
        </div>

        {/* List */}
        <div className="space-y-4">
          {loading ? (
            <div className="text-center py-16 text-gray-400">
              <div className="text-4xl mb-2">⏳</div><p>Loading...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
              <div className="text-5xl mb-3">📅</div>
              <p className="text-gray-500 font-semibold">No appointments found</p>
            </div>
          ) : (
            filtered.map(appt => (
              <div key={appt._id}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-2xl flex-shrink-0">
                    🧑
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <h4 className="font-bold text-gray-800">{appt.patient?.name}</h4>
                        <p className="text-xs text-gray-400">
                          Age: {appt.patient?.age || '—'} · {appt.patient?.gender || '—'} · {appt.patient?.village || '—'}
                        </p>
                      </div>
                      <span className={`text-xs font-bold px-3 py-1 rounded-full capitalize flex-shrink-0 ${getStatusColor(appt.status)}`}>
                        {appt.status}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-3 text-xs text-gray-500 mb-3">
                      <span>📅 {formatDate(appt.date)}</span>
                      <span>🕐 {appt.timeSlot}</span>
                      <span>{appt.type === 'video' ? '🎥 Video' : '🏥 In-Person'}</span>
                    </div>

                    {appt.symptoms && (
                      <div className="bg-yellow-50 rounded-xl px-3 py-2 text-xs text-gray-600 mb-3">
                        💬 <strong>Symptoms:</strong> {appt.symptoms}
                      </div>
                    )}

                    {appt.status === 'rejected' && appt.rejectionReason && (
                      <div className="bg-red-50 rounded-xl px-3 py-2 text-xs text-red-600 mb-3">
                        ❌ <strong>Reason:</strong> {appt.rejectionReason}
                      </div>
                    )}

                    <div className="flex gap-2 flex-wrap">
                      {appt.status === 'pending' && (
                        <>
                          <button onClick={() => handleApprove(appt._id)}
                            className="bg-green-600 hover:bg-green-700 text-white text-xs font-semibold px-4 py-2 rounded-xl transition">
                            ✅ Approve
                          </button>
                          <button onClick={() => handleReject(appt._id)}
                            className="bg-red-500 hover:bg-red-600 text-white text-xs font-semibold px-4 py-2 rounded-xl transition">
                            ❌ Reject
                          </button>
                        </>
                      )}
                      {appt.status === 'approved' && (
                        <>
                          {appt.type === 'video' && (
                            <button onClick={() => navigate(`/doctor/video/${appt.roomId}`)}
                              className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2 rounded-xl transition">
                              🎥 Start Call
                            </button>
                          )}
                          <button onClick={() => navigate(`/doctor/prescription/${appt._id}`)}
                            className="bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold px-4 py-2 rounded-xl transition">
                            💊 Write Prescription
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}