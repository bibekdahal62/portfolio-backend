import express from "express";
import messageControllers from "../controllers/message.controllers.js";
import validate from "../middlewares/validator.middleware.js";
import auth from "../middlewares/auth.middleware.js";
import {
  createMessageSchema,
  getAllMessagesSchema,
  getMessageSchema,
  markAsReadSchema,
  deleteMessageSchema,
} from "../libs/schemas/message.schema.js";

const router = express.Router();

// Public contact form submission
router.post(
  "/",
  validate(createMessageSchema),
  messageControllers.createMessage,
);

// Admin: get all messages (paginated, optional read/unread filter)
router.get(
  "/",
  auth,
  validate(getAllMessagesSchema),
  messageControllers.getAllMessages,
);

// Admin: get a single message by id
router.get(
  "/:id",
  auth,
  validate(getMessageSchema),
  messageControllers.getMessage,
);

// Admin: mark a message as read
router.put(
  "/:id/read",
  auth,
  validate(markAsReadSchema),
  messageControllers.markAsRead,
);

// Admin: delete a message by id
router.delete(
  "/:id",
  auth,
  validate(deleteMessageSchema),
  messageControllers.deleteMessage,
);

export default router;
