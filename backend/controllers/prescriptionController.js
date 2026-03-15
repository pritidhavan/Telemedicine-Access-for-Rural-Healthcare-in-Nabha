const Prescription = require('../models/Prescription');

exports.createPrescription = async (req, res) => {
  try {
    const { appointmentId, patientId, diagnosis, medicines, advice, followUpDate } = req.body;
    const prescription = await Prescription.create({
      appointment: appointmentId,
      patient:     patientId,
      doctor:      req.user._id,
      diagnosis, medicines, advice, followUpDate,
    });
    res.status(201).json(prescription);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyPrescriptions = async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ patient: req.user._id })
      .populate('doctor', 'name specialization qualification')
      .populate('appointment')
      .sort({ createdAt: -1 });
    res.json(prescriptions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getDoctorPrescriptions = async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ doctor: req.user._id })
      .populate('patient', 'name email age')
      .populate('appointment')
      .sort({ createdAt: -1 });
    res.json(prescriptions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};