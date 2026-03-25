const ApiError = require('../utils/ApiError');

const responseParser = {
  parseQuizResponse: (rawText) => {
    try {
      const sanitized = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(sanitized);
      if (!parsed.questions || parsed.questions.length !== 5) {
        throw new Error('Invalid quiz format from AI (must have exactly 5 questions)');
      }
      return parsed;
    } catch (error) {
      throw new ApiError(500, 'Failed to parse AI Quiz response', [error.message]);
    }
  },

  parseExplainResponse: (rawText) => {
    try {
      const sanitized = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(sanitized);
      if (!parsed.explanation) {
        throw new Error('Missing explanation in AI response');
      }
      return parsed;
    } catch (error) {
      throw new ApiError(500, 'Failed to parse AI Explain response', [error.message]);
    }
  },

  parseStudyPlanResponse: (rawText) => {
    try {
      const sanitized = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(sanitized);
      if (!parsed.days) {
        throw new Error('Missing days array in AI Study Plan response');
      }
      return parsed;
    } catch (error) {
      throw new ApiError(500, 'Failed to parse AI Study Plan response', [error.message]);
    }
  },

  parseRoadmapResponse: (rawText) => {
    try {
      const sanitized = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(sanitized);
      if (!parsed.weeks || !Array.isArray(parsed.weeks)) {
        throw new Error('Missing weeks array in AI Roadmap response');
      }
      return parsed;
    } catch (error) {
      throw new ApiError(500, 'Failed to parse AI Roadmap response', [error.message]);
    }
  }
};

module.exports = responseParser;
