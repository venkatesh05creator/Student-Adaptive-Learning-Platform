const alphaNimbleClient = require('../ai/alphaNimbleClient');
const llmClient = require('../ai/llmClient');
const promptBuilder = require('../ai/promptBuilder');
const User = require('../models/User.model');

const generateExplanation = async (userId, { topic, style }) => {
  // If style not provided, get from User prefs
  let finalStyle = style;
  if (!finalStyle) {
    const user = await User.findById(userId);
    finalStyle = user?.explanationStyle || 'beginner';
  }

  // Hybrid Logic:
  // 1. Search memory for existing explanation or context
  let memoryContext = await alphaNimbleClient.searchMemory(topic, userId);
  
  const prompt = promptBuilder.buildExplainPrompt({ 
    topic, 
    style: finalStyle,
    context: memoryContext 
  });

  const systemPrompt = `You are an expert tutor. Create a comprehensive learning module for '${topic}' at a ${finalStyle} level.
  
  Return EXACTLY this JSON format:
  {
    "explanation": "High-level summary...",
    "steps": [
      { "title": "...", "description": "..." }
    ],
    "codeExample": "...",
    "tip": "..."
  }`;

  let explanationJSON = await llmClient.generateJSON(prompt, systemPrompt);

  if (!explanationJSON) {
    // Fallback to simpler memory or mock if JSON fails
    const raw = memoryContext || alphaNimbleClient._mockResponse(prompt);
    if (typeof raw === 'object') {
      explanationJSON = raw;
    } else {
      explanationJSON = {
        explanation: raw,
        steps: [],
        codeExample: "",
        tip: "Our AI is experiencing high load. Here is a baseline explanation."
      };
    }
  } else {
    // Store in memory
    await alphaNimbleClient.addMemory(explanationJSON.explanation, { 
      topic, 
      difficulty: finalStyle, 
      user_id: userId,
      type: "explanation"
    });
  }
  
  return explanationJSON;
};

module.exports = { generateExplanation };
