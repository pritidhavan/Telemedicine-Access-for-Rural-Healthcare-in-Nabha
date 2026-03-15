import { useEffect, useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { getAllAppointmentsAPI } from '../../services/appointmentService';
import { getAllDoctorsAPI, getAllPatientsAPI } from '../../services/doctorService';
import { getAllBedsAPI } from '../../services/bedService';
import { formatDate } from '../../utils/helpers';

export default function Reports() {
  const [data, setData]     = useState({ appointments: [], doctors: [], patients: [], beds: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getAllAppointmentsAPI(),
      getAllDoctorsAPI(),
      getAllPatientsAPI(),
      getAllBedsAPI(),
    ]).then(([a, d, p, b]) => {
      setData({ appointments: a.data, doctors: d.data, patients: p.data, beds: b.data });
    }).catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const { appointments, doctors, patients, beds } = data;

  const statusCount = (status) => appointments.filter(a => a.status === status).length;
  const bedCount    = (status) => beds.filter(b => b.status === status).length;

  const stats = [
    { label: 'Total Appointments', value: appointments.length, icon: '📅', color: 'bg-blue-50',   text: 'text-blue-700' },
    { label: 'Completed',          value: statusCount('completed'), icon: '✅', color: 'bg-green-50',  text: 'text-green-700' },
    { label: 'Pending',            value: statusCount('pending'),   icon: '⏳', color: 'bg-yellow-50', text: 'text-yellow-700' },
    { label: 'Rejected',           value: statusCount('rejected'),  icon: '❌', color: 'bg-red-50',    text: 'text-red-700' },
    { label: 'Total Doctors',      value: doctors.length,           icon: '👨‍⚕️', color: 'bg-purple-50', text: 'text-purple-700' },
    { label: 'Total Patients',     value: patients.length,          icon: '👥',  color: 'bg-pink-50',   text: 'text-pink-700' },
    { label: 'Available Beds',     value: bedCount('available'),    icon: '🛏️',  color: 'bg-teal-50',   text: 'text-teal-700' },
    { label: 'Occupied Beds',      value: bedCount('occupied'),     icon: '🔴',  color: 'bg-orange-50', text: 'text-orange-700' },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto">

        <div className="bg-gradient-to-r from-indigo-700 to-indigo-500 rounded-2xl p-6 mb-6 text-white">
          <h3 className="text-2xl font-bold mb-1">Reports & Analytics 📊</h3>
          <p className="text-indigo-100">Overview of NabhaSehat platform performance</p>
        </div>

        {loading ? (
          <div className="text-center py-16 text-gray-400">⏳ Loading reports...</div>
        ) : (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {stats.map((s, i) => (
                <div key={i} className={`${s.color} border rounded-2xl p-5`}>
                  <div className="text-3xl mb-2">{s.icon}</div>
                  <div className={`text-3xl font-bold ${s.text}`}>{s.value}</div>
                  <div className="text-xs text-gray-500 mt-1">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Recent Appointments */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mb-6">
              <div className="px-6 py-4 border-b border-gray-100">
                <h4 className="font-bold text-gray-800">📋 Recent Appointments</h4>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-100">
                      {['Patient', 'Doctor', 'Date', 'Type', 'Status'].map(h => (
                        <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-3">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {appointments.slice(0, 8).map(a => (
                      <tr key={a._id} className="hover:bg-gray-50">
                        <td className="px-6 py-3 text-sm font-semibold text-gray-800">{a.patient?.name}</td>
                        <td className="px-6 py-3 text-sm text-gray-600">Dr. {a.doctor?.name}</td>
                        <td className="px-6 py-3 text-sm text-gray-500">{formatDate(a.date)}</td>
                        <td className="px-6 py-3">
                          <span className="text-xs bg-blue-50 text-blue-700 font-semibold px-2 py-1 rounded-lg capitalize">
                            {a.type}
                          </span>
                        </td>
                        <td className="px-6 py-3">
                          <span className={`text-xs font-semibold px-3 py-1 rounded-full capitalize ${
                            a.status === 'completed' ? 'bg-green-100 text-green-700' :
                            a.status === 'approved'  ? 'bg-blue-100 text-blue-700' :
                            a.status === 'pending'   ? 'bg-yellow-100 text-yellow-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {a.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Top Doctors */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
              <div className="px-6 py-4 border-b border-gray-100">
                <h4 className="font-bold text-gray-800">⭐ Top Rated Doctors</h4>
              </div>
              <div className="divide-y divide-gray-50">
                {doctors.sort((a, b) => b.rating - a.rating).slice(0, 5).map((doc, i) => (
                  <div key={doc._id} className="flex items-center gap-4 px-6 py-4">
                    <span className="text-lg font-bold text-gray-300 w-6">#{i + 1}</span>
                    <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center text-xl">👨‍⚕️</div>
                    <div className="flex-1">
                      <p className="font-semibold text-sm text-gray-800">Dr. {doc.name}</p>
                      <p className="text-xs text-gray-400">{doc.specialization}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-yellow-600">⭐ {doc.rating || 'New'}</p>
                      <p className="text-xs text-gray-400">{doc.totalRatings} reviews</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}