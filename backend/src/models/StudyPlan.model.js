const mongoose = require('mongoose');

const studyPlanSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  subject: { type: String, required: true },
  days: [
    {
      dayNumber: Number,
      topics: [
        {
          name: { type: String, required: true },
          difficulty: { type: String, enum: ['beginner', 'intermediate', 'expert'], default: 'beginner' },
          isCompleted: { type: Boolean, default: false }
        }
      ],
      durationMin: Number,
      description: String
    }
  ],
  generatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('StudyPlan', studyPlanSchema);

module.exports = mongoose.model('StudyPlan', studyPlanSchema);
