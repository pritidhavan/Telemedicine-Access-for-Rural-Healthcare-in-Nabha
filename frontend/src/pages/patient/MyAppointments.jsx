import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { getMyAppointmentsAPI } from '../../services/appointmentService';
import { formatDate, getStatusColor } from '../../utils/helpers';

export default function MyAppointments() {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    getMyAppointmentsAPI()
      .then(({ data }) => setAppointments(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = filter === 'all'
    ? appointments
    : appointments.filter(a => a.status === filter);

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="bg-gradient-to-r from-blue-700 to-blue-500 rounded-2xl p-6 mb-6 text-white flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold mb-1">My Appointments 📅</h3>
            <p className="text-blue-100">Track all your consultations in one place</p>
          </div>
          <button
            onClick={() => navigate('/patient/book')}
            className="bg-white text-blue-700 font-bold px-5 py-2 rounded-xl text-sm hover:bg-blue-50 transition">
            + Book New
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {['all', 'pending', 'approved', 'completed', 'rejected'].map(s => (
            <button key={s}
              onClick={() => setFilter(s)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold capitalize border-2 transition ${
                filter === s
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 text-gray-500 hover:border-gray-300'
              }`}>
              {s}
              <span className="ml-2 bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full">
                {s === 'all' ? appointments.length : appointments.filter(a => a.status === s).length}
              </span>
            </button>
          ))}
        </div>

        {/* Appointments List */}
        <div className="space-y-4">
          {loading ? (
            <div className="text-center py-16 text-gray-400">
              <div className="text-4xl mb-3">⏳</div>
              <p>Loading appointments...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
              <div className="text-5xl mb-3">📅</div>
              <p className="text-gray-500 font-semibold">No appointments found</p>
              <button onClick={() => navigate('/patient/book')}
                className="mt-4 bg-green-600 text-white px-6 py-2 rounded-xl text-sm font-semibold">
                Book Now
              </button>
            </div>
          ) : (
            filtered.map(appt => (
              <div key={appt._id}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition">
                <div className="flex items-start gap-4">
                  {/* Doctor Avatar */}
                  <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center text-3xl flex-shrink-0">
                    👨‍⚕️
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <h4 className="font-bold text-gray-800">Dr. {appt.doctor?.name}</h4>
                        <p className="text-sm text-gray-500">{appt.doctor?.specialization}</p>
                      </div>
                      <span className={`text-xs font-bold px-3 py-1 rounded-full capitalize flex-shrink-0 ${getStatusColor(appt.status)}`}>
                        {appt.status}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-3 text-xs text-gray-500 mb-3">
                      <span>📅 {formatDate(appt.date)}</span>
                      <span>🕐 {appt.timeSlot}</span>
                      <span>{appt.type === 'video' ? '🎥 Video' : '🏥 In-Person'}</span>
                      {appt.fee === 0
                        ? <span className="text-green-600 font-semibold">✅ Free</span>
                        : <span className="text-blue-600 font-semibold">₹{appt.fee}</span>
                      }
                    </div>

                    {appt.symptoms && (
                      <p className="text-xs text-gray-500 bg-gray-50 rounded-xl px-3 py-2 mb-3">
                        💬 <strong>Symptoms:</strong> {appt.symptoms}
                      </p>
                    )}

                    {appt.status === 'rejected' && appt.rejectionReason && (
                      <p className="text-xs text-red-600 bg-red-50 rounded-xl px-3 py-2 mb-3">
                        ❌ <strong>Reason:</strong> {appt.rejectionReason}
                      </p>
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-2 flex-wrap">
                      {appt.status === 'approved' && appt.type === 'video' && (
                        <button
                          onClick={() => navigate(`/patient/video/${appt.roomId}`)}
                          className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2 rounded-xl transition">
                          🎥 Join Video Call
                        </button>
                      )}
                      {appt.status === 'completed' && !appt.prescription && (
                        <button
                          onClick={() => navigate(`/patient/feedback/${appt._id}`)}
                          className="bg-yellow-500 hover:bg-yellow-600 text-white text-xs font-semibold px-4 py-2 rounded-xl transition">
                          ⭐ Give Feedback
                        </button>
                      )}
                      {appt.prescription && (
                        <button
                          onClick={() => navigate(`/patient/records`)}
                          className="bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold px-4 py-2 rounded-xl transition">
                          💊 View Prescription
                        </button>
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