import express from "express";
import profileControllers from "../controllers/profile.controllers.js";
import validate from "../middlewares/validator.middleware.js";
import {
  createProfileSchema,
  updateProfileSchema,
} from "../libs/schemas/profile.schema.js";
import auth from "../middlewares/auth.middleware.js";
import normalizeProfileData from "../middlewares/normalizeProfileData.middleware.js";

const router = express.Router();

// create profile (multipart/form-data with two files: image and resume)
router.post(
  "/",
  auth,
  normalizeProfileData,
  validate(createProfileSchema),
  profileControllers.createProfile,
);

router.put(
  "/:id",
  auth,
  normalizeProfileData,
  validate(updateProfileSchema),
  profileControllers.updateProfile,
);

// update profile image only (PUT with image file)
router.put("/:id/image", auth, profileControllers.updateProfileImage);

// get the single profile
router.get("/", profileControllers.getProfile);

// delete the single profile
router.delete("/", auth, profileControllers.deleteProfile);

export default router;
