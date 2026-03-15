import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { getAppointmentByIdAPI, completeAppointmentAPI } from '../../services/appointmentService';
import { createPrescriptionAPI } from '../../services/prescriptionService';
import { formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';

const COMMON_MEDICINES = [
  'Paracetamol 500mg', 'Amoxicillin 500mg', 'Metformin 500mg',
  'Amlodipine 5mg', 'Atorvastatin 10mg', 'Cetirizine 10mg',
  'Omeprazole 20mg', 'Azithromycin 500mg', 'Ibuprofen 400mg', 'ORS Sachets'
];

const FREQUENCIES = ['Once daily', 'Twice daily', 'Thrice daily', 'Every 8 hours', 'Every 6 hours', 'As needed'];
const DURATIONS   = ['3 days', '5 days', '7 days', '10 days', '14 days', '1 month', '3 months'];

export default function WritePrescription() {
  const { appointmentId } = useParams();
  const navigate = useNavigate();
  const [appointment, setAppointment] = useState(null);
  const [loading, setLoading]         = useState(true);
  const [submitting, setSubmitting]   = useState(false);

  const [diagnosis,    setDiagnosis]   = useState('');
  const [advice,       setAdvice]      = useState('');
  const [followUpDate, setFollowUpDate] = useState('');
  const [medicines, setMedicines] = useState([
    { name: '', dosage: '', frequency: 'Twice daily', duration: '5 days', instructions: '' }
  ]);

  useEffect(() => {
    getAppointmentByIdAPI(appointmentId)
      .then(({ data }) => setAppointment(data))
      .catch(() => toast.error('Failed to load appointment'))
      .finally(() => setLoading(false));
  }, [appointmentId]);

  const addMedicine = () => {
    setMedicines([...medicines, { name: '', dosage: '', frequency: 'Twice daily', duration: '5 days', instructions: '' }]);
  };

  const removeMedicine = (i) => {
    if (medicines.length === 1) return;
    setMedicines(medicines.filter((_, idx) => idx !== i));
  };

  const updateMedicine = (i, field, value) => {
    setMedicines(medicines.map((m, idx) => idx === i ? { ...m, [field]: value } : m));
  };

  const handleSubmit = async () => {
    if (!diagnosis) { toast.error('Please enter diagnosis'); return; }
    if (medicines.some(m => !m.name || !m.dosage)) {
      toast.error('Please fill all medicine details'); return;
    }
    setSubmitting(true);
    try {
      await createPrescriptionAPI({
        appointmentId,
        patientId: appointment.patient._id,
        diagnosis,
        medicines,
        advice,
        followUpDate,
      });
      await completeAppointmentAPI(appointmentId);
      toast.success('Prescription saved & appointment completed! ✅');
      navigate('/doctor/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return (
    <DashboardLayout>
      <div className="text-center py-20 text-gray-400">
        <div className="text-4xl mb-3">⏳</div>
        <p>Loading appointment...</p>
      </div>
    </DashboardLayout>
  );

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="bg-gradient-to-r from-green-700 to-green-500 rounded-2xl p-6 mb-6 text-white">
          <h3 className="text-2xl font-bold mb-1">Write Prescription 💊</h3>
          <p className="text-green-100">Complete the consultation for {appointment?.patient?.name}</p>
        </div>

        {/* Patient Info Card */}
        {appointment && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center text-3xl flex-shrink-0">
                🧑
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-800 text-lg">{appointment.patient?.name}</h4>
                <div className="flex flex-wrap gap-3 mt-1 text-xs text-gray-500">
                  <span>📅 {formatDate(appointment.date)}</span>
                  <span>🕐 {appointment.timeSlot}</span>
                  <span className="capitalize">{appointment.type === 'video' ? '🎥 Video' : '🏥 In-Person'}</span>
                  <span>Age: {appointment.patient?.age || '—'}</span>
                </div>
                {appointment.symptoms && (
                  <div className="mt-2 bg-yellow-50 rounded-xl px-3 py-2 text-xs text-gray-600">
                    💬 <strong>Symptoms:</strong> {appointment.symptoms}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Diagnosis */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-4">
          <h4 className="font-bold text-gray-800 mb-3">🔍 Diagnosis *</h4>
          <textarea
            rows={2}
            value={diagnosis}
            onChange={e => setDiagnosis(e.target.value)}
            placeholder="e.g. Viral fever with upper respiratory tract infection"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500 resize-none"
          />
        </div>

        {/* Medicines */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-bold text-gray-800">💊 Medicines *</h4>
            <button onClick={addMedicine}
              className="bg-green-50 hover:bg-green-100 text-green-700 font-semibold text-xs px-4 py-2 rounded-xl transition border border-green-200">
              + Add Medicine
            </button>
          </div>

          <div className="space-y-4">
            {medicines.map((med, i) => (
              <div key={i} className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-gray-500 uppercase">Medicine {i + 1}</span>
                  {medicines.length > 1 && (
                    <button onClick={() => removeMedicine(i)}
                      className="text-red-400 hover:text-red-600 text-xs font-semibold">
                      ✕ Remove
                    </button>
                  )}
                </div>

                {/* Medicine Name with suggestions */}
                <div className="mb-3">
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Medicine Name *</label>
                  <input
                    list={`med-list-${i}`}
                    value={med.name}
                    onChange={e => updateMedicine(i, 'name', e.target.value)}
                    placeholder="Type or select medicine..."
                    className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500 bg-white"
                  />
                  <datalist id={`med-list-${i}`}>
                    {COMMON_MEDICINES.map(m => <option key={m} value={m} />)}
                  </datalist>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Dosage *</label>
                    <input
                      value={med.dosage}
                      onChange={e => updateMedicine(i, 'dosage', e.target.value)}
                      placeholder="e.g. 1 tablet"
                      className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Frequency</label>
                    <select value={med.frequency}
                      onChange={e => updateMedicine(i, 'frequency', e.target.value)}
                      className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500 bg-white">
                      {FREQUENCIES.map(f => <option key={f}>{f}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Duration</label>
                    <select value={med.duration}
                      onChange={e => updateMedicine(i, 'duration', e.target.value)}
                      className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500 bg-white">
                      {DURATIONS.map(d => <option key={d}>{d}</option>)}
                    </select>
                  </div>
                </div>

                <div className="mt-3">
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Instructions</label>
                  <input
                    value={med.instructions}
                    onChange={e => updateMedicine(i, 'instructions', e.target.value)}
                    placeholder="e.g. Take after meals, avoid milk..."
                    className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500 bg-white"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Advice + Follow Up */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
          <h4 className="font-bold text-gray-800 mb-4">📝 Additional Details</h4>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Doctor's Advice</label>
              <textarea
                rows={2}
                value={advice}
                onChange={e => setAdvice(e.target.value)}
                placeholder="e.g. Rest for 3 days, drink plenty of fluids, avoid cold food..."
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500 resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Follow-up Date</label>
              <input
                type="date"
                value={followUpDate}
                min={new Date().toISOString().split('T')[0]}
                onChange={e => setFollowUpDate(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500"
              />
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex gap-3 mb-8">
          <button onClick={handleSubmit} disabled={submitting}
            className="flex-1 bg-green-700 hover:bg-green-600 disabled:bg-green-300 text-white font-bold py-4 rounded-xl transition text-sm">
            {submitting ? '⏳ Saving...' : '✅ Save Prescription & Complete Appointment'}
          </button>
          <button onClick={() => navigate('/doctor/dashboard')}
            className="px-6 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition text-sm">
            Cancel
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}