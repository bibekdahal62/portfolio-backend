import express from "express";
import authControllers from "../controllers/auth.controllers.js";

import validate from "../middlewares/validator.middleware.js";

import { loginSchema, registerSchema } from "../libs/schemas/auth.schema.js";
import auth from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/login", validate(loginSchema), authControllers.login);

router.post("/register", validate(registerSchema), authControllers.register);

router.post("/logout", auth, authControllers.logout);

export default router;
