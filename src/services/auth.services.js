import Admin from "../models/Admin.js";
import RevokedToken from "../models/RevokedToken.js";
import ApiError from "../utils/ApiError.js";
import bcrypt from "bcrypt";
import jwt from "../utils/jwt.js";
import hashToken from "../utils/hashToken.js";

// login service
const login = async (data) => {
  const admin = await Admin.findOne({ email: data.email });

  if (!admin) {
    throw new ApiError(404, "Admin not found..");
  }

  const isMatch = await bcrypt.compare(data.password, admin.password);

  if (!isMatch) {
    throw new ApiError(400, "Paddword does not match..");
  }

  return {
    message: "Login successful..",
    data: {
      id: admin._id,
      name: admin.name,
      email: admin.email,
      tokenVersion: admin.tokenVersion,
    },
  };
};

// register service
const register = async (data) => {
  const adminData = await Admin.find();

  if (adminData.length > 0) {
    throw new ApiError(
      403,
      "Admin already exists and is not allowed to create another..",
    );
  }

  const hashedPassword = await bcrypt.hash(data.password, 10);

  const admin = await Admin.create({
    name: data.name,
    email: data.email,
    password: hashedPassword,
  });

  return {
    message: "Registration successful..",
    data: {
      id: admin._id,
      name: admin.name,
      email: admin.email,
      tokenVersion: admin.tokenVersion,
    },
  };
};

//logout service
const logout = async (token, user) => {
  const data = jwt.verifyToken(token);

  if (!data || !data.exp) {
    throw new ApiError(400, "Invalid token..");
  }

  if (user.id !== data.id) {
    throw new ApiError(401, "Unauthorized..");
  }

  const tokenHash = hashToken(token);

  await RevokedToken.create({
    admin: user.id,
    tokenHash: tokenHash,
    expiresAt: new Date(data.exp * 1000),
  });

  return {
    messsage: "Logout successful..",
  };
};

// change password service
const changePassword = async (id, data) => {
  const admin = await Admin.findById(id);

  if (!admin) {
    throw new ApiError(404, "Admin not found..");
  }

  const isPasswordMatch = await bcrypt.compare(
    data.currentPassword,
    admin.password,
  );

  if (!isPasswordMatch) {
    throw new ApiError(400, "Password does not match..");
  }

  const isSamePassword = await bcrypt.compare(data.newPassword, admin.password);

  if (isSamePassword) {
    throw new ApiError(
      400,
      "New password must be different from current password..",
    );
  }

  const hashedPassword = await bcrypt.hash(data.newPassword, 10);

  admin.password = hashedPassword;
  admin.tokenVersion += 1;

  await admin.save();

  return {
    message: "Password updated successfully. Login to continue..",
  };
};

//export all the services
export default {
  login,
  register,
  logout,
  changePassword,
};
