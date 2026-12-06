import Category from "../models/Category.js";
import Blog from "../models/Blog.js";
import ApiError from "../utils/ApiError.js";
import slugUtils from "../utils/slugUtils.js";

const createCategory = async (data) => {
  const slug = await slugUtils.generateUniqueSlug(data.name, Category);

  const category = new Category({
    name: data.name,
    slug: slug,
    description: data.description || "",
  });

  await category.save();

  return {
    message: "Category created successfully..",
    data: category,
  };
};

// Get a single category by slug
const getCategory = async (slug) => {
  const category = await Category.findOne({ slug })
    .select("-__v")
    .lean();

  if (!category) {
    throw new ApiError(404, "Category not found..");
  }

  return {
    message: "Category fetched successfully..",
    data: category,
  };
};

// Get all categories with optional search and pagination
const getAllCategories = async (query) => {
  const page = parseInt(query.page, 10) || 1;
  const limit = parseInt(query.limit, 10) || 10;
  const skip = (page - 1) * limit;

  const search = query.search || "";

  const filter = {};

  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
    ];
  }

  const categories = await Category.find(filter)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .select("-__v");

  const totalCategories = await Category.countDocuments(filter);

  const totalPages = Math.ceil(totalCategories / limit);

  return {
    message: "Categories fetched successfully",
    data: categories,
    pagination: {
      totalCategories,
      totalPages,
      currentPage: page,
      limit,
    },
  };
};

// Update an existing category by id and slug
const updateCategory = async (id, slug, data) => {
  const category = await Category.findOne({
    _id: id,
    slug: slug,
  });

  if (!category) {
    throw new ApiError(404, "Category not found");
  }

  // Allowed fields for updating
  const allowedFields = ["name", "description"];

  // Update only the fields provided by the client
  for (const [key, value] of Object.entries(data)) {
    if (allowedFields.includes(key)) {
      category[key] = value;
    }
  }

  await category.save();

  return {
    message: "Category updated successfully",
    data: category,
  };
};

// Delete an existing category by id and slug
const deleteCategory = async (id, slug) => {
  const category = await Category.findOne({
    _id: id,
    slug: slug,
  });

  if (!category) {
    throw new ApiError(404, "Category not found");
  }

  // Block delete if blogs reference this category
  const blogs = await Blog.findOne({ category: category._id });
  if (blogs) {
    throw new ApiError(
      400,
      "Cannot delete category because it is referenced by one or more blogs",
    );
  }

  await category.deleteOne();

  return {
    message: "Category deleted successfully",
  };
};

export default {
  createCategory,
  getCategory,
  getAllCategories,
  updateCategory,
  deleteCategory,
};
