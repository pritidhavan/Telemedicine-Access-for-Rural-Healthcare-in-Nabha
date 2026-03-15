import { useEffect, useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { getAllBedsAPI, bookBedAPI } from '../../services/bedService';
import { getStatusColor } from '../../utils/helpers';
import toast from 'react-hot-toast';

export default function BedBooking() {
  const [beds, setBeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBed, setSelectedBed] = useState(null);
  const [wardFilter, setWardFilter] = useState('all');
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ expectedDischarge: '', notes: '' });

  useEffect(() => { fetchBeds(); }, []);

  const fetchBeds = async () => {
    try {
      const { data } = await getAllBedsAPI();
      setBeds(data);
    } catch {
      toast.error('Failed to load beds');
    } finally {
      setLoading(false);
    }
  };

  const handleBook = async () => {
    if (!selectedBed) { toast.error('Please select a bed'); return; }
    if (!form.expectedDischarge) { toast.error('Please enter expected discharge date'); return; }
    setSubmitting(true);
    try {
      await bookBedAPI({
        bedId: selectedBed._id,
        expectedDischarge: form.expectedDischarge,
        notes: form.notes,
      });
      toast.success(`Bed ${selectedBed.bedNumber} booked successfully! 🛏️`);
      setSelectedBed(null);
      setForm({ expectedDischarge: '', notes: '' });
      fetchBeds();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed');
    } finally {
      setSubmitting(false);
    }
  };

  const wards = ['all', 'general', 'icu', 'maternity', 'paediatric', 'emergency'];

  const filteredBeds = wardFilter === 'all'
    ? beds
    : beds.filter(b => b.ward === wardFilter);

  const available = beds.filter(b => b.status === 'available').length;
  const occupied  = beds.filter(b => b.status === 'occupied').length;

  const wardIcons = {
    general:    '🏥',
    icu:        '🚨',
    maternity:  '🤱',
    paediatric: '👶',
    emergency:  '⚡',
  };

  const bedStatusColors = {
    available:   'border-green-400 bg-green-50 cursor-pointer hover:shadow-md',
    occupied:    'border-red-300 bg-red-50 cursor-not-allowed opacity-70',
    maintenance: 'border-yellow-300 bg-yellow-50 cursor-not-allowed opacity-70',
  };

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="bg-gradient-to-r from-blue-700 to-blue-500 rounded-2xl p-6 mb-6 text-white">
          <h3 className="text-2xl font-bold mb-1">Bed Booking 🛏️</h3>
          <p className="text-blue-100">Real-time bed availability at Nabha Civil Hospital</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-green-50 border border-green-100 rounded-2xl p-4 text-center">
            <div className="text-3xl font-bold text-green-700">{available}</div>
            <div className="text-sm text-gray-500 mt-1">Available</div>
          </div>
          <div className="bg-red-50 border border-red-100 rounded-2xl p-4 text-center">
            <div className="text-3xl font-bold text-red-600">{occupied}</div>
            <div className="text-sm text-gray-500 mt-1">Occupied</div>
          </div>
          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 text-center">
            <div className="text-3xl font-bold text-blue-700">{beds.length}</div>
            <div className="text-sm text-gray-500 mt-1">Total Beds</div>
          </div>
        </div>

        {/* Ward Filter */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-6">
          <h4 className="font-bold text-gray-800 mb-3">Filter by Ward</h4>
          <div className="flex flex-wrap gap-2">
            {wards.map(w => (
              <button key={w}
                onClick={() => setWardFilter(w)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold capitalize border-2 transition ${
                  wardFilter === w
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 text-gray-500 hover:border-gray-300'
                }`}>
                {wardIcons[w] || '🏥'} {w}
              </button>
            ))}
          </div>
        </div>

        {/* Bed Grid */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-bold text-gray-800">Select a Bed</h4>
            <div className="flex gap-3 text-xs">
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-green-400 inline-block"></span> Available</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-red-400 inline-block"></span> Occupied</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-yellow-400 inline-block"></span> Maintenance</span>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-12 text-gray-400">
              <div className="text-4xl mb-2">⏳</div>
              <p>Loading beds...</p>
            </div>
          ) : filteredBeds.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <div className="text-4xl mb-2">🛏️</div>
              <p>No beds found</p>
              <p className="text-sm mt-1">Admin needs to add beds first</p>
            </div>
          ) : (
            <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
              {filteredBeds.map(bed => (
                <div key={bed._id}
                  onClick={() => bed.status === 'available' && setSelectedBed(bed)}
                  className={`border-2 rounded-xl p-3 text-center transition ${bedStatusColors[bed.status]} ${
                    selectedBed?._id === bed._id ? 'border-blue-500 ring-2 ring-blue-300' : ''
                  }`}>
                  <div className="text-2xl mb-1">🛏️</div>
                  <p className="font-bold text-sm text-gray-800">{bed.bedNumber}</p>
                  <p className="text-xs text-gray-500 capitalize">{bed.ward}</p>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full mt-1 inline-block ${getStatusColor(bed.status)}`}>
                    {bed.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Booking Form */}
        {selectedBed && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h4 className="font-bold text-gray-800 mb-4">
              📋 Book Bed {selectedBed.bedNumber} — {selectedBed.ward} Ward
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Expected Discharge Date *
                </label>
                <input type="date"
                  value={form.expectedDischarge}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={e => setForm({ ...form, expectedDischarge: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Notes</label>
                <input type="text"
                  value={form.notes}
                  onChange={e => setForm({ ...form, notes: e.target.value })}
                  placeholder="Any special requirements..."
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500" />
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl p-4 mb-4 text-sm text-blue-700">
              🛏️ <strong>Bed {selectedBed.bedNumber}</strong> in <strong className="capitalize">{selectedBed.ward}</strong> ward selected
            </div>

            <div className="flex gap-3">
              <button onClick={handleBook} disabled={submitting}
                className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-bold py-3 rounded-xl transition">
                {submitting ? '⏳ Booking...' : '✅ Confirm Bed Booking'}
              </button>
              <button onClick={() => setSelectedBed(null)}
                className="px-6 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition">
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}