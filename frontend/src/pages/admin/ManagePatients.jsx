import { useEffect, useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { getAllPatientsAPI, blockUserAPI, unblockUserAPI } from '../../services/doctorService';
import { formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';

export default function ManagePatients() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState('');

  useEffect(() => { fetchPatients(); }, []);

  const fetchPatients = async () => {
    try {
      const { data } = await getAllPatientsAPI();
      setPatients(data);
    } catch { toast.error('Failed to load patients'); }
    finally { setLoading(false); }
  };

  const handleBlock = async (id, isBlocked) => {
    try {
      isBlocked ? await unblockUserAPI(id) : await blockUserAPI(id);
      toast.success(isBlocked ? 'Patient unblocked' : 'Patient blocked');
      fetchPatients();
    } catch { toast.error('Failed'); }
  };

  const filtered = patients.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.email.toLowerCase().includes(search.toLowerCase()) ||
    p.village?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto">

        <div className="bg-gradient-to-r from-blue-700 to-blue-500 rounded-2xl p-6 mb-6 text-white flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold mb-1">Manage Patients 👥</h3>
            <p className="text-blue-100">View and manage all registered patients</p>
          </div>
          <div className="bg-white bg-opacity-20 rounded-xl px-5 py-3 text-center">
            <p className="text-2xl font-bold">{patients.length}</p>
            <p className="text-xs text-blue-100">Total Patients</p>
          </div>
        </div>

        {/* Search */}
        <div className="flex items-center gap-4 mb-5">
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="🔍 Search by name, email or village..."
            className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          {loading ? (
            <div className="text-center py-16 text-gray-400">⏳ Loading...</div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-4xl mb-2">👥</div>
              <p className="text-gray-500">No patients found</p>
            </div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">Patient</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">Contact</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">Location</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">Joined</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">Status</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(p => (
                  <tr key={p._id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center font-bold text-blue-700 text-sm flex-shrink-0">
                          {p.name?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-semibold text-sm text-gray-800">{p.name}</p>
                          <p className="text-xs text-gray-400 capitalize">{p.gender || '—'} · {p.age ? `${p.age} yrs` : '—'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-600">{p.email}</p>
                      <p className="text-xs text-gray-400">{p.phone || '—'}</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{p.village || '—'}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{formatDate(p.createdAt)}</td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                        p.isBlocked ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                      }`}>
                        {p.isBlocked ? 'Blocked' : 'Active'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button onClick={() => handleBlock(p._id, p.isBlocked)}
                        className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition ${
                          p.isBlocked
                            ? 'bg-green-100 text-green-700 hover:bg-green-200'
                            : 'bg-red-100 text-red-700 hover:bg-red-200'
                        }`}>
                        {p.isBlocked ? '✅ Unblock' : '🚫 Block'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}