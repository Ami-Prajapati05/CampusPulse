const express = require('express');
const router = express.Router();
const { getOrganizerDashboard, getOrganizerRevenue } = require('../controllers/organizerController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.get('/dashboard', protect, authorize('organizer'), getOrganizerDashboard);
router.get('/revenue', protect, authorize('organizer'), getOrganizerRevenue);

module.exports = router;