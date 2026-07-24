const mongoose = require('mongoose');

const ticketTierSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true, default: 0 },
  totalSeats: { type: Number, required: true },
  bookedSeats: { type: Number, default: 0 },
  description: { type: String, default: '' },
});

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  shortDescription: { type: String, default: '' },
  
  category: { type: String, required: true },
  
  organizer: { type: mongoose.Schema.Types.Mixed },
  
  image: { type: String, default: '' },
  images: [{ type: String }],
  date: { type: Date, required: true },
  endDate: { type: Date },
  time: { type: String, required: true },
  endTime: { type: String },
  venue: { type: String, required: true },
  address: { type: String, default: '' },
  city: { type: String, default: '' },
  isOnline: { type: Boolean, default: false },
  onlineLink: { type: String, default: '' },
  ticketTiers: [ticketTierSchema],
  totalCapacity: { type: Number, required: true },
  registeredCount: { type: Number, default: 0 },
  tags: [{ type: String }],
  isFeatured: { type: Boolean, default: false },
  isPublished: { type: Boolean, default: true },
  status: { type: String, enum: ['upcoming', 'ongoing', 'completed', 'cancelled'], default: 'upcoming' },
  certificateEnabled: { type: Boolean, default: false },
  requirements: { type: String, default: '' },
  agenda: { type: String, default: '' },
}, { timestamps: true });

eventSchema.index({ title: 'text', description: 'text', tags: 'text' });

module.exports = mongoose.model('Event', eventSchema);