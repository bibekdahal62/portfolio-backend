import express from "express";
import categoryControllers from "../controllers/category.controllers.js";
import validate from "../middlewares/validator.middleware.js";
import {
  createCategorySchema,
  getAllCategoriesSchema,
  getCategorySchema,
  updateCategorySchema,
  deleteCategorySchema,
} from "../libs/schemas/category.schema.js";
import auth from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post(
  "/",
  auth,
  validate(createCategorySchema),
  categoryControllers.createCategory,
);

router.get(
  "/",
  validate(getAllCategoriesSchema),
  categoryControllers.getAllCategories,
);

router.get(
  "/:slug",
  validate(getCategorySchema),
  categoryControllers.getCategory,
);

router.put(
  "/:id/:slug",
  auth,
  validate(updateCategorySchema),
  categoryControllers.updateCategory,
);

router.delete(
  "/:id/:slug",
  auth,
  validate(deleteCategorySchema),
  categoryControllers.deleteCategory,
);

export default router;
