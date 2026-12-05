import Education from "../models/Education.js";
import ApiError from "../utils/ApiError.js";

// Create a new education entry
const createEducation = async (data) => {
  const education = new Education({
    degree: data.degree,
    institution: data.institution,
    fieldOfStudy: data.fieldOfStudy || "",
    startYear: data.startYear,
    endYear: data.endYear ?? null,
    description: data.description || "",
    isCurrentlyStudying: data.isCurrentlyStudying ?? false,
    displayOrder: data.displayOrder ?? 0,
  });

  await education.save();

  return {
    message: "Education created successfully..",
    data: education,
  };
};

// Update an existing education entry by id
const updateEducation = async (id, data) => {
  const education = await Education.findById(id);

  if (!education) {
    throw new ApiError(404, "Education not found..");
  }

  const allowedFields = [
    "degree",
    "institution",
    "fieldOfStudy",
    "startYear",
    "endYear",
    "description",
    "isCurrentlyStudying",
    "displayOrder",
  ];

  for (const [key, value] of Object.entries(data)) {
    if (allowedFields.includes(key)) {
      education[key] = value;
    }
  }

  await education.save();

  return {
    message: "Education updated successfully..",
    data: education,
  };
};

// Get all education entries
const getAllEducations = async () => {
  const educations = await Education.find().sort({ displayOrder: 1, startYear: -1 }).select("-__v");

  return {
    message: "Educations fetched successfully..",
    data: educations,
  };
};

// Get a single education entry by id
const getEducation = async (id) => {
  const education = await Education.findById(id).select("-__v");

  if (!education) {
    throw new ApiError(404, "Education not found..");
  }

  return {
    message: "Education fetched successfully..",
    data: education,
  };
};

// Delete an education entry by id
const deleteEducation = async (id) => {
  const education = await Education.findById(id);

  if (!education) {
    throw new ApiError(404, "Education not found..");
  }

  await Education.deleteOne({ _id: id });

  return {
    message: "Education deleted successfully..",
  };
};

export default {
  createEducation,
  updateEducation,
  getAllEducations,
  getEducation,
  deleteEducation,
};
