const asyncHandler = require('express-async-handler');
const Event = require('../models/Event');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const getEvents = asyncHandler(async (req, res) => {
  const { search, category, city, status, featured, page = 1, limit = 12 } = req.query;
  const query = { isPublished: true };
  if (search) query.$text = { $search: search };
  if (category) query.category = category;
  if (city) query.city = new RegExp(city, 'i');
  if (status) query.status = status;
  if (featured === 'true') query.isFeatured = true;
  const skip = (page - 1) * limit;
  const [events, total] = await Promise.all([
    Event.find(query).populate('category', 'name icon color').populate('organizer', 'name avatar').sort({ date: 1 }).skip(skip).limit(Number(limit)),
    Event.countDocuments(query)
  ]);
  successResponse(res, 200, 'Events fetched', { events, total, page: Number(page), pages: Math.ceil(total / limit) });
});

const getEventById = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id).populate('category', 'name icon color').populate('organizer', 'name avatar email');
  if (!event) return errorResponse(res, 404, 'Event not found');
  successResponse(res, 200, 'Event fetched', { event });
});

const createEvent = asyncHandler(async (req, res) => {
  const { title, description, shortDescription, category, date, endDate, time, endTime, venue, address, city, isOnline, onlineLink, totalCapacity, ticketTiers, tags, isFeatured, certificateEnabled, requirements, agenda } = req.body;
  const event = await Event.create({
    title, description, shortDescription, category, organizer: req.user._id,
    image: req.file ? req.file.path : '',
    date, endDate, time, endTime, venue, address, city, isOnline, onlineLink,
    totalCapacity, ticketTiers: ticketTiers ? JSON.parse(ticketTiers) : [],
    tags: tags ? JSON.parse(tags) : [],
    isFeatured, certificateEnabled, requirements, agenda
  });
  await event.populate('category', 'name icon');
  successResponse(res, 201, 'Event created', { event });
});

const updateEvent = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) return errorResponse(res, 404, 'Event not found');
  if (event.organizer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return errorResponse(res, 403, 'Not authorized to update this event');
  }
  const updateData = { ...req.body };
  if (req.file) updateData.image = req.file.path;
  if (updateData.ticketTiers) updateData.ticketTiers = JSON.parse(updateData.ticketTiers);
  if (updateData.tags) updateData.tags = JSON.parse(updateData.tags);
  const updated = await Event.findByIdAndUpdate(req.params.id, updateData, { new: true }).populate('category', 'name icon').populate('organizer', 'name avatar');
  successResponse(res, 200, 'Event updated', { event: updated });
});

const deleteEvent = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) return errorResponse(res, 404, 'Event not found');
  if (event.organizer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return errorResponse(res, 403, 'Not authorized to delete this event');
  }
  await Event.findByIdAndDelete(req.params.id);
  successResponse(res, 200, 'Event deleted');
});

const getFeaturedEvents = asyncHandler(async (req, res) => {
  const events = await Event.find({ isFeatured: true, isPublished: true, status: 'upcoming' })
    .populate('category', 'name icon color').populate('organizer', 'name avatar').limit(6).sort({ date: 1 });
  successResponse(res, 200, 'Featured events fetched', { events });
});

const getOrganizerEvents = asyncHandler(async (req, res) => {
  const events = await Event.find({ organizer: req.user._id }).populate('category', 'name icon color').sort({ createdAt: -1 });
  successResponse(res, 200, 'Organizer events fetched', { events });
});

module.exports = { getEvents, getEventById, createEvent, updateEvent, deleteEvent, getFeaturedEvents, getOrganizerEvents };