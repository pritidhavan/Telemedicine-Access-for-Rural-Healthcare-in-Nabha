import { useEffect, useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { getMyPrescriptionsAPI } from '../../services/prescriptionService';
import { getMyAppointmentsAPI } from '../../services/appointmentService';
import { formatDate } from '../../utils/helpers';

export default function HealthRecords() {
  const [prescriptions, setPrescriptions] = useState([]);
  const [appointments, setAppointments]   = useState([]);
  const [loading, setLoading]             = useState(true);
  const [activeTab, setActiveTab]         = useState('prescriptions');

  useEffect(() => {
    Promise.all([getMyPrescriptionsAPI(), getMyAppointmentsAPI()])
      .then(([pRes, aRes]) => {
        setPrescriptions(pRes.data);
        setAppointments(aRes.data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="bg-gradient-to-r from-purple-700 to-purple-500 rounded-2xl p-6 mb-6 text-white">
          <h3 className="text-2xl font-bold mb-1">Health Records 📋</h3>
          <p className="text-purple-100">Your complete medical history in one place</p>
        </div>

        {/* Vitals */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { icon: '❤️',  label: 'Blood Pressure', value: '120/80', unit: 'mmHg', color: 'bg-red-50',    text: 'text-red-600' },
            { icon: '🩸',  label: 'Blood Sugar',    value: '98',     unit: 'mg/dL', color: 'bg-pink-50',  text: 'text-pink-600' },
            { icon: '⚖️',  label: 'Weight',         value: '70',     unit: 'kg',    color: 'bg-blue-50',  text: 'text-blue-600' },
            { icon: '🌡️', label: 'Temperature',    value: '98.4',   unit: '°F',    color: 'bg-orange-50', text: 'text-orange-600' },
          ].map((v, i) => (
            <div key={i} className={`${v.color} border rounded-2xl p-4 text-center`}>
              <div className="text-3xl mb-2">{v.icon}</div>
              <div className={`text-2xl font-bold ${v.text}`}>{v.value}</div>
              <div className="text-xs text-gray-500">{v.unit}</div>
              <div className="text-xs text-gray-400 mt-1">{v.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {[
            { key: 'prescriptions', label: '💊 Prescriptions', count: prescriptions.length },
            { key: 'appointments',  label: '📅 Visit History',  count: appointments.length },
          ].map(tab => (
            <button key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-5 py-2 rounded-xl text-sm font-semibold border-2 transition ${
                activeTab === tab.key
                  ? 'border-purple-500 bg-purple-50 text-purple-700'
                  : 'border-gray-200 text-gray-500 hover:border-gray-300'
              }`}>
              {tab.label}
              <span className="ml-2 bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full">
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Prescriptions Tab */}
        {activeTab === 'prescriptions' && (
          <div className="space-y-4">
            {loading ? (
              <div className="text-center py-12 text-gray-400">⏳ Loading...</div>
            ) : prescriptions.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
                <div className="text-5xl mb-3">💊</div>
                <p className="text-gray-500 font-semibold">No prescriptions yet</p>
                <p className="text-gray-400 text-sm mt-1">Your prescriptions will appear here after consultations</p>
              </div>
            ) : (
              prescriptions.map(p => (
                <div key={p._id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4 pb-4 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-2xl">👨‍⚕️</div>
                      <div>
                        <p className="font-bold text-gray-800">Dr. {p.doctor?.name}</p>
                        <p className="text-sm text-gray-500">{p.doctor?.specialization}</p>
                        <p className="text-xs text-gray-400">{formatDate(p.createdAt)}</p>
                      </div>
                    </div>
                    <span className="bg-purple-100 text-purple-700 text-xs font-bold px-3 py-1 rounded-full">
                      Prescription
                    </span>
                  </div>

                  {/* Diagnosis */}
                  <div className="bg-blue-50 rounded-xl p-3 mb-4">
                    <p className="text-xs text-blue-500 font-semibold uppercase mb-1">Diagnosis</p>
                    <p className="text-sm font-semibold text-gray-800">{p.diagnosis}</p>
                  </div>

                  {/* Medicines */}
                  <div className="mb-4">
                    <p className="text-xs text-gray-500 font-semibold uppercase mb-2">💊 Medicines</p>
                    <div className="space-y-2">
                      {p.medicines?.map((med, i) => (
                        <div key={i} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
                          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-lg border border-gray-100">
                            💊
                          </div>
                          <div className="flex-1">
                            <p className="font-semibold text-sm text-gray-800">{med.name}</p>
                            <p className="text-xs text-gray-500">
                              {med.dosage} · {med.frequency} · {med.duration}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Advice */}
                  {p.advice && (
                    <div className="bg-green-50 rounded-xl p-3 mb-3">
                      <p className="text-xs text-green-600 font-semibold uppercase mb-1">Doctor's Advice</p>
                      <p className="text-sm text-gray-700">{p.advice}</p>
                    </div>
                  )}

                  {/* Follow Up */}
                  {p.followUpDate && (
                    <p className="text-xs text-gray-500">
                      📅 Follow-up: <strong>{formatDate(p.followUpDate)}</strong>
                    </p>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {/* Visit History Tab */}
        {activeTab === 'appointments' && (
          <div className="space-y-3">
            {loading ? (
              <div className="text-center py-12 text-gray-400">⏳ Loading...</div>
            ) : appointments.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
                <div className="text-5xl mb-3">📅</div>
                <p className="text-gray-500 font-semibold">No visit history</p>
              </div>
            ) : (
              appointments.map(appt => (
                <div key={appt._id}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-center gap-4 hover:shadow-md transition">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                    🏥
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-gray-800">Dr. {appt.doctor?.name}</p>
                    <p className="text-sm text-gray-500">{appt.doctor?.specialization}</p>
                    <p className="text-xs text-gray-400 mt-1">
                      {formatDate(appt.date)} · {appt.timeSlot} · {appt.type}
                    </p>
                  </div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full capitalize ${
                    appt.status === 'completed' ? 'bg-green-100 text-green-700' :
                    appt.status === 'approved'  ? 'bg-blue-100 text-blue-700' :
                    appt.status === 'pending'   ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {appt.status}
                  </span>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}