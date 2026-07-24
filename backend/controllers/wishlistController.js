const asyncHandler = require('express-async-handler');
const Wishlist = require('../models/Wishlist');
const { successResponse } = require('../utils/apiResponse');

const getWishlist = asyncHandler(async (req, res) => {
  let wishlist = await Wishlist.findOne({ user: req.user._id }).populate({ path: 'events', populate: { path: 'category', select: 'name icon color' } });
  if (!wishlist) wishlist = { events: [] };
  successResponse(res, 200, 'Wishlist fetched', { wishlist });
});

const toggleWishlist = asyncHandler(async (req, res) => {
  const { eventId } = req.body;
  let wishlist = await Wishlist.findOne({ user: req.user._id });
  if (!wishlist) wishlist = await Wishlist.create({ user: req.user._id, events: [] });
  const index = wishlist.events.indexOf(eventId);
  let added;
  if (index === -1) { wishlist.events.push(eventId); added = true; }
  else { wishlist.events.splice(index, 1); added = false; }
  await wishlist.save();
  successResponse(res, 200, added ? 'Added to wishlist' : 'Removed from wishlist', { added });
});

module.exports = { getWishlist, toggleWishlist };