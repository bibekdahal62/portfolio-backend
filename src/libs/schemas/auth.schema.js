import { z } from "zod";

const loginSchema = z.object({
  body: z.object({
    email: z.email("Enter a valid email address").trim().toLowerCase(),
    password: z.string().min(1, "Password is required"),
  }),
});
const registerSchema = z.object({
  body: z.object({
    name: z.string().trim().min(1, "Name is required"),
    email: z.email("Enter a valid email address").trim().toLowerCase(),
    password: z
      .string()
      .min(8, "Password must contain at least 8 characters")
      .max(128, "Password cannot exceed 128 characters"),
  }),
});

const changePasswordSchema = z.object({
  body: z.object({
    currentPassword: z.string().min(1, "Current password is required"),
    newPassword: z
      .string()
      .min(8, "New password must contain at least 8 characters")
      .max(128, "Password cannot exceed 128 characters"),
  }),
});

const forgotPasswordSchema = z.object({
  body: z.object({
    email: z.email("Enter a valid email address").trim().toLowerCase(),
  }),
});

const resetPasswordSchema = z.object({
  body: z.object({
    token: z.string().trim().min(1, "Reset token is required"),
    password: z
      .string()
      .min(8, "Password must contain at least 8 characters")
      .max(128, "Password cannot exceed 128 characters"),
  }),
});

export {
  loginSchema,
  registerSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  changePasswordSchema,
};
