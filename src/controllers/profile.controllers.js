import profileServices from "../services/profile.services.js";
import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";

const createProfile = asyncHandler(async (req, res) => {
  const profileData = await profileServices.createProfile(
    req.body,
    req.files?.image?.[0],
    req.files?.resume?.[0],
  );

  return res
    .status(201)
    .json(new ApiResponse(201, profileData.message, profileData.data));
});

const updateProfile = asyncHandler(async (req, res) => {
  const profileData = await profileServices.updateProfile(
    req.params.id,
    req.body,
    req.files?.resume?.[0],
  );

  return res
    .status(200)
    .json(new ApiResponse(200, profileData.message, profileData.data));
});

const updateProfileImage = asyncHandler(async (req, res) => {
  const profileData = await profileServices.updateProfileImage(
    req.params.id,
    req.files?.image?.[0],
  );

  return res
    .status(200)
    .json(new ApiResponse(200, profileData.message, profileData.data));
});

const getProfile = asyncHandler(async (req, res) => {
  const profileData = await profileServices.getProfile();

  return res
    .status(200)
    .json(new ApiResponse(200, profileData.message, profileData.data));
});

const deleteProfile = asyncHandler(async (req, res) => {
  const profileData = await profileServices.deleteProfile();

  return res
    .status(200)
    .json(new ApiResponse(200, profileData.message, null));
});

export default {
  createProfile,
  updateProfile,
  updateProfileImage,
  getProfile,
  deleteProfile,
};
