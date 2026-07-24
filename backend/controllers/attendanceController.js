const asyncHandler = require('express-async-handler');
const Attendance = require('../models/Attendance');
const Booking = require('../models/Booking');
const Certificate = require('../models/Certificate');
const Event = require('../models/Event');
const { generateCertificateData } = require('../utils/generateCertificate');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const checkIn = asyncHandler(async (req, res) => {
  const { bookingId } = req.body;
  const booking = await Booking.findOne({ bookingId }).populate('event').populate('user', 'name email');
  if (!booking) return errorResponse(res, 404, 'Booking not found');
  if (booking.checkedIn) return errorResponse(res, 400, 'Already checked in');
  booking.checkedIn = true;
  booking.checkedInAt = new Date();
  booking.status = 'attended';
  await booking.save();
  const attendance = await Attendance.create({ user: booking.user._id, event: booking.event._id, booking: booking._id, checkedInBy: req.user._id });
  if (booking.event.certificateEnabled) {
    const certData = generateCertificateData(booking.user, booking.event);
    const existingCert = await Certificate.findOne({ user: booking.user._id, event: booking.event._id });
    if (!existingCert) {
      await Certificate.create({ user: booking.user._id, event: booking.event._id, booking: booking._id, certificateId: certData.certificateId });
    }
  }
  successResponse(res, 200, 'Check-in successful', { attendance, booking });
});

const getEventAttendance = asyncHandler(async (req, res) => {
  const attendance = await Attendance.find({ event: req.params.eventId }).populate('user', 'name email avatar').sort({ checkedInAt: -1 });
  successResponse(res, 200, 'Attendance fetched', { attendance });
});

const getMyAttendance = asyncHandler(async (req, res) => {
  const attendance = await Attendance.find({ user: req.user._id }).populate('event', 'title date venue image').sort({ checkedInAt: -1 });
  successResponse(res, 200, 'My attendance fetched', { attendance });
});

module.exports = { checkIn, getEventAttendance, getMyAttendance };