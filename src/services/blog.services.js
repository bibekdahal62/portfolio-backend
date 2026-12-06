import Blog from "../models/Blog.js";
import ApiError from "../utils/ApiError.js";
import { uploadFiles, deleteFile } from "../utils/fileUploader.js";
import slugUtils from "../utils/slugUtils.js";
import calculateReadingTime from "../utils/readingTime.js";

const createBlog = async (data, file, authorId) => {
  const slug = await slugUtils.generateUniqueSlug(data.title, Blog);

  let coverImage = {};
  if (file) {
    const uploadedFile = await uploadFiles([file], "blogs");
    coverImage = {
      url: uploadedFile[0].secure_url,
      publicId: uploadedFile[0].public_id,
    };
  }

  const readingTime = calculateReadingTime(data.content);

  const blog = new Blog({
    title: data.title,
    slug: slug,
    content: data.content,
    category: data.category,
    coverImage: coverImage,
    status: data.status || "draft",
    readingTime: readingTime,
    tags: data.tags || [],
    author: authorId,
  });

  await blog.save();

  return {
    message: "Blog created successfully..",
    data: blog,
  };
};

// Get all blogs with search, filtering, pagination and sorting
const getAllBlogs = async (query, isAdmin = false) => {
  const page = parseInt(query.page, 10) || 1;
  const limit = parseInt(query.limit, 10) || 10;
  const skip = (page - 1) * limit;

  const search = query.search || "";
  const category = query.category || "";
  const status = query.status || "";
  const tags = query.tags || "";
  const sortBy = query.sortBy || "createdAt";
  const sortOrder = query.sortOrder === "asc" ? 1 : -1;

  const filter = {};

  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: "i" } },
      { content: { $regex: search, $options: "i" } },
    ];
  }

  if (category) {
    filter.category = category;
  }

  if (tags) {
    filter.tags = tags;
  }

  // Public users can only see published blogs.
  // Admins see all blogs unless a specific status filter is provided.
  if (!isAdmin) {
    filter.status = "published";
  } else if (status) {
    filter.status = status;
  }

  const blogs = await Blog.find(filter)
    .populate("category", "name slug")
    .sort({ [sortBy]: sortOrder })
    .skip(skip)
    .limit(limit)
    .select("-__v");

  const totalBlogs = await Blog.countDocuments(filter);

  const totalPages = Math.ceil(totalBlogs / limit);

  return {
    message: "Blogs fetched successfully",
    data: blogs,
    pagination: {
      totalBlogs,
      totalPages,
      currentPage: page,
      limit,
    },
  };
};

// Get a single blog by slug
const getBlog = async (slug, isAdmin = false) => {
  const filter = { slug };

  if (!isAdmin) {
    filter.status = "published";
  }

  const blog = await Blog.findOne(filter)
    .populate("category", "name slug")
    .select("-__v")
    .lean();

  if (!blog) {
    throw new ApiError(404, "Blog not found..");
  }

  return {
    message: "Blog fetched successfully..",
    data: blog,
  };
};

// Update blog text fields only (title, content, category, status, tags)
const updateBlog = async (id, slug, data) => {
  const blog = await Blog.findOne({
    _id: id,
    slug: slug,
  });

  if (!blog) {
    throw new ApiError(404, "Blog not found");
  }

  const allowedFields = ["title", "content", "category", "status", "tags"];

  for (const [key, value] of Object.entries(data)) {
    if (allowedFields.includes(key)) {
      blog[key] = value;
    }
  }

  // Recalculate reading time if content changed
  if (data.content) {
    blog.readingTime = calculateReadingTime(data.content);
  }

  await blog.save();

  return {
    message: "Blog updated successfully",
    data: blog,
  };
};

// Update blog cover image only (does NOT delete old image from Cloudinary)
const updateBlogCoverImage = async (id, slug, file) => {
  const blog = await Blog.findOne({
    _id: id,
    slug: slug,
  });

  if (!blog) {
    throw new ApiError(404, "Blog not found");
  }

  const uploadedFile = await uploadFiles([file], "blogs");

  blog.coverImage = {
    url: uploadedFile[0].secure_url,
    publicId: uploadedFile[0].public_id,
  };

  await blog.save();

  return {
    message: "Blog cover image updated successfully",
    data: blog,
  };
};

// Delete blog by id and slug (deletes cover image from Cloudinary)
const deleteBlog = async (id, slug) => {
  const blog = await Blog.findOne({
    _id: id,
    slug: slug,
  });

  if (!blog) {
    throw new ApiError(404, "Blog not found");
  }

  // Delete the cover image from Cloudinary
  if (blog.coverImage?.publicId) {
    await deleteFile(blog.coverImage.publicId);
  }

  await blog.deleteOne();

  return {
    message: "Blog deleted successfully",
  };
};

export default {
  createBlog,
  getAllBlogs,
  getBlog,
  updateBlog,
  updateBlogCoverImage,
  deleteBlog,
};
