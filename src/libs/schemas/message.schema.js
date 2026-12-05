import { z } from "zod";

export const createMessageSchema = z.object({
  body: z.object({
    name: z
      .string()
      .trim()
      .min(1, "Name is required")
      .max(100, "Name cannot exceed 100 characters"),

    email: z
      .string()
      .trim()
      .email("Please provide a valid email address")
      .toLowerCase(),

    subject: z
      .string()
      .trim()
      .min(1, "Subject is required")
      .max(200, "Subject cannot exceed 200 characters"),

    message: z
      .string()
      .trim()
      .min(1, "Message is required")
      .max(2000, "Message cannot exceed 2000 characters"),
  }),
});

export const getAllMessagesSchema = z.object({
  query: z
    .object({
      page: z
        .string()
        .optional()
        .refine((val) => !val || /^\d+$/.test(val), "Page must be a number"),
      limit: z
        .string()
        .optional()
        .refine((val) => !val || /^\d+$/.test(val), "Limit must be a number"),
      isRead: z
        .string()
        .optional()
        .refine(
          (val) => !val || val === "true" || val === "false",
          "isRead must be true or false"
        ),
    })
    .optional(),
});

export const getMessageSchema = z.object({
  params: z.object({
    id: z.string().min(1, "Message ID is required"),
  }),
});

export const markAsReadSchema = z.object({
  params: z.object({
    id: z.string().min(1, "Message ID is required"),
  }),
});

export const deleteMessageSchema = z.object({
  params: z.object({
    id: z.string().min(1, "Message ID is required"),
  }),
});
