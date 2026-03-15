import { useEffect, useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { getDoctorAppointmentsAPI } from '../../services/appointmentService';
import { formatDate } from '../../utils/helpers';

export default function PatientList() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState('');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    getDoctorAppointmentsAPI().then(({ data }) => {
      // Unique patients from appointments
      const map = {};
      data.forEach(appt => {
        if (appt.patient?._id && !map[appt.patient._id]) {
          map[appt.patient._id] = {
            ...appt.patient,
            appointments: [],
          };
        }
        if (appt.patient?._id) {
          map[appt.patient._id].appointments.push(appt);
        }
      });
      setPatients(Object.values(map));
    }).catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = patients.filter(p =>
    p.name?.toLowerCase().includes(search.toLowerCase()) ||
    p.village?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto">

        <div className="bg-gradient-to-r from-blue-700 to-blue-500 rounded-2xl p-6 mb-6 text-white flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold mb-1">My Patients 👥</h3>
            <p className="text-blue-100">All patients who have consulted you</p>
          </div>
          <div className="bg-white bg-opacity-20 rounded-xl px-5 py-3 text-center">
            <p className="text-2xl font-bold">{patients.length}</p>
            <p className="text-xs text-blue-100">Total Patients</p>
          </div>
        </div>

        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="🔍 Search by name or village..."
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 mb-5 bg-white"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {loading ? (
            <div className="col-span-2 text-center py-16 text-gray-400">⏳ Loading...</div>
          ) : filtered.length === 0 ? (
            <div className="col-span-2 text-center py-16 bg-white rounded-2xl border border-gray-100">
              <div className="text-5xl mb-3">👥</div>
              <p className="text-gray-500 font-semibold">No patients yet</p>
            </div>
          ) : (
            filtered.map(p => (
              <div key={p._id}
                onClick={() => setSelected(selected?._id === p._id ? null : p)}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 cursor-pointer hover:shadow-md transition">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center font-bold text-blue-700 text-lg flex-shrink-0">
                    {p.name?.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-800">{p.name}</h4>
                    <p className="text-xs text-gray-400">
                      {p.age ? `${p.age} yrs` : '—'} · {p.gender || '—'} · {p.village || '—'}
                    </p>
                  </div>
                  <span className="text-xs bg-blue-50 text-blue-700 font-semibold px-3 py-1 rounded-full">
                    {p.appointments.length} visits
                  </span>
                </div>

                <div className="flex gap-3 text-xs text-gray-500">
                  <span>📞 {p.phone || '—'}</span>
                  <span>📧 {p.email}</span>
                </div>

                {/* Expanded appointment history */}
                {selected?._id === p._id && (
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <p className="text-xs font-bold text-gray-500 uppercase mb-3">Visit History</p>
                    <div className="space-y-2">
                      {p.appointments.map(appt => (
                        <div key={appt._id}
                          className="flex items-center justify-between bg-gray-50 rounded-xl px-3 py-2">
                          <div>
                            <p className="text-xs font-semibold text-gray-700">{formatDate(appt.date)} · {appt.timeSlot}</p>
                            <p className="text-xs text-gray-400 capitalize">{appt.type} · {appt.symptoms || 'No symptoms noted'}</p>
                          </div>
                          <span className={`text-xs font-semibold px-2 py-1 rounded-full capitalize ${
                            appt.status === 'completed' ? 'bg-green-100 text-green-700' :
                            appt.status === 'approved'  ? 'bg-blue-100 text-blue-700' :
                            appt.status === 'pending'   ? 'bg-yellow-100 text-yellow-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {appt.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}