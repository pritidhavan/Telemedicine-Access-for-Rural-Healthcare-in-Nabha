const express = require('express');
const router  = express.Router();
const { protect }   = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.post('/', protect, authorize('patient'), async (req, res) => {
  res.json({ message: 'Feedback received' });
});

module.exports = router;