import Project from "../models/Project.js";
import ApiError from "../utils/ApiError.js";
import { uploadFiles, deleteFile } from "../utils/fileUploader.js";
import slugUtils from "../utils/slugUtils.js";

const createProject = async (data, file) => {
  const slug = await slugUtils.generateUniqueSlug(data.title, Project);

  const uploadedFile = await uploadFiles([file], "projects");

  const project = new Project({
    title: data.title,
    slug: slug,
    description: data.description,
    technologies: data.technologies,
    thumbnail: {
      url: uploadedFile[0].secure_url,
      publicId: uploadedFile[0].public_id,
    },
    githubUrl: data.githubUrl,
    liveUrl: data.liveUrl || "", // added because the Project model/schema has a liveUrl field
  });
  await project.save();

  return {
    message: "project created successfully..",
    data: project,
  };
};

// Update an existing project
const updateProject = async (id, slug, data, file) => {
  const project = await Project.findOne({
    _id: id,
    slug: slug,
  });

  if (!project) {
    throw new ApiError(404, "Project not found");
  }

  // Allowed fields for updating
  const allowedFields = [
    "title",
    "description",
    "technologies",
    "githubUrl",
    "liveUrl",
    "isFeatured",
    "status",
  ];

  // Update only the fields provided by the client
  for (const [key, value] of Object.entries(data)) {
    if (allowedFields.includes(key)) {
      project[key] = value;
    }
  }

  // Replace thumbnail if a new file is uploaded
  if (file) {
    const uploadedFile = await uploadFiles([file]);

    project.thumbnail = {
      url: uploadedFile[0].secure_url,
      publicId: uploadedFile[0].public_id,
    };
  }

  await project.save();

  return {
    message: "Project updated successfully",
    data: project,
  };
};

// Delete an existing project by id and slug
const deleteProject = async (id, slug) => {
  const project = await Project.findOne({
    _id: id,
    slug: slug,
  });

  if (!project) {
    throw new ApiError(404, "Project not found");
  }

  // Delete the thumbnail image from Cloudinary
  if (project.thumbnail?.publicId) {
    await deleteFile(project.thumbnail.publicId);
  }

  await project.deleteOne();

  return {
    message: "Project deleted successfully",
  };
};

// Get all projects with search, filtering, pagination and sorting
const getAllProjects = async (query, isAdmin = false) => {
  const page = parseInt(query.page, 10) || 1;
  const limit = parseInt(query.limit, 10) || 10;
  const skip = (page - 1) * limit;

  const search = query.search || "";
  const isFeatured = query.isFeatured || "";
  const technologies = query.technologies || "";
  const sortBy = query.sortBy || "createdAt";
  const sortOrder = query.sortOrder === "asc" ? 1 : -1;

  const filter = {};

  // If a search keyword is given, match it against title, description or technologies (case-insensitive)
  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
      { technologies: { $in: [search] } },
    ];
  }

  if (isFeatured !== "") {
    filter.isFeatured = isFeatured === "true";
  }

  if (technologies) {
    filter.technologies = technologies;
  }

  // Public users can only see published projects.
  // Admins see all projects unless a specific status filter is provided.
  if (!isAdmin) {
    filter.status = "published";
  } else if (query.status) {
    filter.status = query.status;
  }

  // Fetch projects with sorting, skipping and limiting
  const projects = await Project.find(filter)
    .sort({ [sortBy]: sortOrder })
    .skip(skip)
    .limit(limit)
    .select("-__v");

  // Count total matching projects (needed for pagination info)
  const totalProjects = await Project.countDocuments(filter);

  const totalPages = Math.ceil(totalProjects / limit);

  return {
    message: "Projects fetched successfully",
    data: projects,
    pagination: {
      totalProjects,
      totalPages,
      currentPage: page,
      limit,
    },
  };
};

const getProject = async (slug) => {
  const project = await Project.findOne({ slug, status: "published" })
    .select("-__v")
    .lean();

  if (!project) {
    throw new ApiError(404, "Project not found..");
  }

  return {
    message: "Project fetched successfully..",
    data: project,
  };
};

export default {
  createProject,
  getAllProjects,
  getProject,
  updateProject,
  deleteProject,
};
