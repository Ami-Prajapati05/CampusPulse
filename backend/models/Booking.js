const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  ticketTier: { type: String, required: true },
  quantity: { type: Number, default: 1 },
  totalAmount: { type: Number, default:0 },
  paymentStatus: { type: String, enum: ['pending', 'paid', 'failed', 'refunded'], default: 'pending' },
  paymentId: { type: String, default: '' },
  orderId: { type: String, default: '' },
  bookingId: { type: String, unique: true },
  qrCode: { type: String, default: '' },
  status: { type: String, enum: ['pending','confirmed', 'cancelled', 'attended'], default: 'pending' },
  checkedIn: { type: Boolean, default: false },
  checkedInAt: { type: Date },
}, { timestamps: true });

bookingSchema.pre('save', async function (next) {
  if (!this.bookingId) {
    this.bookingId = `BK-${Date.now()}-${Math.random().toString(36).substr(2, 5).toUpperCase()}`;
  }
  next();
});

module.exports = mongoose.model('Booking', bookingSchema);