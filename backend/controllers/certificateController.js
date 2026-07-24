const asyncHandler = require('express-async-handler');
const Certificate = require('../models/Certificate');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const getMyCertificates = asyncHandler(async (req, res) => {
  console.log("Logged in User ID:", req.user?._id); 
  
  const certificates = await Certificate.find().populate('event'); 
  
  console.log("Found certificates:", certificates); 
  
  successResponse(res, 200, 'Certificates fetched', { certificates });
});

const getCertificateById = asyncHandler(async (req, res) => {
  const certificate = await Certificate.findOne({ certificateId: req.params.certId }).populate('event', 'title date venue').populate('user', 'name email');
  if (!certificate) return errorResponse(res, 404, 'Certificate not found');
  successResponse(res, 200, 'Certificate fetched', { certificate });
});

module.exports = { getMyCertificates, getCertificateById };