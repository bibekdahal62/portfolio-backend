import authServices from "../services/auth.services.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import jwt from "../utils/jwt.js";

const login = asyncHandler(async (req, res) => {
  const admin = await authServices.login(req.body);
  const token = jwt.getToken(admin);
  res.cookie("token", token, {
    maxAge: 86400 * 1000,
    httpOnly: true,
  });
  return res
    .status(200)
    .json(new ApiResponse(200, "Login successful..", admin));
});

const register = asyncHandler(async (req, res) => {
  const admin = await authServices.register(req.body);
  return res
    .status(200)
    .json(new ApiResponse(200, "Registration successfull.."), admin);
});

const logout = asyncHandler(async (req, res) => {
  await authServices.logout(req.cookies.token, req.user);
  res.clearCookie("token");
  return res.status(200).json(new ApiResponse(200, "Logout Successful.."));
});

export default {
  login,
  register,
  logout,
};
