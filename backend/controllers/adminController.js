const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const Event = require('../models/Event');
const Booking = require('../models/Booking');
const Payment = require('../models/Payment');
const { successResponse } = require('../utils/apiResponse');

const getDashboardStats = asyncHandler(async (req, res) => {
  const [totalUsers, totalEvents, totalBookings, totalRevenue, recentBookings, recentEvents] = await Promise.all([
    User.countDocuments({ role: 'student' }),
    Event.countDocuments(),
    Booking.countDocuments({ status: 'confirmed' }),
    Payment.aggregate([{ $match: { status: 'paid' } }, { $group: { _id: null, total: { $sum: '$amount' } } }]),
    Booking.find().populate('user', 'name email').populate('event', 'title date').sort({ createdAt: -1 }).limit(5),
    Event.find().populate('organizer', 'name').sort({ createdAt: -1 }).limit(5),
  ]);
  successResponse(res, 200, 'Admin dashboard stats', {
    stats: { totalUsers, totalEvents, totalBookings, totalRevenue: totalRevenue[0]?.total || 0 },
    recentBookings,
    recentEvents,
  });
});

const getRevenueAnalytics = asyncHandler(async (req, res) => {
  const monthlyRevenue = await Payment.aggregate([
    { $match: { status: 'paid' } },
    { $group: { _id: { month: { $month: '$createdAt' }, year: { $year: '$createdAt' } }, revenue: { $sum: '$amount' }, count: { $sum: 1 } } },
    { $sort: { '_id.year': 1, '_id.month': 1 } },
    { $limit: 12 }
  ]);
  successResponse(res, 200, 'Revenue analytics', { monthlyRevenue });
});

const sendSystemNotification = asyncHandler(async (req, res) => {
  const Notification = require('../models/Notification');
  const { title, message, targetRole } = req.body;
  const query = targetRole && targetRole !== 'all' ? { role: targetRole } : {};
  const users = await User.find(query).select('_id');
  const notifications = users.map(u => ({ user: u._id, title, message, type: 'system' }));
  await Notification.insertMany(notifications);
  successResponse(res, 200, `Notifications sent to ${notifications.length} users`);
});

module.exports = { getDashboardStats, getRevenueAnalytics, sendSystemNotification };