const express = require('express');
const router = express.Router();
const { getPlatformAnalytics } = require('../controllers/analyticsController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.get('/platform', protect, authorize('admin'), getPlatformAnalytics);

module.exports = router;