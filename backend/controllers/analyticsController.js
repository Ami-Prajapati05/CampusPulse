const asyncHandler = require('express-async-handler');
const Event = require('../models/Event');
const Booking = require('../models/Booking');
const User = require('../models/User');
const Payment = require('../models/Payment');
const { successResponse } = require('../utils/apiResponse');

const getPlatformAnalytics = asyncHandler(async (req, res) => {
  const [usersByRole, eventsByCategory, bookingsByMonth, revenueByMonth] = await Promise.all([
    User.aggregate([{ $group: { _id: '$role', count: { $sum: 1 } } }]),
    Booking.aggregate([
      { $lookup: { from: 'events', localField: 'event', foreignField: '_id', as: 'event' } },
      { $unwind: '$event' },
      { $lookup: { from: 'categories', localField: 'event.category', foreignField: '_id', as: 'category' } },
      { $unwind: '$category' },
      { $group: { _id: '$category.name', count: { $sum: 1 } } }
    ]),
    Booking.aggregate([
      { $group: { _id: { month: { $month: '$createdAt' }, year: { $year: '$createdAt' } }, count: { $sum: 1 } } },
      { $sort: { '_id.year': 1, '_id.month': 1 } }, { $limit: 12 }
    ]),
    Payment.aggregate([
      { $match: { status: 'paid' } },
      { $group: { _id: { month: { $month: '$createdAt' }, year: { $year: '$createdAt' } }, revenue: { $sum: '$amount' } } },
      { $sort: { '_id.year': 1, '_id.month': 1 } }, { $limit: 12 }
    ]),
  ]);
  successResponse(res, 200, 'Platform analytics', { usersByRole, eventsByCategory, bookingsByMonth, revenueByMonth });
});

module.exports = { getPlatformAnalytics };