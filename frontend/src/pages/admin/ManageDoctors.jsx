import { useEffect, useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { getAllDoctorsAPI, getPendingDoctorsAPI, approveDoctorAPI, blockUserAPI, unblockUserAPI } from '../../services/doctorService';
import toast from 'react-hot-toast';

export default function ManageDoctors() {
  const [doctors, setDoctors]   = useState([]);
  const [pending, setPending]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [activeTab, setActiveTab] = useState('all');
  const [search, setSearch]     = useState('');

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    try {
      const [dRes, pRes] = await Promise.all([getAllDoctorsAPI(), getPendingDoctorsAPI()]);
      setDoctors(dRes.data);
      setPending(pRes.data);
    } catch { toast.error('Failed to load doctors'); }
    finally { setLoading(false); }
  };

  const handleApprove = async (id) => {
    try {
      await approveDoctorAPI(id);
      toast.success('Doctor approved!');
      fetchAll();
    } catch { toast.error('Failed'); }
  };

  const handleBlock = async (id, isBlocked) => {
    try {
      isBlocked ? await unblockUserAPI(id) : await blockUserAPI(id);
      toast.success(isBlocked ? 'User unblocked' : 'User blocked');
      fetchAll();
    } catch { toast.error('Failed'); }
  };

  const list = activeTab === 'all' ? doctors : pending;
  const filtered = list.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.specialization?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="bg-gradient-to-r from-purple-700 to-purple-500 rounded-2xl p-6 mb-6 text-white flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold mb-1">Manage Doctors 👨‍⚕️</h3>
            <p className="text-purple-100">Approve, block and manage all doctors</p>
          </div>
          <div className="flex gap-3">
            <div className="bg-white bg-opacity-20 rounded-xl px-4 py-2 text-center">
              <p className="text-xl font-bold">{doctors.length}</p>
              <p className="text-xs text-purple-100">Approved</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-xl px-4 py-2 text-center">
              <p className="text-xl font-bold">{pending.length}</p>
              <p className="text-xs text-purple-100">Pending</p>
            </div>
          </div>
        </div>

        {/* Tabs + Search */}
        <div className="flex items-center justify-between mb-5 gap-4 flex-wrap">
          <div className="flex gap-2">
            {[
              { key: 'all',     label: 'All Doctors', count: doctors.length },
              { key: 'pending', label: 'Pending',     count: pending.length },
            ].map(tab => (
              <button key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold border-2 transition ${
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
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="🔍 Search doctors..."
            className="px-4 py-2 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-purple-500 w-64"
          />
        </div>

        {/* Doctors Table */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          {loading ? (
            <div className="text-center py-16 text-gray-400">⏳ Loading...</div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-4xl mb-2">👨‍⚕️</div>
              <p className="text-gray-500 font-semibold">No doctors found</p>
            </div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">Doctor</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">Specialization</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">Qualification</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">Fee</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">Status</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(doc => (
                  <tr key={doc._id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center text-xl flex-shrink-0">
                          👨‍⚕️
                        </div>
                        <div>
                          <p className="font-semibold text-sm text-gray-800">Dr. {doc.name}</p>
                          <p className="text-xs text-gray-400">{doc.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{doc.specialization || '—'}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{doc.qualification || '—'}</td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-semibold px-2 py-1 rounded-lg ${
                        doc.consultationFee === 0 ? 'bg-green-50 text-green-700' : 'bg-blue-50 text-blue-700'
                      }`}>
                        {doc.consultationFee === 0 ? 'Free' : `₹${doc.consultationFee}`}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                        doc.isBlocked    ? 'bg-red-100 text-red-700' :
                        doc.isApproved   ? 'bg-green-100 text-green-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {doc.isBlocked ? 'Blocked' : doc.isApproved ? 'Approved' : 'Pending'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        {!doc.isApproved && !doc.isBlocked && (
                          <button onClick={() => handleApprove(doc._id)}
                            className="bg-green-600 hover:bg-green-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition">
                            ✅ Approve
                          </button>
                        )}
                        <button onClick={() => handleBlock(doc._id, doc.isBlocked)}
                          className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition ${
                            doc.isBlocked
                              ? 'bg-green-100 text-green-700 hover:bg-green-200'
                              : 'bg-red-100 text-red-700 hover:bg-red-200'
                          }`}>
                          {doc.isBlocked ? '✅ Unblock' : '🚫 Block'}
                        </button>
                      </div>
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