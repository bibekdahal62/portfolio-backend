import Admin from "../models/Admin.js";
import RevokedToken from "../models/RevokedToken.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";
import hashToken from "../utils/hashToken.js";
import jwt from "../utils/jwt.js";

const auth = asyncHandler(async (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    throw new ApiError(401, "Authentication is required..");
  }

  const tokenHash = hashToken(token);

  const revokedToken = await RevokedToken.findOne({ tokenHash });

  if (revokedToken) {
    throw new ApiError(
      401,
      "Authentication token is revoked. Can not access resource..",
    );
  }

  const data = jwt.verifyToken(token);

  const admin = await Admin.findById(data.id);

  if (!admin) {
    throw new ApiError(401, "Admin not found");
  }

  if (data.tokenVersion !== admin.tokenVersion) {
    throw new ApiError(
      401,
      "Authentication token is revoked. Can not access resource..",
    );
  }

  req.user = data; // appends the user data into request object
  next();
});

export const resolveAdminStatus = asyncHandler(async (req, res, next) => {
  req.isAdmin = false;

  const token = req.cookies.token;
  if (!token) return next();

  const tokenHash = hashToken(token);
  const revokedToken = await RevokedToken.findOne({ tokenHash });
  if (revokedToken) return next();

  try {
    const data = jwt.verifyToken(token);
    const admin = await Admin.findById(data.id);
    if (admin && data.tokenVersion === admin.tokenVersion) {
      req.isAdmin = true;
      req.user = data;
    } else {
      throw new ApiError(401, "unauthorized..");
    }
  } catch (error) {
    // Invalid or expired token — leave req.isAdmin as false
    throw new ApiError(400, "An error occured..", error);
  }

  next();
});

export default auth;
