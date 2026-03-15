const express = require('express');
const router  = express.Router();
const {
  createPrescription,
  getMyPrescriptions,
  getDoctorPrescriptions,
} = require('../controllers/prescriptionController');
const { protect }    = require('../middleware/authMiddleware');
const { authorize }  = require('../middleware/roleMiddleware');

router.post('/',        protect, authorize('doctor'),  createPrescription);
router.get('/my',       protect, authorize('patient'), getMyPrescriptions);
router.get('/doctor',   protect, authorize('doctor'),  getDoctorPrescriptions);

module.exports = router;