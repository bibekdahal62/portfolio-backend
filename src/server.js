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

import auth from "./middlewares/auth.middleware.js";


// create the express app
const app = express();

// connects with mongo db
connectDB();

// security headers
app.use(helmet());
// lets use req.body() to reveive json data from the frontend
app.use(express.json());
// makes available all the cookies from the frontend in req.cookies
app.use(cookieParser());
// loggs all the requests in the log gile
app.use(logger);

// home route to see the status of the backend api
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

// route to check the health of api with database connection status
app.get(
  "/api/v1/health",
  auth,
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

// all the authentication routes
app.use("/api/auth", authRoutes);

// not found middleware to show for invalid routes
app.use(notFoundMiddleware);

// global error middleware to handle all the api errors
app.use(errorMiddleware);

// port in which the server is running..
app.listen(config.port, () => {
  console.log(`server running in port http://localhost:${config.port}`);
});
