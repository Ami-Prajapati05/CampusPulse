const express = require('express');
const router = express.Router();
const { getDashboardStats, getRevenueAnalytics, sendSystemNotification } = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.get('/dashboard', protect, authorize('admin'), getDashboardStats);
router.get('/revenue', protect, authorize('admin'), getRevenueAnalytics);
router.post('/notify', protect, authorize('admin'), sendSystemNotification);

module.exports = router;