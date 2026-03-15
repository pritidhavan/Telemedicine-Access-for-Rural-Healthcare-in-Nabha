const express = require('express');
const router  = express.Router();
const { getAllDoctors, getPendingDoctors, getAllPatients, approveDoctor, blockUser, unblockUser, updateProfile } = require('../controllers/doctorController');
const { protect }   = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.get('/',           protect,                       getAllDoctors);
router.get('/pending',    protect, authorize('admin'),   getPendingDoctors);
router.get('/patients',   protect, authorize('admin'),   getAllPatients);
router.put('/:id/approve',protect, authorize('admin'),   approveDoctor);
router.put('/:id/block',  protect, authorize('admin'),   blockUser);
router.put('/:id/unblock',protect, authorize('admin'),   unblockUser);
router.put('/profile',    protect,                       updateProfile);

module.exports = router;