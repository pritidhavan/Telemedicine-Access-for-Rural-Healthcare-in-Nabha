const Feedback = require('../models/Feedback');
const User = require('../models/User');

const submitFeedback = async (req, res) => {
  try {
    const { doctorId, appointmentId, rating, comment } = req.body;

    const existing = await Feedback.findOne({
      patient: req.user._id, appointment: appointmentId
    });
    if (existing) return res.status(400).json({ message: 'Feedback already submitted' });

    const feedback = await Feedback.create({
      patient: req.user._id,
      doctor: doctorId,
      appointment: appointmentId,
      rating, comment
    });

    // Update doctor rating
    const allFeedback = await Feedback.find({ doctor: doctorId, isBlocked: false });
    const avgRating = allFeedback.reduce((sum, f) => sum + f.rating, 0) / allFeedback.length;
    await User.findByIdAndUpdate(doctorId, {
      rating: avgRating.toFixed(1),
      totalRatings: allFeedback.length
    });

    res.status(201).json(feedback);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

const getDoctorFeedback = async (req, res) => {
  try {
    const feedbacks = await Feedback.find({ doctor: req.params.doctorId, isBlocked: false })
      .populate('patient', 'name avatar')
      .sort({ createdAt: -1 });
    res.json(feedbacks);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

const getAllFeedback = async (req, res) => {
  try {
    const feedbacks = await Feedback.find()
      .populate('patient', 'name')
      .populate('doctor', 'name')
      .sort({ createdAt: -1 });
    res.json(feedbacks);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

const blockFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.findByIdAndUpdate(
      req.params.id, { isBlocked: true }, { new: true }
    );
    res.json(feedback);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

module.exports = { submitFeedback, getDoctorFeedback, getAllFeedback, blockFeedback };