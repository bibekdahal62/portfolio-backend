import express from "express";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import helmet from "helmet";

import config from "./config/config.js";
import connectDB from "./config/database.js";

import logger from "./middlewares/logger.middleware.js";
import errorMiddleware from "./middlewares/error.middleware.js";
import notFoundMiddleware from "./middlewares/notFound.middleware.js";

import ApiResponse from "./utils/ApiResponse.js";
import asyncHandler from "./utils/asyncHandler.js";

import authRoutes from "./routes/auth.routes.js";

const app = express();

connectDB();

app.use(helmet());
app.use(express.json());
app.use(cookieParser());
app.use(logger);

app.get(
  "/",
  asyncHandler((req, res) => {
    res.status(200).json(
      new ApiResponse(200, "Welcome to Personal Portfolio API", {
        name: "Personal Portfolio",
        version: "1.0.0",
        status: "Running",
      }),
    );
  }),
);

app.get(
  "/api/v1/health",
  asyncHandler((req, res) => {
    const dbStatus =
      mongoose.connection.readyState === 1 ? "CONNECTED" : "DISCONNECTED";

    const isHealthy = dbStatus === "CONNECTED";

    res.status(isHealthy ? 200 : 503).json(
      new ApiResponse(
        isHealthy ? 200 : 503,
        isHealthy ? "Server is healthy" : "Database connection unavailable",
        {
          server: "UP",
          database: dbStatus,
          uptime: process.uptime(),
          timestamp: new Date().toISOString(),
        },
      ),
    );
  }),
);

app.use("/api/auth", authRoutes);

app.use(notFoundMiddleware);

app.use(errorMiddleware);

app.listen(8000, () => {
  console.log(`server running in port http://localhost:${config.port}`);
});
