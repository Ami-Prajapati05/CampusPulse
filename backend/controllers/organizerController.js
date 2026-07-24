const asyncHandler = require('express-async-handler');
const Event = require('../models/Event');
const Booking = require('../models/Booking');
const Payment = require('../models/Payment');
const { successResponse } = require('../utils/apiResponse');

const getOrganizerDashboard = asyncHandler(async (req, res) => {
  const events = await Event.find({ organizer: req.user._id });
  const eventIds = events.map(e => e._id);
  const [totalBookings, totalRevenue, recentBookings] = await Promise.all([
    Booking.countDocuments({ event: { $in: eventIds }, status: 'confirmed' }),
    Payment.aggregate([{ $match: { event: { $in: eventIds }, status: 'paid' } }, { $group: { _id: null, total: { $sum: '$amount' } } }]),
    Booking.find({ event: { $in: eventIds } }).populate('user', 'name email avatar').populate('event', 'title date').sort({ createdAt: -1 }).limit(10),
  ]);
  successResponse(res, 200, 'Organizer dashboard', {
    stats: { totalEvents: events.length, totalBookings, totalRevenue: totalRevenue[0]?.total || 0 },
    events: events.slice(0, 5),
    recentBookings,
  });
});

const getOrganizerRevenue = asyncHandler(async (req, res) => {
  const events = await Event.find({ organizer: req.user._id }).select('_id');
  const eventIds = events.map(e => e._id);
  const monthlyRevenue = await Payment.aggregate([
    { $match: { event: { $in: eventIds }, status: 'paid' } },
    { $group: { _id: { month: { $month: '$createdAt' }, year: { $year: '$createdAt' } }, revenue: { $sum: '$amount' }, count: { $sum: 1 } } },
    { $sort: { '_id.year': 1, '_id.month': 1 } },
  ]);
  successResponse(res, 200, 'Organizer revenue', { monthlyRevenue });
});

module.exports = { getOrganizerDashboard, getOrganizerRevenue };