import express from "express";
import authControllers from "../controllers/auth.controllers.js";

import validate from "../middlewares/validator.middleware.js";

import {
  loginSchema,
  registerSchema,
  changePasswordSchema,
} from "../libs/schemas/auth.schema.js";

import auth from "../middlewares/auth.middleware.js";

// create the router
const router = express.Router();

// login route
router.post("/login", validate(loginSchema), authControllers.login);

// register route
router.post("/register", validate(registerSchema), authControllers.register);

// logout route
router.post("/logout", auth, authControllers.logout);

// change passsword route
router.post(
  "/change-password",
  validate(changePasswordSchema),
  auth,
  authControllers.changePassword,
);

export default router;
