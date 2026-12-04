import { z } from "zod";

const projectFields = {
  title: z
    .string()
    .trim()
    .min(1, "Project title is required")
    .max(100, "Project title cannot exceed 100 characters"),

  description: z
    .string()
    .trim()
    .min(1, "Project description is required")
    .max(1000, "Description cannot exceed 1000 characters"),

  technologies: z
    .array(z.string().trim().min(1, "Technology name cannot be empty"))
    .min(1, "At least one technology is required"),

  githubUrl: z
    .url("Enter a valid GitHub URL")
    .refine(
      (url) => new URL(url).hostname === "github.com",
      "GitHub URL must belong to github.com",
    )
    .optional()
    .or(z.literal("")),

  liveUrl: z.url("Enter a valid live project URL").optional().or(z.literal("")),

  isFeatured: z.boolean().optional(),

  status: z.enum(["draft", "published"]).optional(),
};

export const createProjectSchema = z.object({
  body: z.object(projectFields),
});

export const updateProjectSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid project ID"),
    slug: z.string().trim().min(1, "Project slug is required"),
  }),

  body: z
    .object(projectFields)
    .partial()
    .refine(
      (data) => Object.keys(data).length > 0,
      "At least one field is required for update",
    ),
});

export const getAllProjectsSchema = z.object({
  query: z.object({
    page: z.coerce.number().int().min(1).default(1),

    limit: z.coerce.number().int().min(1).max(100).default(10),

    search: z.string().trim().optional(),

    status: z.enum(["draft", "published"]).optional(),

    sortBy: z.enum(["createdAt", "updatedAt"]).default("createdAt"),

    sortOrder: z.enum(["asc", "desc"]).default("desc"),
  }),
});

export const deleteProjectSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid project ID"),
    slug: z.string().trim().min(1, "Project slug is required"),
  }),
});

export const getProjectSchema = z.object({
  params: z.object({
    slug: z.string().trim().min(1, "Project slug is required"),
  }),
});
