const express = require('express');
const router = express.Router();
const { getEvents, getEventById, createEvent, updateEvent, deleteEvent, getFeaturedEvents, getOrganizerEvents } = require('../controllers/eventController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');
const { uploadSingle } = require('../middleware/uploadMiddleware');

router.get('/', getEvents);
router.get('/featured', getFeaturedEvents);
router.get('/my-events', protect, authorize('organizer', 'admin'), getOrganizerEvents);
router.get('/:id', getEventById);
router.post('/', protect, authorize('organizer', 'admin'), uploadSingle, createEvent);
router.put('/:id', protect, authorize('organizer', 'admin'), uploadSingle, updateEvent);
router.delete('/:id', protect, authorize('organizer', 'admin'), deleteEvent);

module.exports = router;