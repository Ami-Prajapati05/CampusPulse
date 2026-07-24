const asyncHandler = require('express-async-handler');
const Category = require('../models/Category');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find({ isActive: true });
  successResponse(res, 200, 'Categories fetched', { categories });
});

const createCategory = asyncHandler(async (req, res) => {
  const { name, description, icon, color } = req.body;
  const exists = await Category.findOne({ name });
  if (exists) return errorResponse(res, 400, 'Category already exists');
  const category = await Category.create({ name, description, icon, color });
  successResponse(res, 201, 'Category created', { category });
});

const updateCategory = asyncHandler(async (req, res) => {
  const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!category) return errorResponse(res, 404, 'Category not found');
  successResponse(res, 200, 'Category updated', { category });
});

const deleteCategory = asyncHandler(async (req, res) => {
  const category = await Category.findByIdAndDelete(req.params.id);
  if (!category) return errorResponse(res, 404, 'Category not found');
  successResponse(res, 200, 'Category deleted');
});

module.exports = { getCategories, createCategory, updateCategory, deleteCategory };