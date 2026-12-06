import { z } from "zod";

const blogFields = {
  title: z
    .string()
    .trim()
    .min(1, "Blog title is required")
    .max(150, "Blog title cannot exceed 150 characters"),

  content: z
    .string()
    .min(1, "Blog content is required"),

  category: z
    .string()
    .regex(/^[0-9a-fA-F]{24}$/, "Invalid category ID"),

  status: z.enum(["draft", "published"]).optional(),

  tags: z
    .array(z.string().trim().min(1, "Tag cannot be empty"))
    .optional(),
};

export const createBlogSchema = z.object({
  body: z.object(blogFields),
});

export const getAllBlogsSchema = z.object({
  query: z.object({
    page: z.coerce.number().int().min(1).default(1),

    limit: z.coerce.number().int().min(1).max(100).default(10),

    search: z.string().trim().optional(),

    category: z
      .string()
      .regex(/^[0-9a-fA-F]{24}$/, "Invalid category ID")
      .optional(),

    status: z.enum(["draft", "published"]).optional(),

    tags: z.string().trim().optional(),

    sortBy: z.enum(["createdAt", "updatedAt"]).default("createdAt"),

    sortOrder: z.enum(["asc", "desc"]).default("desc"),
  }),
});

export const getBlogSchema = z.object({
  params: z.object({
    slug: z.string().trim().min(1, "Blog slug is required"),
  }),
});

export const updateBlogSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid blog ID"),
    slug: z.string().trim().min(1, "Blog slug is required"),
  }),

  body: z
    .object({
      title: z.string().trim().min(1).max(150).optional(),
      content: z.string().min(1).optional(),
      category: z
        .string()
        .regex(/^[0-9a-fA-F]{24}$/, "Invalid category ID")
        .optional(),
      status: z.enum(["draft", "published"]).optional(),
      tags: z.array(z.string().trim().min(1, "Tag cannot be empty")).optional(),
    })
    .refine(
      (data) => Object.keys(data).length > 0,
      "At least one field is required for update",
    ),
});

export const updateBlogCoverImageSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid blog ID"),
    slug: z.string().trim().min(1, "Blog slug is required"),
  }),
});

export const deleteBlogSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid blog ID"),
    slug: z.string().trim().min(1, "Blog slug is required"),
  }),
});
