const express = require('express');
const router = express.Router();
const { createBooking, verifySimulatedPayment, getMyBookings, getBookingById, cancelBooking, getEventBookings } = require('../controllers/bookingController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.post('/', protect, authorize('student'), createBooking);

router.post('/verify-simulated', protect, verifySimulatedPayment);

router.get('/my', protect, getMyBookings);
router.get('/event/:eventId', protect, authorize('organizer', 'admin'), getEventBookings);
router.get('/:id', protect, getBookingById);
router.put('/:id/cancel', protect, cancelBooking);

module.exports = router;