import categoryServices from "../services/category.services.js";
import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";

const createCategory = asyncHandler(async (req, res) => {
  const categoryData = await categoryServices.createCategory(req.body);
  return res
    .status(201)
    .json(new ApiResponse(201, categoryData.message, categoryData.data));
});

const getAllCategories = asyncHandler(async (req, res) => {
  const categoryData = await categoryServices.getAllCategories(
    req.validatedQuery,
  );
  return res
    .status(200)
    .json(new ApiResponse(200, categoryData.message, categoryData.data));
});

const getCategory = asyncHandler(async (req, res) => {
  const categoryData = await categoryServices.getCategory(req.params.slug);
  return res
    .status(200)
    .json(new ApiResponse(200, categoryData.message, categoryData.data));
});

const updateCategory = asyncHandler(async (req, res) => {
  const categoryData = await categoryServices.updateCategory(
    req.params.id,
    req.params.slug,
    req.body,
  );
  return res
    .status(200)
    .json(new ApiResponse(200, categoryData.message, categoryData.data));
});

const deleteCategory = asyncHandler(async (req, res) => {
  const categoryData = await categoryServices.deleteCategory(
    req.params.id,
    req.params.slug,
  );
  return res.status(200).json(new ApiResponse(200, categoryData.message));
});

export default {
  createCategory,
  getAllCategories,
  getCategory,
  updateCategory,
  deleteCategory,
};
