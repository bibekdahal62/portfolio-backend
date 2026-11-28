import Admin from "../models/Admin.js";
import RevokedToken from "../models/RevokedToken.js";
import ApiError from "../utils/ApiError.js";
import bcrypt from "bcrypt";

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
    id: admin._id,
    name: admin.name,
    email: admin.email,
  };
};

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
    id: admin._id,
    name: admin.name,
    email: admin.email,
  };
};

const logout = async (token, user) => {
  await RevokedToken.create({
    token: token,
    expiresAt: new Date(user.exp * 1000),
  });

  return;
};

export default {
  login,
  register,
  logout,
};
