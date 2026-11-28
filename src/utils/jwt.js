import config from "../config/config.js";
import jwt from "jsonwebtoken";
import ApiError from "./ApiError.js";

const getToken = (data) => {
  const token = jwt.sign(data, config.jwtSecret, {
    expiresIn: "1d",
  });

  return token;
};

const verifyToken = (token) => {
  try {
    const decoded = jwt.verify(token, config.jwtSecret);
    return decoded;
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      throw new ApiError(401, "Your session has expired. Please log in again.");
    }

    if (error.name === "JsonWebTokenError") {
      throw new ApiError(401, "Invalid authentication token.");
    }

    throw new ApiError(400, "An error occured..", error);
  }
};

export default { getToken, verifyToken };
