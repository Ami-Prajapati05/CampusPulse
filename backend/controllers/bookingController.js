const asyncHandler = require('express-async-handler');
const Booking = require('../models/Booking');
const Event = require('../models/Event');
const Notification = require('../models/Notification');
const { generateBookingQR } = require('../services/qrService');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const createBooking = asyncHandler(async (req, res) => {
  const { eventId, ticketTier, quantity = 1 } = req.body;
  
  const event = await Event.findById(eventId);
  if (!event) return errorResponse(res, 404, 'Event not found');
  if (event.registeredCount >= event.totalCapacity) return errorResponse(res, 400, 'Event is fully booked');
  
  const tier = event.ticketTiers.find(t => t.name === ticketTier);
  if (!tier) return errorResponse(res, 400, 'Invalid ticket tier');
  if (tier.bookedSeats + quantity > tier.totalSeats) return errorResponse(res, 400, 'Not enough seats in this tier');

  const existingBooking = await Booking.findOne({
    user: req.user._id,
    event: eventId,
    status: 'confirmed'
  });
  if (existingBooking) {
    return errorResponse(res, 400, 'You have already registered for this event. Duplicate bookings are not allowed.');
  }
  
  const totalAmount = tier.price * quantity;

  const isFree = totalAmount === 0;

  const booking = await Booking.create({ 
    user: req.user._id, 
    event: eventId, 
    ticketTier, 
    quantity, 
    totalAmount, 
    paymentStatus: isFree ? 'paid' : 'pending',
    status: isFree ? 'confirmed' : 'pending' 
  });

  if (isFree) {
    const qrCode = await generateBookingQR(booking);
    booking.qrCode = qrCode;
    await booking.save();
    
    tier.bookedSeats += quantity;
    event.registeredCount += quantity;
    await event.save();
    
    await Notification.create({ 
      user: req.user._id, 
      title: 'Booking Confirmed', 
      message: `Your booking for ${event.title} is confirmed.`, 
      type: 'booking' 
    });
  }

  successResponse(res, 201, isFree ? 'Booking created successfully' : 'Booking initiated, payment pending', { booking });
});

const verifySimulatedPayment = asyncHandler(async (req, res) => {
  const { bookingId } = req.body;
  
  const booking = await Booking.findById(bookingId);
  if (!booking) return errorResponse(res, 404, 'Booking not found');
  if (booking.status === 'confirmed') return errorResponse(res, 400, 'Booking already confirmed');

  booking.paymentStatus = 'paid';
  booking.status = 'confirmed';
  
  const qrCode = await generateBookingQR(booking);
  booking.qrCode = qrCode;
  await booking.save();

  const event = await Event.findById(booking.event);
  if (event) {
    const tier = event.ticketTiers.find(t => t.name === booking.ticketTier);
    if (tier) {
      tier.bookedSeats += booking.quantity;
    }
    event.registeredCount += booking.quantity;
    await event.save();
  }

  await Notification.create({ 
    user: booking.user, 
    title: 'Payment Successful', 
    message: `Your payment for ${event?.title || 'Paid Event'} was verified. Booking confirmed!`, 
    type: 'booking' 
  });

  successResponse(res, 200, 'Payment simulated and verified successfully', { booking });
});

const getMyBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id })
    .populate({ path: 'event', populate: { path: 'category', select: 'name icon' } })
    .sort({ createdAt: -1 });
  successResponse(res, 200, 'Bookings fetched', { bookings });
});

const getBookingById = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id).populate('event').populate('user', 'name email');
  if (!booking) return errorResponse(res, 404, 'Booking not found');
  if (booking.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin' && req.user.role !== 'organizer') {
    return errorResponse(res, 403, 'Not authorized');
  }
  successResponse(res, 200, 'Booking fetched', { booking });
});

const cancelBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id);
  if (!booking) return errorResponse(res, 404, 'Booking not found');
  if (booking.user.toString() !== req.user._id.toString()) return errorResponse(res, 403, 'Not authorized');
  booking.status = 'cancelled';
  await booking.save();
  successResponse(res, 200, 'Booking cancelled');
});

const getEventBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({ event: req.params.eventId }).populate('user', 'name email avatar college');
  successResponse(res, 200, 'Event bookings fetched', { bookings });
});

module.exports = { createBooking, verifySimulatedPayment, getMyBookings, getBookingById, cancelBooking, getEventBookings };