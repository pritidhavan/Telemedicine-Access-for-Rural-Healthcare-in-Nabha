const mongoose = require('mongoose');

const bedSchema = new mongoose.Schema({
  bedNumber: { type: String, required: true, unique: true },
  ward:      { type: String, enum: ['general','icu','maternity','paediatric','emergency'], default: 'general' },
  status:    { type: String, enum: ['available','occupied','maintenance'], default: 'available' },
  patient:   { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  expectedDischarge: { type: Date, default: null },
  notes:     { type: String, default: null },
}, { timestamps: true });

module.exports = mongoose.model('Bed', bedSchema);