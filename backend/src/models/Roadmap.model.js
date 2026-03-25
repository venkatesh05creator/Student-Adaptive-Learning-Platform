const mongoose = require('mongoose');

const roadmapSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true,
    unique: true 
  },
  subject: { type: String, required: true },
  level: { type: String, required: true },
  weeks: [
    {
      weekNumber: Number,
      title: { type: String, required: true },
      description: { type: String },
      topics: [
        {
          name: { type: String, required: true },
          difficulty: { type: String, enum: ['beginner', 'intermediate', 'expert'], default: 'beginner' },
          isCompleted: { type: Boolean, default: false }
        }
      ],
      resources: [{ type: String }],
      estimatedTime: { type: String },
      status: { 
        type: String, 
        enum: ['locked', 'inProgress', 'completed'], 
        default: 'locked' 
      }
    }
  ],
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Roadmap', roadmapSchema);
