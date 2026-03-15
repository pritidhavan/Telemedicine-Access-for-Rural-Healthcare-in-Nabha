const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, required: true },
  timeSlot: { type: String, required: true },
  type: { type: String, enum: ['video', 'in-person'], default: 'video' },
  symptoms: { type: String },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'completed', 'cancelled'],
    default: 'pending'
  },
  rejectionReason: { type: String },
  roomId: { type: String },
  prescription: { type: mongoose.Schema.Types.ObjectId, ref: 'Prescription' },
  fee: { type: Number, default: 0 },
  paymentStatus: { type: String, enum: ['pending', 'paid', 'free'], default: 'free' },
}, { timestamps: true });

module.exports = mongoose.model('Appointment', appointmentSchema);