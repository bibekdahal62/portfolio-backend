import express from "express";
import educationControllers from "../controllers/education.controllers.js";
import validate from "../middlewares/validator.middleware.js";
import {
  createEducationSchema,
  updateEducationSchema,
  getEducationSchema,
  deleteEducationSchema,
} from "../libs/schemas/education.schema.js";
import auth from "../middlewares/auth.middleware.js";

const router = express.Router();

// create education
router.post(
  "/",
  auth,
  validate(createEducationSchema),
  educationControllers.createEducation,
);

// get all educations (public)
router.get(
  "/",
  educationControllers.getAllEducations,
);

// get a single education by id (public)
router.get(
  "/:id",
  validate(getEducationSchema),
  educationControllers.getEducation,
);

// update education by id
router.put(
  "/:id",
  auth,
  validate(updateEducationSchema),
  educationControllers.updateEducation,
);

// delete education by id
router.delete(
  "/:id",
  auth,
  validate(deleteEducationSchema),
  educationControllers.deleteEducation,
);

export default router;
