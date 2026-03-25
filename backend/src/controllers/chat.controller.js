const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const chatService = require('../services/chat.service');

const sendMessage = asyncHandler(async (req, res) => {
  const { message } = req.body;
  const result = await chatService.handleChat(req.user._id, message);
  return res.status(200).json(new ApiResponse(200, result, 'Message replied'));
});

const getHistory = asyncHandler(async (req, res) => {
  const history = await chatService.getHistory(req.user._id);
  return res.status(200).json(new ApiResponse(200, { messages: history }, 'Chat history fetched'));
});

const clearHistory = asyncHandler(async (req, res) => {
  await chatService.clearChat(req.user._id);
  return res.status(200).json(new ApiResponse(200, null, 'Chat history cleared'));
});

module.exports = { sendMessage, getHistory, clearHistory };
