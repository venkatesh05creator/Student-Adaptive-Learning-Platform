const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  topicStats: [
    {
      topic: String,
      beginner: {
        totalAttempts: { type: Number, default: 0 },
        totalCorrect: { type: Number, default: 0 },
        avgScore: { type: Number, default: 0 },
        accuracy: { type: Number, default: 0 },
        avgTimeTaken: { type: Number, default: 0 },
        totalMistakes: { type: Number, default: 0 }
      },
      intermediate: {
        totalAttempts: { type: Number, default: 0 },
        totalCorrect: { type: Number, default: 0 },
        avgScore: { type: Number, default: 0 },
        accuracy: { type: Number, default: 0 },
        avgTimeTaken: { type: Number, default: 0 },
        totalMistakes: { type: Number, default: 0 }
      },
      expert: {
        totalAttempts: { type: Number, default: 0 },
        totalCorrect: { type: Number, default: 0 },
        avgScore: { type: Number, default: 0 },
        accuracy: { type: Number, default: 0 },
        avgTimeTaken: { type: Number, default: 0 },
        totalMistakes: { type: Number, default: 0 }
      },
      lastAttempted: Date
    }
  ],
  performanceHistory: [
    {
      date: { type: Date, default: Date.now },
      score: Number,
      accuracy: Number,
      topic: String,
      difficulty: String
    }
  ],
  overallScore: { type: Number, default: 0 },
  weakTopics: [{ 
    topic: String, 
    difficulty: { type: String, enum: ['beginner', 'intermediate', 'expert'] }
  }],
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Progress', progressSchema);
