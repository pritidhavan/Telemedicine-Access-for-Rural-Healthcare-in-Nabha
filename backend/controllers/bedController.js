const Bed = require('../models/Bed');

exports.createBed = async (req, res) => {
  try {
    const { bedNumber, ward } = req.body;
    const existing = await Bed.findOne({ bedNumber });
    if (existing) return res.status(400).json({ message: 'Bed number already exists' });
    const bed = await Bed.create({ bedNumber, ward, status: 'available' });
    res.status(201).json(bed);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllBeds = async (req, res) => {
  try {
    const beds = await Bed.find({}).populate('patient', 'name');
    res.json(beds);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.bookBed = async (req, res) => {
  try {
    const bed = await Bed.findById(req.params.id);
    if (!bed) return res.status(404).json({ message: 'Bed not found' });
    if (bed.status !== 'available') return res.status(400).json({ message: 'Bed not available' });
    bed.status  = 'occupied';
    bed.patient = req.user._id;
    bed.expectedDischarge = req.body.expectedDischarge;
    bed.notes   = req.body.notes;
    await bed.save();
    res.json(bed);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.releaseBed = async (req, res) => {
  try {
    const bed = await Bed.findByIdAndUpdate(
      req.params.id,
      { status: 'available', patient: null, expectedDischarge: null, notes: null },
      { new: true }
    );
    res.json(bed);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateBed = async (req, res) => {
  try {
    const bed = await Bed.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(bed);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};