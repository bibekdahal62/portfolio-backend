import Message from "../models/Message.js";
import ApiError from "../utils/ApiError.js";
import sendEmail from "../utils/sendEmail.js";
import Admin from "../models/Admin.js";

// Create a new contact message (public endpoint)
const createMessage = async (data) => {
  const message = await Message.create({
    name: data.name,
    email: data.email,
    subject: data.subject,
    message: data.message,
  });

  const admin = await Admin.findOne();

  if (!admin) {
    throw new ApiError(404, "Admin not available. Can not see your message..");
  }

  await sendEmail({
    to: admin.email,
    subject: `New Contact Message: ${data.subject}`,
    html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
          <h2 style="color: #333; margin-bottom: 20px;">New Contact Form Submission</h2>
          <p style="margin: 10px 0;"><strong>Name:</strong> ${data.name}</p>
          <p style="margin: 10px 0;"><strong>Email:</strong> ${data.email}</p>
          <p style="margin: 10px 0;"><strong>Subject:</strong> ${data.subject}</p>
          <div style="margin: 20px 0; padding: 15px; background-color: #f9f9f9; border-radius: 4px; border-left: 4px solid #007bff;">
            <p style="margin: 0; white-space: pre-wrap; color: #555;">${data.message}</p>
          </div>
          <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 20px 0;" />
          <p style="color: #777; font-size: 12px;">You received this message from your portfolio contact form.</p>
        </div>
      `,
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
