import projectServices from "../services/project.services.js";
import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";

const createProject = asyncHandler(async (req, res) => {
  const projectData = await projectServices.createProject(req.body, req.file);
  return res
    .status(201)
    .json(new ApiResponse(201, projectData.message, projectData.data));
});

const getAllProjects = asyncHandler(async (req, res) => {
  const projectData = await projectServices.getAllProjects(
    req.validatedQuery,
    req.isAdmin,
  );
  return res
    .status(200)
    .json(new ApiResponse(200, projectData.message, projectData.data));
});

const getProject = asyncHandler(async (req, res) => {
  const projectData = await projectServices.getProject(req.params.slug);
  return res
    .status(200)
    .json(new ApiResponse(200, projectData.message, projectData.data));
});

const updateProject = asyncHandler(async (req, res) => {
  const projectData = await projectServices.updateProject(
    req.params.id,
    req.params.slug,
    req.body,
    req.file,
  );

  return res
    .status(200)
    .json(new ApiResponse(200, projectData.message, projectData.data));
});

const deleteProject = asyncHandler(async (req, res) => {
  const projectData = await projectServices.deleteProject(
    req.params.id,
    req.params.slug,
  );

  return res.status(200).json(new ApiResponse(200, projectData.message));
});

export default {
  createProject,
  getAllProjects,
  getProject,
  updateProject,
  deleteProject,
};
