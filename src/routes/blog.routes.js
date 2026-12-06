import express from "express";
import blogControllers from "../controllers/blog.controllers.js";
import validate from "../middlewares/validator.middleware.js";
import {
  createBlogSchema,
  getAllBlogsSchema,
  getBlogSchema,
  updateBlogSchema,
  updateBlogCoverImageSchema,
  deleteBlogSchema,
} from "../libs/schemas/blog.schema.js";
import auth from "../middlewares/auth.middleware.js";
import { resolveAdminStatus } from "../middlewares/auth.middleware.js";
import normalizeBlogData from "../middlewares/normalizeBlogData.middleware.js";

const router = express.Router();

router.post(
  "/",
  auth,
  normalizeBlogData,
  validate(createBlogSchema),
  blogControllers.createBlog,
);

router.get(
  "/",
  validate(getAllBlogsSchema),
  resolveAdminStatus,
  blogControllers.getAllBlogs,
);

router.get("/:slug", validate(getBlogSchema), resolveAdminStatus, blogControllers.getBlog);

router.put(
  "/:id/:slug",
  auth,
  normalizeBlogData,
  validate(updateBlogSchema),
  blogControllers.updateBlog,
);

router.put(
  "/:id/:slug/image",
  auth,
  validate(updateBlogCoverImageSchema),
  blogControllers.updateBlogCoverImage,
);

router.delete(
  "/:id/:slug",
  auth,
  validate(deleteBlogSchema),
  blogControllers.deleteBlog,
);

export default router;
