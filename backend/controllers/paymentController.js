const asyncHandler = require('express-async-handler');
const { createOrder, verifyPayment } = require('../services/razorpayService');
const Booking = require('../models/Booking');
const Payment = require('../models/Payment');
const Event = require('../models/Event');
const Notification = require('../models/Notification');
const { generateBookingQR } = require('../services/qrService');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const initiatePayment = asyncHandler(async (req, res) => {
  const { bookingId } = req.body;
  const booking = await Booking.findById(bookingId).populate('event');
  if (!booking) return errorResponse(res, 404, 'Booking not found');
  const order = await createOrder(booking.totalAmount, 'INR', `receipt_${booking._id}`);
  const payment = await Payment.create({ user: req.user._id, booking: booking._id, event: booking.event._id, razorpayOrderId: order.id, amount: booking.totalAmount });
  booking.orderId = order.id;
  await booking.save();
  successResponse(res, 200, 'Payment order created', { order, payment, key: process.env.RAZORPAY_KEY_ID });
});

const verifyAndConfirmPayment = asyncHandler(async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, bookingId } = req.body;
  const isValid = verifyPayment(razorpay_order_id, razorpay_payment_id, razorpay_signature);
  if (!isValid) return errorResponse(res, 400, 'Payment verification failed');
  const booking = await Booking.findById(bookingId).populate('event');
  if (!booking) return errorResponse(res, 404, 'Booking not found');
  const qrCode = await generateBookingQR(booking);
  booking.paymentStatus = 'paid';
  booking.paymentId = razorpay_payment_id;
  booking.qrCode = qrCode;
  booking.status = 'confirmed';
  await booking.save();
  const event = await Event.findById(booking.event._id);
  const tier = event.ticketTiers.find(t => t.name === booking.ticketTier);
  if (tier) { tier.bookedSeats += booking.quantity; event.registeredCount += booking.quantity; await event.save(); }
  await Payment.findOneAndUpdate({ razorpayOrderId: razorpay_order_id }, { razorpayPaymentId: razorpay_payment_id, razorpaySignature: razorpay_signature, status: 'paid' });
  await Notification.create({ user: req.user._id, title: 'Payment Successful', message: `Payment for ${booking.event.title} confirmed.`, type: 'payment' });
  successResponse(res, 200, 'Payment verified and booking confirmed', { booking });
});

const getMyPayments = asyncHandler(async (req, res) => {
  const payments = await Payment.find({ user: req.user._id }).populate('event', 'title image date').sort({ createdAt: -1 });
  successResponse(res, 200, 'Payments fetched', { payments });
});

module.exports = { initiatePayment, verifyAndConfirmPayment, getMyPayments };