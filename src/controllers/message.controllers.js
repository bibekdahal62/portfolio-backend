import messageServices from "../services/message.services.js";
import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";

const createMessage = asyncHandler(async (req, res) => {
  const messageData = await messageServices.createMessage(req.body);

  return res
    .status(201)
    .json(new ApiResponse(201, messageData.message, messageData.data));
});

const getAllMessages = asyncHandler(async (req, res) => {
  const messageData = await messageServices.getAllMessages(req.query);

  return res
    .status(200)
    .json(new ApiResponse(200, messageData.message, messageData.data));
});

const getMessage = asyncHandler(async (req, res) => {
  const messageData = await messageServices.getMessage(req.params.id);

  return res
    .status(200)
    .json(new ApiResponse(200, messageData.message, messageData.data));
});

const markAsRead = asyncHandler(async (req, res) => {
  const messageData = await messageServices.markAsRead(req.params.id);

  return res
    .status(200)
    .json(new ApiResponse(200, messageData.message, messageData.data));
});

const deleteMessage = asyncHandler(async (req, res) => {
  const messageData = await messageServices.deleteMessage(req.params.id);

  return res
    .status(200)
    .json(new ApiResponse(200, messageData.message, null));
});

export default {
  createMessage,
  getAllMessages,
  getMessage,
  markAsRead,
  deleteMessage,
};
