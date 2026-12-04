import express from "express";
import projectControllers from "../controllers/project.controllers.js";
import validate from "../middlewares/validator.middleware.js";
import {
  createProjectSchema,
  getAllProjectsSchema,
  getProjectSchema,
  updateProjectSchema,
  deleteProjectSchema,
} from "../libs/schemas/project.schema.js";
import auth from "../middlewares/auth.middleware.js";
import { resolveAdminStatus } from "../middlewares/auth.middleware.js";
import normalizeProjectData from "../middlewares/normalizeProjectData.middleware.js";

const router = express.Router();

router.post(
  "/",
  auth,
  normalizeProjectData,
  validate(createProjectSchema),
  projectControllers.createProject,
);

router.get(
  "/",
  validate(getAllProjectsSchema),
  resolveAdminStatus,
  projectControllers.getAllProjects,
);

router.get("/:slug", validate(getProjectSchema), projectControllers.getProject);

router.post(
  "/:id/:slug",
  auth,
  normalizeProjectData,
  validate(updateProjectSchema),
  projectControllers.updateProject,
);

router.delete(
  "/:id/:slug",
  auth,
  validate(deleteProjectSchema),
  projectControllers.deleteProject,
);

export default router;
