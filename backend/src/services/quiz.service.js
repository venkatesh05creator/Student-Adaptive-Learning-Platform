const Quiz = require('../models/Quiz.model');
const alphaNimbleClient = require('../ai/alphaNimbleClient');
const llmClient = require('../ai/llmClient');
const promptBuilder = require('../ai/promptBuilder');
const progressService = require('./progress.service');
const gapDetectionService = require('./gapDetection.service');
const adaptiveDifficultyService = require('./adaptiveDifficulty.service');

const generateQuiz = async (userId, { topic, difficulty, studentLevel }) => {
  const prompt = promptBuilder.buildQuizPrompt({ topic, difficulty, studentLevel });
  const systemPrompt = "You are a quiz generator. Return a JSON object with 5 questions (MCQ or SUBJECTIVE).";
  
  let parsedResponse = await llmClient.generateJSON(prompt, systemPrompt);
  
  if (!parsedResponse || !parsedResponse.questions) {
    parsedResponse = alphaNimbleClient._mockResponse(prompt);
  }
  
  // Save to DB
  const quiz = await Quiz.create({
    userId,
    topic,
    difficulty,
    questions: parsedResponse.questions
  });

  // Strip answers before returning
  const clientQuestions = quiz.questions.map(q => ({
    _id: q._id,
    type: q.type || 'MCQ',
    questionText: q.questionText,
    options: q.options
  }));

  return { quizId: quiz._id, questions: clientQuestions };
};

const submitQuiz = async (userId, { quizId, answers, timeTaken }) => {
  const quiz = await Quiz.findById(quizId);
  if (!quiz) throw new Error('Quiz not found');

  let score = 0;
  
  quiz.questions.forEach(q => {
    const userAnswerObj = answers.find(a => a.questionId === q._id.toString());
    if (userAnswerObj) {
      const val = userAnswerObj.value !== undefined ? userAnswerObj.value : userAnswerObj.selectedIndex;
      q.userAnswer = val;
      
      if (q.type === 'SUBJECTIVE') {
        // Basic subjective grading mock
        q.isCorrect = typeof val === 'string' && val.trim().length > 10;
        if (q.isCorrect) score++;
      } else {
        q.isCorrect = val === q.correctIndex;
        if (q.isCorrect) score++;
      }
    }
  });

  quiz.score = (score / quiz.questions.length) * 100;
  quiz.timeTaken = timeTaken || 0;
  await quiz.save();

  // Update progress with detailed stats
  const stats = {
    score: quiz.score,
    accuracy: (score / quiz.questions.length) * 100,
    timeTaken: quiz.timeTaken,
    mistakes: quiz.questions.length - score,
    totalQuestions: quiz.questions.length
  };
  
  await progressService.updateProgress(userId, quiz.topic, quiz.difficulty, stats);
  
  // Update weak topics priority
  await gapDetectionService.detectWeakTopics(userId);
  
  // Next adaptive difficulty
  const nextDifficulty = adaptiveDifficultyService.suggestNextDifficulty(quiz.difficulty, score);

  return {
    score,
    total: 5,
    breakdown: quiz.questions,
    nextSuggestedDifficulty: nextDifficulty
  };
};

module.exports = { generateQuiz, submitQuiz };
