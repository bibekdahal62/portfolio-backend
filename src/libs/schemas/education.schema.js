import { z } from "zod";

const educationFields = {
  degree: z
    .string()
    .trim()
    .min(1, "Degree is required")
    .max(150, "Degree cannot exceed 150 characters"),

  institution: z
    .string()
    .trim()
    .min(1, "Institution name is required")
    .max(150, "Institution name cannot exceed 150 characters"),

  fieldOfStudy: z
    .string()
    .trim()
    .max(100, "Field of study cannot exceed 100 characters")
    .optional()
    .default(""),

  startYear: z
    .number({
      invalid_type_error: "Start year must be a number",
      required_error: "Start year is required",
    })
    .min(1900, "Invalid start year"),

  endYear: z
    .number({
      invalid_type_error: "End year must be a number",
    })
    .optional()
    .nullable()
    .default(null),

  description: z
    .string()
    .trim()
    .max(1000, "Description cannot exceed 1000 characters")
    .optional()
    .default(""),

  isCurrentlyStudying: z
    .boolean()
    .optional()
    .default(false),

  displayOrder: z
    .number({
      invalid_type_error: "Display order must be a number",
    })
    .optional()
    .default(0),
};

export const createEducationSchema = z.object({
  body: z
    .object(educationFields)
    .refine(
      (data) => {
        if (data.endYear !== null && data.endYear !== undefined && data.startYear !== undefined) {
          return data.endYear >= data.startYear;
        }
        return true;
      },
      {
        message: "End year must be greater than or equal to start year",
        path: ["endYear"],
      },
    ),
});

export const updateEducationSchema = z.object({
  body: z
    .object(educationFields)
    .partial()
    .refine(
      (data) => Object.keys(data).length > 0,
      "At least one field is required for update",
    )
    .refine(
      (data) => {
        if (
          data.endYear !== null &&
          data.endYear !== undefined &&
          data.startYear !== undefined
        ) {
          return data.endYear >= data.startYear;
        }
        return true;
      },
      {
        message: "End year must be greater than or equal to start year",
        path: ["endYear"],
      },
    ),
});

export const getEducationSchema = z.object({
  params: z.object({
    id: z.string().min(1, "Education ID is required"),
  }),
});

export const deleteEducationSchema = z.object({
  params: z.object({
    id: z.string().min(1, "Education ID is required"),
  }),
});
