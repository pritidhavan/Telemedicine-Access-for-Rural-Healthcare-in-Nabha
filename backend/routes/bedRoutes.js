const express = require('express');
const router  = express.Router();
const { createBed, getAllBeds, bookBed, releaseBed, updateBed } = require('../controllers/bedController');
const { protect }   = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.post('/',           protect, authorize('admin'),   createBed);
router.get('/',            protect,                       getAllBeds);
router.put('/:id/book',    protect, authorize('patient'), bookBed);
router.put('/:id/release', protect, authorize('admin'),   releaseBed);
router.put('/:id',         protect, authorize('admin'),   updateBed);

module.exports = router;