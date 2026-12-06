import blogServices from "../services/blog.services.js";
import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";

const createBlog = asyncHandler(async (req, res) => {
  const blogData = await blogServices.createBlog(
    req.body,
    req.file,
    req.user.id,
  );
  return res
    .status(201)
    .json(new ApiResponse(201, blogData.message, blogData.data));
});

const getAllBlogs = asyncHandler(async (req, res) => {
  const blogData = await blogServices.getAllBlogs(
    req.validatedQuery,
    req.isAdmin,
  );
  return res
    .status(200)
    .json(new ApiResponse(200, blogData.message, blogData.data));
});

const getBlog = asyncHandler(async (req, res) => {
  const blogData = await blogServices.getBlog(req.params.slug, req.isAdmin);
  return res
    .status(200)
    .json(new ApiResponse(200, blogData.message, blogData.data));
});

const updateBlog = asyncHandler(async (req, res) => {
  const blogData = await blogServices.updateBlog(
    req.params.id,
    req.params.slug,
    req.body,
  );
  return res
    .status(200)
    .json(new ApiResponse(200, blogData.message, blogData.data));
});

const updateBlogCoverImage = asyncHandler(async (req, res) => {
  const blogData = await blogServices.updateBlogCoverImage(
    req.params.id,
    req.params.slug,
    req.file,
  );
  return res
    .status(200)
    .json(new ApiResponse(200, blogData.message, blogData.data));
});

const deleteBlog = asyncHandler(async (req, res) => {
  const blogData = await blogServices.deleteBlog(
    req.params.id,
    req.params.slug,
  );
  return res.status(200).json(new ApiResponse(200, blogData.message));
});

export default {
  createBlog,
  getAllBlogs,
  getBlog,
  updateBlog,
  updateBlogCoverImage,
  deleteBlog,
};
