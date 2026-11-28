import authServices from "../services/auth.services.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import jwt from "../utils/jwt.js";

// login controller
const login = asyncHandler(async (req, res) => {
  const user = await authServices.login(req.body);
  const token = jwt.getToken(user.data);
  res.cookie("token", token, {
    maxAge: 86400 * 1000,
    httpOnly: true,
  });
  return res.status(200).json(new ApiResponse(200, user.message, user.data));
});

// register controller
const register = asyncHandler(async (req, res) => {
  const user = await authServices.register(req.body);
  return res.status(200).json(new ApiResponse(200, user.message, user.data));
});

// logout controller
const logout = asyncHandler(async (req, res) => {
  const user = await authServices.logout(req.cookies.token, req.user);
  res.clearCookie("token");
  return res.status(200).json(new ApiResponse(200, user.messsage));
});

// change password controller
const changePassword = asyncHandler(async (req, res) => {
  const data = await authServices.changePassword(req.user.id, req.body);
  res.clearCookie("token");
  return res.status(200).json(new ApiResponse(200, data.message));
});

//export all the controllers
export default {
  login,
  register,
  logout,
  changePassword,
};
