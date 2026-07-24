const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const generateToken = require('../utils/generateToken');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const register = asyncHandler(async (req, res) => {
  const { name, email, password, role, college, department, year } = req.body;
  const userExists = await User.findOne({ email });
  if (userExists) return errorResponse(res, 400, 'User already exists with this email');
  const user = await User.create({ name, email, password, role: role || 'student', college, department, year });
  const token = generateToken(user._id);
  successResponse(res, 201, 'Registration successful', {
    token,
    user: { _id: user._id, name: user.name, email: user.email, role: user.role, avatar: user.avatar }
  });
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await user.matchPassword(password))) {
    return errorResponse(res, 401, 'Invalid email or password');
  }
  if (!user.isActive) return errorResponse(res, 403, 'Account has been deactivated');
  const token = generateToken(user._id);
  successResponse(res, 200, 'Login successful', {
    token,
    user: { _id: user._id, name: user.name, email: user.email, role: user.role, avatar: user.avatar, college: user.college }
  });
});

const getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select('-password');
  successResponse(res, 200, 'User fetched', { user });
});

const updateProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) return errorResponse(res, 404, 'User not found');
  const { name, phone, college, department, year, bio } = req.body;
  user.name = name || user.name;
  user.phone = phone || user.phone;
  user.college = college || user.college;
  user.department = department || user.department;
  user.year = year || user.year;
  user.bio = bio || user.bio;
  if (req.file) user.avatar = req.file.path;
  await user.save();
  successResponse(res, 200, 'Profile updated', { user });
});

const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const user = await User.findById(req.user._id);
  if (!(await user.matchPassword(currentPassword))) return errorResponse(res, 400, 'Current password is incorrect');
  user.password = newPassword;
  await user.save();
  successResponse(res, 200, 'Password changed successfully');
});

module.exports = { register, login, getMe, updateProfile, changePassword };