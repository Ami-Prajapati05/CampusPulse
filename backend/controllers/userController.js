const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const getAllUsers = asyncHandler(async (req, res) => {
  const { role, page = 1, limit = 20, search } = req.query;
  const query = {};
  if (role) query.role = role;
  if (search) query.$or = [{ name: new RegExp(search, 'i') }, { email: new RegExp(search, 'i') }];
  const skip = (page - 1) * limit;
  const [users, total] = await Promise.all([User.find(query).select('-password').skip(skip).limit(Number(limit)).sort({ createdAt: -1 }), User.countDocuments(query)]);
  successResponse(res, 200, 'Users fetched', { users, total });
});

const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select('-password');
  if (!user) return errorResponse(res, 404, 'User not found');
  successResponse(res, 200, 'User fetched', { user });
});

const updateUserStatus = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, { isActive: req.body.isActive }, { new: true }).select('-password');
  if (!user) return errorResponse(res, 404, 'User not found');
  successResponse(res, 200, 'User status updated', { user });
});

const deleteUser = asyncHandler(async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  successResponse(res, 200, 'User deleted');
});

module.exports = { getAllUsers, getUserById, updateUserStatus, deleteUser };