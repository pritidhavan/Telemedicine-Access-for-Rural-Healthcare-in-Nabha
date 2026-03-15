const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  role: {
    type: String,
    enum: ['patient', 'doctor', 'admin', 'asha'],
    default: 'patient'
  },
  phone: { type: String },
  village: { type: String },
  gender: { type: String },
  age: { type: Number },
  avatar: { type: String, default: '' },
  specialization: { type: String },
  experience: { type: Number },
  qualification: { type: String },
  consultationFee: { type: Number, default: 0 },
  isApproved: { type: Boolean, default: false },
  isAvailable: { type: Boolean, default: true },
  languages: [{ type: String }],
  rating: { type: Number, default: 0 },
  totalRatings: { type: Number, default: 0 },
  isBlocked: { type: Boolean, default: false },
}, { timestamps: true });

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    next();
    return;
  }
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);