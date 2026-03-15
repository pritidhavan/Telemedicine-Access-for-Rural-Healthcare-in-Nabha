import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { getAllDoctorsAPI } from '../../services/doctorService';
import { bookAppointmentAPI } from '../../services/appointmentService';
import { SPECIALIZATIONS, TIME_SLOTS } from '../../utils/constants';
import toast from 'react-hot-toast';

export default function BookAppointment() {
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [specialty, setSpecialty] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    date: '', timeSlot: '', type: 'video', symptoms: ''
  });

  useEffect(() => {
    getAllDoctorsAPI().then(({ data }) => {
      setDoctors(data);
      setFiltered(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const filterBySpecialty = (spec) => {
    setSpecialty(spec);
    setFiltered(spec ? doctors.filter(d => d.specialization === spec) : doctors);
    setSelectedDoctor(null);
  };

  const handleSubmit = async () => {
    if (!selectedDoctor) { toast.error('Please select a doctor'); return; }
    if (!form.date)     { toast.error('Please select a date'); return; }
    if (!form.timeSlot) { toast.error('Please select a time slot'); return; }
    setSubmitting(true);
    try {
      await bookAppointmentAPI({
        doctorId: selectedDoctor._id,
        date: form.date,
        timeSlot: form.timeSlot,
        type: form.type,
        symptoms: form.symptoms,
      });
      toast.success('Appointment booked successfully! 🎉');
      navigate('/patient/appointments');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed');
    } finally {
      setSubmitting(false);
    }
  };

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="bg-gradient-to-r from-green-700 to-green-500 rounded-2xl p-6 mb-6 text-white">
          <h3 className="text-2xl font-bold mb-1">Book an Appointment 📅</h3>
          <p className="text-green-100">Choose a doctor, pick a time and confirm your booking</p>
        </div>

        {/* Filter by Specialty */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
          <h4 className="font-bold text-gray-800 mb-4">🩺 Filter by Specialty</h4>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => filterBySpecialty('')}
              className={`px-4 py-2 rounded-xl text-sm font-semibold border-2 transition ${
                specialty === '' ? 'border-green-500 bg-green-50 text-green-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
              }`}>
              All
            </button>
            {SPECIALIZATIONS.map(s => (
              <button key={s}
                onClick={() => filterBySpecialty(s)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold border-2 transition ${
                  specialty === s ? 'border-green-500 bg-green-50 text-green-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
                }`}>
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Doctor List */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
          <h4 className="font-bold text-gray-800 mb-4">👨‍⚕️ Select a Doctor</h4>
          {loading ? (
            <p className="text-center text-gray-400 py-8">Loading doctors...</p>
          ) : filtered.length === 0 ? (
            <p className="text-center text-gray-400 py-8">No doctors found for this specialty</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filtered.map(doc => (
                <div key={doc._id}
                  onClick={() => setSelectedDoctor(doc)}
                  className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition ${
                    selectedDoctor?._id === doc._id
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-100 hover:border-green-300 hover:bg-gray-50'
                  }`}>
                  <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center text-3xl flex-shrink-0">
                    👨‍⚕️
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-gray-800">Dr. {doc.name}</p>
                    <p className="text-sm text-gray-500">{doc.specialization}</p>
                    <p className="text-xs text-gray-400">{doc.qualification} · {doc.experience} yrs exp</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-yellow-500 text-xs">⭐ {doc.rating || 'New'}</span>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                        doc.consultationFee === 0 ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                      }`}>
                        {doc.consultationFee === 0 ? 'Free' : `₹${doc.consultationFee}`}
                      </span>
                    </div>
                  </div>
                  {selectedDoctor?._id === doc._id && (
                    <div className="text-green-500 text-2xl">✅</div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Booking Form */}
        {selectedDoctor && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
            <h4 className="font-bold text-gray-800 mb-4">
              📋 Booking with Dr. {selectedDoctor.name}
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              {/* Date */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Select Date *</label>
                <input
                  type="date"
                  min={minDate}
                  value={form.date}
                  onChange={e => setForm({ ...form, date: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500"
                />
              </div>

              {/* Type */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Consultation Type *</label>
                <div className="flex gap-3">
                  {['video', 'in-person'].map(t => (
                    <button key={t}
                      onClick={() => setForm({ ...form, type: t })}
                      className={`flex-1 py-3 rounded-xl border-2 text-sm font-semibold transition ${
                        form.type === t ? 'border-green-500 bg-green-50 text-green-700' : 'border-gray-200 text-gray-500'
                      }`}>
                      {t === 'video' ? '🎥 Video' : '🏥 In-Person'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Time Slots */}
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Select Time Slot *</label>
              <div className="flex flex-wrap gap-2">
                {TIME_SLOTS.map(slot => (
                  <button key={slot}
                    onClick={() => setForm({ ...form, timeSlot: slot })}
                    className={`px-4 py-2 rounded-xl border-2 text-sm font-medium transition ${
                      form.timeSlot === slot
                        ? 'border-green-500 bg-green-50 text-green-700'
                        : 'border-gray-200 text-gray-600 hover:border-green-300'
                    }`}>
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {/* Symptoms */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Describe Symptoms</label>
              <textarea
                rows={3}
                value={form.symptoms}
                onChange={e => setForm({ ...form, symptoms: e.target.value })}
                placeholder="e.g. fever, headache, chest pain..."
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500 resize-none"
              />
            </div>

            {/* Confirm */}
            <div className="flex gap-3">
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="flex-1 bg-green-700 hover:bg-green-600 disabled:bg-green-300 text-white font-bold py-4 rounded-xl transition text-sm">
                {submitting ? '⏳ Booking...' : '✅ Confirm Appointment'}
              </button>
              <button
                onClick={() => setSelectedDoctor(null)}
                className="px-6 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition text-sm">
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}