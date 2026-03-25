const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const quizService = require('../services/quiz.service');

const generateQuiz = asyncHandler(async (req, res) => {
  const { topic, difficulty, studentLevel } = req.body;
  const quiz = await quizService.generateQuiz(req.user._id, { topic, difficulty, studentLevel });
  
  return res.status(200).json(new ApiResponse(200, quiz, 'Quiz generated successfully'));
});

const submitQuiz = asyncHandler(async (req, res) => {
  const result = await quizService.submitQuiz(req.user._id, req.body);
  return res.status(200).json(new ApiResponse(200, result, 'Quiz submitted successfully'));
});

module.exports = { generateQuiz, submitQuiz };
