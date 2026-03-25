const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  type: { type: String, enum: ['MCQ', 'SUBJECTIVE'], default: 'MCQ' },
  questionText: String,
  options: [String],   // 4 options if MCQ
  correctIndex: Number, // if MCQ
  idealAnswer: String,  // if SUBJECTIVE
  userAnswer: mongoose.Schema.Types.Mixed, // Number for MCQ, String for SUBJECTIVE
  isCorrect: Boolean,
  explanation: String
});

const quizSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  topic: { type: String, required: true },
  difficulty: { type: String, enum: ['beginner', 'intermediate', 'expert'], required: true },
  questions: [questionSchema],
  score: { type: Number },   // e.g. 3 out of 5
  timeTaken: { type: Number },   // seconds
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Quiz', quizSchema);
