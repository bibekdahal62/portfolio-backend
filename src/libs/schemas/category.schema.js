import { z } from "zod";

const categoryFields = {
  name: z
    .string()
    .trim()
    .min(1, "Category name is required")
    .max(50, "Category name cannot exceed 50 characters"),

  description: z
    .string()
    .trim()
    .max(300, "Category description cannot exceed 300 characters")
    .optional(),
};

export const createCategorySchema = z.object({
  body: z.object(categoryFields),
});

export const getAllCategoriesSchema = z.object({
  query: z.object({
    page: z.coerce.number().int().min(1).default(1),

    limit: z.coerce.number().int().min(1).max(100).default(10),

    search: z.string().trim().optional(),
  }),
});

export const updateCategorySchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid category ID"),
    slug: z.string().trim().min(1, "Category slug is required"),
  }),

  body: z
    .object(categoryFields)
    .partial()
    .refine(
      (data) => Object.keys(data).length > 0,
      "At least one field is required for update",
    ),
});

export const deleteCategorySchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid category ID"),
    slug: z.string().trim().min(1, "Category slug is required"),
  }),
});

export const getCategorySchema = z.object({
  params: z.object({
    slug: z.string().trim().min(1, "Category slug is required"),
  }),
});
