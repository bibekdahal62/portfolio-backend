import * as z from "zod";

const loginSchema = z.object({
  email: z.email("Enter a valid email address").trim(),
  password: z.string().trim(),
});

const registerSchema = z.object({
  name: z.string().trim(),
  email: z.email("Enter a valid email address").trim(),
  password: z.string().trim().min(8),
});

const changePasswordSchema = z.object({
  email: z.email().trim(),
  currentPassword: z.string().trim().min(8),
  newPassword: z.string().trim().min(8),
});

const forgotPasswordSchema = z.object({
  email: z.email("Enter a valid email address").trim(),
});

const resetPasswordSchema = z.object({
  token: z.string().trim(),
  password: z.string().trim().min(8),
});

export {
  loginSchema,
  registerSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  changePasswordSchema,
};
