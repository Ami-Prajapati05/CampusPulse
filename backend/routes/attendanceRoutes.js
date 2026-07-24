const express = require('express');
const router = express.Router();
const { checkIn, getEventAttendance, getMyAttendance } = require('../controllers/attendanceController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.post('/checkin', protect, authorize('organizer', 'admin'), checkIn);
router.get('/event/:eventId', protect, authorize('organizer', 'admin'), getEventAttendance);
router.get('/my', protect, getMyAttendance);

module.exports = router;