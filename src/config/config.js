import dotenv from "dotenv";

dotenv.config();

const config = {
  port: process.env.PORT || 8000,
  mongodbUrl: process.env.MONGODB_URI || "",
  jwtSecret: process.env.JWT_SECRET || "",
};

export default config;
