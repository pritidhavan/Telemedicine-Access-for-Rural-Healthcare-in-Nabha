import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import toast from 'react-hot-toast';

const initialCamps = [
  { id: 1, title: 'Diabetes & Eye Camp', date: '2026-03-15', location: 'Nabha Community Hall', slots: 50, registered: 32, status: 'upcoming', type: 'General' },
  { id: 2, title: 'Mother & Child Health', date: '2026-03-20', location: 'PHC Nabha', slots: 30, registered: 18, status: 'upcoming', type: 'Maternal' },
  { id: 3, title: 'Bone & Joint Camp', date: '2026-03-28', location: 'Village Kakrala', slots: 40, registered: 40, status: 'upcoming', type: 'Ortho' },
  { id: 4, title: 'TB Screening Drive', date: '2026-02-10', location: 'Nabha PHC', slots: 60, registered: 55, status: 'completed', type: 'TB' },
];

const CAMP_TYPES = ['General', 'Maternal', 'TB', 'Ortho', 'Child', 'Dental', 'Eye', 'Cancer'];

export default function CampManagement() {
  const [camps, setCamps]         = useState(initialCamps);
  const [showForm, setShowForm]   = useState(false);
  const [filter, setFilter]       = useState('all');
  const [form, setForm] = useState({
    title: '', date: '', location: '', slots: '', type: 'General'
  });

  const handleCreate = () => {
    if (!form.title || !form.date || !form.location || !form.slots) {
      toast.error('Please fill all fields'); return;
    }
    const newCamp = {
      id: Date.now(), ...form, slots: parseInt(form.slots),
      registered: 0, status: 'upcoming',
    };
    setCamps([newCamp, ...camps]);
    setForm({ title: '', date: '', location: '', slots: '', type: 'General' });
    setShowForm(false);
    toast.success('Camp created successfully!');
  };

  const handleDelete = (id) => {
    if (!window.confirm('Delete this camp?')) return;
    setCamps(camps.filter(c => c.id !== id));
    toast.success('Camp removed');
  };

  const handleComplete = (id) => {
    setCamps(camps.map(c => c.id === id ? { ...c, status: 'completed' } : c));
    toast.success('Camp marked as completed');
  };

  const filtered = filter === 'all' ? camps : camps.filter(c => c.status === filter);

  const typeColors = {
    General: 'bg-blue-100 text-blue-700',
    Maternal: 'bg-pink-100 text-pink-700',
    TB: 'bg-red-100 text-red-700',
    Ortho: 'bg-purple-100 text-purple-700',
    Child: 'bg-yellow-100 text-yellow-700',
    Dental: 'bg-green-100 text-green-700',
    Eye: 'bg-indigo-100 text-indigo-700',
    Cancer: 'bg-orange-100 text-orange-700',
  };

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto">

        <div className="bg-gradient-to-r from-yellow-600 to-yellow-400 rounded-2xl p-6 mb-6 text-white flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold mb-1">Health Camp Management 🏕️</h3>
            <p className="text-yellow-100">Organise and track community health camps</p>
          </div>
          <button onClick={() => setShowForm(!showForm)}
            className="bg-white text-yellow-700 font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-yellow-50 transition">
            + New Camp
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: 'Total Camps',    value: camps.length,                                    icon: '🏕️', color: 'bg-blue-50',   text: 'text-blue-700' },
            { label: 'Upcoming',       value: camps.filter(c => c.status === 'upcoming').length, icon: '📅', color: 'bg-yellow-50', text: 'text-yellow-700' },
            { label: 'Completed',      value: camps.filter(c => c.status === 'completed').length,icon: '✅', color: 'bg-green-50',  text: 'text-green-700' },
          ].map((s, i) => (
            <div key={i} className={`${s.color} border rounded-2xl p-5 text-center`}>
              <div className="text-3xl mb-1">{s.icon}</div>
              <div className={`text-3xl font-bold ${s.text}`}>{s.value}</div>
              <div className="text-xs text-gray-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Create Form */}
        {showForm && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
            <h4 className="font-bold text-gray-800 mb-4">➕ Create New Camp</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Camp Title *</label>
                <input value={form.title}
                  onChange={e => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Free Eye Checkup Camp"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-yellow-500" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Camp Type</label>
                <select value={form.type}
                  onChange={e => setForm({ ...form, type: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-yellow-500">
                  {CAMP_TYPES.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Date *</label>
                <input type="date" value={form.date}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={e => setForm({ ...form, date: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-yellow-500" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Total Slots *</label>
                <input type="number" value={form.slots}
                  onChange={e => setForm({ ...form, slots: e.target.value })}
                  placeholder="e.g. 50"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-yellow-500" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Location *</label>
                <input value={form.location}
                  onChange={e => setForm({ ...form, location: e.target.value })}
                  placeholder="e.g. Nabha Community Hall, Village Kakrala"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-yellow-500" />
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={handleCreate}
                className="flex-1 bg-yellow-600 hover:bg-yellow-500 text-white font-bold py-3 rounded-xl text-sm transition">
                ✅ Create Camp
              </button>
              <button onClick={() => setShowForm(false)}
                className="px-6 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl text-sm transition">
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Filter */}
        <div className="flex gap-2 mb-5">
          {['all', 'upcoming', 'completed'].map(f => (
            <button key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold capitalize border-2 transition ${
                filter === f
                  ? 'border-yellow-500 bg-yellow-50 text-yellow-700'
                  : 'border-gray-200 text-gray-500 hover:border-gray-300'
              }`}>
              {f}
            </button>
          ))}
        </div>

        {/* Camps List */}
        <div className="space-y-4">
          {filtered.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
              <div className="text-5xl mb-3">🏕️</div>
              <p className="text-gray-500 font-semibold">No camps found</p>
            </div>
          ) : (
            filtered.map(camp => (
              <div key={camp.id}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-yellow-500 rounded-2xl flex flex-col items-center justify-center text-white flex-shrink-0">
                    <span className="text-lg font-bold leading-tight">
                      {new Date(camp.date).getDate()}
                    </span>
                    <span className="text-xs">
                      {new Date(camp.date).toLocaleString('default', { month: 'short' })}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <h4 className="font-bold text-gray-800">{camp.title}</h4>
                        <p className="text-sm text-gray-500">📍 {camp.location}</p>
                      </div>
                      <div className="flex gap-2 flex-shrink-0">
                        <span className={`text-xs font-semibold px-2 py-1 rounded-lg ${typeColors[camp.type] || 'bg-gray-100 text-gray-600'}`}>
                          {camp.type}
                        </span>
                        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                          camp.status === 'completed'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {camp.status}
                        </span>
                      </div>
                    </div>

                    {/* Progress */}
                    <div className="mb-3">
                      <div className="flex justify-between text-xs text-gray-500 mb-1">
                        <span>Registrations</span>
                        <span>{camp.registered}/{camp.slots} slots</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full transition-all ${
                            camp.registered >= camp.slots ? 'bg-red-500' : 'bg-yellow-500'
                          }`}
                          style={{ width: `${Math.min((camp.registered / camp.slots) * 100, 100)}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex gap-2">
                      {camp.status === 'upcoming' && (
                        <>
                          <button
                            onClick={() => {
                              setCamps(camps.map(c =>
                                c.id === camp.id ? { ...c, registered: Math.min(c.registered + 1, c.slots) } : c
                              ));
                              toast.success('Patient registered!');
                            }}
                            className="bg-yellow-600 hover:bg-yellow-500 text-white text-xs font-semibold px-4 py-2 rounded-xl transition">
                            + Register Patient
                          </button>
                          <button onClick={() => handleComplete(camp.id)}
                            className="bg-green-600 hover:bg-green-700 text-white text-xs font-semibold px-4 py-2 rounded-xl transition">
                            ✅ Mark Complete
                          </button>
                        </>
                      )}
                      <button onClick={() => handleDelete(camp.id)}
                        className="bg-red-100 hover:bg-red-200 text-red-700 text-xs font-semibold px-4 py-2 rounded-xl transition">
                        🗑️ Remove
                      </button>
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