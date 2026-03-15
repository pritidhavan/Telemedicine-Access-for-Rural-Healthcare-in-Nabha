import { useEffect, useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { getAllBedsAPI, createBedAPI, releaseBedAPI, updateBedAPI } from '../../services/bedService';
import { getStatusColor } from '../../utils/helpers';
import toast from 'react-hot-toast';

export default function ManageBeds() {
  const [beds, setBeds]         = useState([]);
  const [loading, setLoading]   = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [wardFilter, setWardFilter] = useState('all');
  const [form, setForm]         = useState({ bedNumber: '', ward: 'general' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { fetchBeds(); }, []);

  const fetchBeds = async () => {
    try {
      const { data } = await getAllBedsAPI();
      setBeds(data);
    } catch { toast.error('Failed to load beds'); }
    finally { setLoading(false); }
  };

  const handleCreate = async () => {
    if (!form.bedNumber) { toast.error('Enter bed number'); return; }
    setSubmitting(true);
    try {
      await createBedAPI(form);
      toast.success(`Bed ${form.bedNumber} created!`);
      setForm({ bedNumber: '', ward: 'general' });
      setShowForm(false);
      fetchBeds();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    } finally { setSubmitting(false); }
  };

  const handleRelease = async (id) => {
    try {
      await releaseBedAPI(id);
      toast.success('Bed released!');
      fetchBeds();
    } catch { toast.error('Failed'); }
  };

  const handleMaintenance = async (id, current) => {
    try {
      await updateBedAPI(id, { status: current === 'maintenance' ? 'available' : 'maintenance' });
      toast.success('Bed status updated');
      fetchBeds();
    } catch { toast.error('Failed'); }
  };

  const wards = ['all', 'general', 'icu', 'maternity', 'paediatric', 'emergency'];
  const wardIcons = { general: '🏥', icu: '🚨', maternity: '🤱', paediatric: '👶', emergency: '⚡' };

  const filtered = wardFilter === 'all' ? beds : beds.filter(b => b.ward === wardFilter);

  const available   = beds.filter(b => b.status === 'available').length;
  const occupied    = beds.filter(b => b.status === 'occupied').length;
  const maintenance = beds.filter(b => b.status === 'maintenance').length;

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto">

        <div className="bg-gradient-to-r from-green-700 to-green-500 rounded-2xl p-6 mb-6 text-white flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold mb-1">Manage Beds 🛏️</h3>
            <p className="text-green-100">Real-time bed management for Nabha Hospital</p>
          </div>
          <button onClick={() => setShowForm(!showForm)}
            className="bg-white text-green-700 font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-green-50 transition">
            + Add Bed
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Total',       value: beds.length, color: 'bg-blue-50',   text: 'text-blue-700',   icon: '🛏️' },
            { label: 'Available',   value: available,   color: 'bg-green-50',  text: 'text-green-700',  icon: '✅' },
            { label: 'Occupied',    value: occupied,    color: 'bg-red-50',    text: 'text-red-700',    icon: '🔴' },
            { label: 'Maintenance', value: maintenance, color: 'bg-yellow-50', text: 'text-yellow-700', icon: '🔧' },
          ].map((s, i) => (
            <div key={i} className={`${s.color} border rounded-2xl p-4 text-center`}>
              <div className="text-2xl mb-1">{s.icon}</div>
              <div className={`text-2xl font-bold ${s.text}`}>{s.value}</div>
              <div className="text-xs text-gray-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Add Bed Form */}
        {showForm && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
            <h4 className="font-bold text-gray-800 mb-4">➕ Add New Bed</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Bed Number *</label>
                <input value={form.bedNumber}
                  onChange={e => setForm({ ...form, bedNumber: e.target.value })}
                  placeholder="e.g. B021"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Ward *</label>
                <select value={form.ward}
                  onChange={e => setForm({ ...form, ward: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500">
                  {['general', 'icu', 'maternity', 'paediatric', 'emergency'].map(w => (
                    <option key={w} value={w} className="capitalize">{w}</option>
                  ))}
                </select>
              </div>
              <div className="flex items-end gap-3">
                <button onClick={handleCreate} disabled={submitting}
                  className="flex-1 bg-green-700 hover:bg-green-600 text-white font-bold py-3 rounded-xl text-sm transition">
                  {submitting ? '⏳' : '✅ Create'}
                </button>
                <button onClick={() => setShowForm(false)}
                  className="px-4 py-3 bg-gray-100 text-gray-600 rounded-xl text-sm hover:bg-gray-200">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Ward Filter */}
        <div className="flex gap-2 mb-5 flex-wrap">
          {wards.map(w => (
            <button key={w}
              onClick={() => setWardFilter(w)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold capitalize border-2 transition ${
                wardFilter === w
                  ? 'border-green-500 bg-green-50 text-green-700'
                  : 'border-gray-200 text-gray-500 hover:border-gray-300'
              }`}>
              {wardIcons[w] || '🏥'} {w}
            </button>
          ))}
        </div>

        {/* Beds Table */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          {loading ? (
            <div className="text-center py-16 text-gray-400">⏳ Loading...</div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-4xl mb-2">🛏️</div>
              <p className="text-gray-500">No beds found</p>
            </div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">Bed</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">Ward</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">Status</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">Patient</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(bed => (
                  <tr key={bed._id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-xl">🛏️</div>
                        <span className="font-bold text-gray-800">{bed.bedNumber}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="capitalize text-sm text-gray-600">
                        {wardIcons[bed.ward]} {bed.ward}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full capitalize ${getStatusColor(bed.status)}`}>
                        {bed.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {bed.patient?.name || <span className="text-gray-300">—</span>}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        {bed.status === 'occupied' && (
                          <button onClick={() => handleRelease(bed._id)}
                            className="bg-blue-100 text-blue-700 hover:bg-blue-200 text-xs font-semibold px-3 py-1.5 rounded-lg transition">
                            🔓 Release
                          </button>
                        )}
                        {bed.status !== 'occupied' && (
                          <button onClick={() => handleMaintenance(bed._id, bed.status)}
                            className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition ${
                              bed.status === 'maintenance'
                                ? 'bg-green-100 text-green-700 hover:bg-green-200'
                                : 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                            }`}>
                            {bed.status === 'maintenance' ? '✅ Set Available' : '🔧 Maintenance'}
                          </button>
                        )}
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