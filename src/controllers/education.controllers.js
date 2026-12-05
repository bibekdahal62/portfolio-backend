import educationServices from "../services/education.services.js";
import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";

const createEducation = asyncHandler(async (req, res) => {
  const educationData = await educationServices.createEducation(req.body);

  return res
    .status(201)
    .json(new ApiResponse(201, educationData.message, educationData.data));
});

const updateEducation = asyncHandler(async (req, res) => {
  const educationData = await educationServices.updateEducation(
    req.params.id,
    req.body,
  );

  return res
    .status(200)
    .json(new ApiResponse(200, educationData.message, educationData.data));
});

const getAllEducations = asyncHandler(async (req, res) => {
  const educationData = await educationServices.getAllEducations();

  return res
    .status(200)
    .json(new ApiResponse(200, educationData.message, educationData.data));
});

const getEducation = asyncHandler(async (req, res) => {
  const educationData = await educationServices.getEducation(req.params.id);

  return res
    .status(200)
    .json(new ApiResponse(200, educationData.message, educationData.data));
});

const deleteEducation = asyncHandler(async (req, res) => {
  const educationData = await educationServices.deleteEducation(req.params.id);

  return res
    .status(200)
    .json(new ApiResponse(200, educationData.message, null));
});

export default {
  createEducation,
  updateEducation,
  getAllEducations,
  getEducation,
  deleteEducation,
};
