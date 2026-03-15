const express = require('express');
const router  = express.Router();
const {
  bookAppointment,
  getMyAppointments,
  getDoctorAppointments,
  getAllAppointments,
  getAppointmentById,
  approveAppointment,
  rejectAppointment,
  completeAppointment,
} = require('../controllers/appointmentController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.post('/',              protect, authorize('patient'),        bookAppointment);
router.get('/my',             protect, authorize('patient'),        getMyAppointments);
router.get('/doctor',         protect, authorize('doctor'),         getDoctorAppointments);
router.get('/all',            protect, authorize('admin'),          getAllAppointments);
router.get('/:id',            protect,                              getAppointmentById);
router.put('/:id/approve',    protect, authorize('doctor'),         approveAppointment);
router.put('/:id/reject',     protect, authorize('doctor'),         rejectAppointment);
router.put('/:id/complete',   protect, authorize('doctor'),         completeAppointment);

module.exports = router;