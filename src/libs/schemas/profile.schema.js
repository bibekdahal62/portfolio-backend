import { z } from "zod";

const profileFields = {
  name: z
    .string()
    .trim()
    .min(1, "Name is required")
    .max(100, "Name cannot exceed 100 characters"),

  headline: z
    .string()
    .trim()
    .min(1, "Professional headline is required")
    .max(150, "Headline cannot exceed 150 characters"),

  bio: z
    .string()
    .trim()
    .min(1, "Bio is required")
    .max(500, "Bio cannot exceed 500 characters"),

  about: z
    .string()
    .trim()
    .min(1, "About section is required")
    .max(3000, "About section cannot exceed 3000 characters"),

  email: z.email("Enter a valid email address").trim().toLowerCase(),

  address: z.object({
    country: z.string().trim().optional(),
    province: z.string().trim(),
    district: z.string().trim(),
    city: z.string().trim(),
  }),

  socialLinks: z
    .object({
      github: z.string().trim(),
      linkedin: z.string().trim(),
      instagram: z.string().trim().optional(),
      facebook: z.string().trim().optional(),
      twitter: z.string().trim().optional(),
    })
    .optional(),

  skills: z
    .array(
      z.object({
        name: z.string().trim().min(1, "Skill name cannot be empty"),
        category: z.string().trim().min(1, "Skill category cannot be empty"),
      }),
    )
    .optional(),

  seo: z
    .object({
      title: z
        .string()
        .trim()
        .max(70, "SEO title cannot exceed 70 characters")
        .default(""),
      description: z
        .string()
        .trim()
        .max(160, "SEO description cannot exceed 160 characters")
        .default(""),
    })
    .optional(),
};

export const createProfileSchema = z.object({
  body: z.object(profileFields),
});

export const updateProfileSchema = z.object({
  body: z
    .object(profileFields)
    .partial()
    .refine(
      (data) => Object.keys(data).length > 0,
      "At least one field is required for update",
    ),
});
