import RevokedToken from "../models/RevokedToken.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";
import jwt from "../utils/jwt.js";

const auth = asyncHandler(async (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    throw new ApiError(401, "Authentication is required..");
  }

  const revokedToken = await RevokedToken.findOne({ token });

  if (revokedToken) {
    throw new ApiError(
      401,
      "Authentication token is revoked. Can not access resource..",
    );
  }

  const data = jwt.verifyToken(token);

  req.user = data; // appends the user data into request object
  next();
});

export default auth;
