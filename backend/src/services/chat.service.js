const ChatLog = require('../models/ChatLog.model');
const User = require('../models/User.model');
const Progress = require('../models/Progress.model');
const alphaNimbleClient = require('../ai/alphaNimbleClient');
const llmClient = require('../ai/llmClient');
const promptBuilder = require('../ai/promptBuilder');

const handleChat = async (userId, message) => {
  let log = await ChatLog.findOne({ userId });
  if (!log) {
    log = new ChatLog({ userId, messages: [] });
  }

  // Fetch contextual data
  const user = await User.findById(userId);
  const progress = await Progress.findOne({ userId });

  const studentProfile = {
    goal: user.goal,
    explanationStyle: user.explanationStyle,
    weakTopics: progress ? progress.weakTopics : []
  };

  const history = log.messages.slice(-20); // Last 20 messages for context

  log.messages.push({ role: 'user', content: message });

  const prompt = promptBuilder.buildChatPrompt({ studentProfile, history, message });
  const systemPrompt = "You are MemX AI Core, a helpful and expert tutor. Your goal is to guide the student effectively.";
  
  let reply = await llmClient.generateText(prompt, { systemPrompt });
  
  if (!reply) {
    // Fallback if LLM fails
    reply = await alphaNimbleClient.chatCompletion({ message });
  }

  log.messages.push({ role: 'assistant', content: reply });
  await log.save();

  return { reply, updatedHistory: log.messages };
};

const getHistory = async (userId) => {
  const log = await ChatLog.findOne({ userId });
  return log ? log.messages.slice(-50) : [];
};

const clearChat = async (userId) => {
  await ChatLog.findOneAndDelete({ userId });
  return true;
};

module.exports = { handleChat, getHistory, clearChat };
