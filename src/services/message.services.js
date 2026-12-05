import Message from "../models/Message.js";
import ApiError from "../utils/ApiError.js";

// Create a new contact message (public endpoint)
const createMessage = async (data) => {
  const message = await Message.create({
    name: data.name,
    email: data.email,
    subject: data.subject,
    message: data.message,
  });

  return {
    message: "Message sent successfully..",
    data: message,
  };
};

// Get all messages with optional pagination and read/unread filter (admin only)
const getAllMessages = async (query = {}) => {
  const page = parseInt(query.page, 10) || 1;
  const limit = parseInt(query.limit, 10) || 10;
  const skip = (page - 1) * limit;

  const filter = {};
  if (query.isRead === "true") {
    filter.isRead = true;
  } else if (query.isRead === "false") {
    filter.isRead = false;
  }

  const [messages, total] = await Promise.all([
    Message.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .select("-__v"),
    Message.countDocuments(filter),
  ]);

  return {
    message: "Messages fetched successfully..",
    data: messages,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

// Get a single message by id (admin only)
const getMessage = async (id) => {
  const message = await Message.findById(id).select("-__v");

  if (!message) {
    throw new ApiError(404, "Message not found..");
  }

  return {
    message: "Message fetched successfully..",
    data: message,
  };
};

// Mark a message as read (admin only)
const markAsRead = async (id) => {
  const message = await Message.findById(id);

  if (!message) {
    throw new ApiError(404, "Message not found..");
  }

  message.isRead = true;
  await message.save();

  return {
    message: "Message marked as read..",
    data: message,
  };
};

// Delete a message by id (admin only)
const deleteMessage = async (id) => {
  const message = await Message.findById(id);

  if (!message) {
    throw new ApiError(404, "Message not found..");
  }

  await Message.deleteOne({ _id: id });

  return {
    message: "Message deleted successfully..",
  };
};

export default {
  createMessage,
  getAllMessages,
  getMessage,
  markAsRead,
  deleteMessage,
};
