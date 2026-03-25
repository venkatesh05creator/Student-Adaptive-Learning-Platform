require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User.model');
const Progress = require('../models/Progress.model');
const Roadmap = require('../models/Roadmap.model');

const MONGODB_URI = process.env.MONGODB_URI;

async function seed() {
  await mongoose.connect(MONGODB_URI);
  console.log("Connected to MongoDB for seeding...");

  // Try to find the latest registered user
  const user = await User.findOne().sort({ createdAt: -1 }); 
  if (!user) {
    console.log("❌ No user found in database. Please register a user in the UI first.");
    process.exit(1);
  }

  const userId = user._id;

  // 1. Create a Realistic Roadmap if not exists
  const subjects = ['React Hooks', 'Node.js Streams', 'MongoDB Indexed', 'CSS Grid', 'System Design'];
  const roadmap = await Roadmap.findOneAndUpdate(
    { userId },
    {
      subject: "Fullstack Web Development",
      level: "intermediate",
      weeks: subjects.map((sub, i) => ({
        weekNumber: i + 1,
        title: sub,
        description: `Mastering ${sub} basics and advanced patterns.`,
        topics: [
          { name: sub + " Introduction", difficulty: "beginner" },
          { name: sub + " Deep Dive", difficulty: "intermediate" }
        ]
      })),
      updatedAt: new Date()
    },
    { upsert: true, new: true }
  );

  // 2. Create Progress with Trends & Gaps
  const progressData = {
    userId,
    topicStats: [
      {
        topic: "React Hooks",
        beginner: { totalAttempts: 5, totalCorrect: 20, avgScore: 85, accuracy: 90, avgTimeTaken: 120, totalMistakes: 2 },
        intermediate: { totalAttempts: 2, totalCorrect: 6, avgScore: 65, accuracy: 70, avgTimeTaken: 240, totalMistakes: 5 },
        expert: { totalAttempts: 0, totalCorrect: 0, avgScore: 0, accuracy: 0, avgTimeTaken: 0, totalMistakes: 0 },
        lastAttempted: new Date(Date.now() - 86400000)
      },
      {
        topic: "Node.js Streams",
        beginner: { totalAttempts: 8, totalCorrect: 15, avgScore: 45, accuracy: 50, avgTimeTaken: 400, totalMistakes: 12 },
        intermediate: { totalAttempts: 0, totalCorrect: 0, avgScore: 0, accuracy: 0, avgTimeTaken: 0, totalMistakes: 0 },
        expert: { totalAttempts: 0, totalCorrect: 0, avgScore: 0, accuracy: 0, avgTimeTaken: 0, totalMistakes: 0 },
        lastAttempted: new Date(Date.now() - 172800000)
      }
    ],
    performanceHistory: [],
    overallScore: 65,
    weakTopics: [
      { topic: "Node.js Streams", reason: "Low average score", lastActivity: new Date() }
    ],
    updatedAt: new Date()
  };

  // Generate some history
  for(let i=0; i<10; i++) {
    progressData.performanceHistory.push({
        date: new Date(Date.now() - (10 - i) * 86400000),
        score: 40 + (i * 5),
        accuracy: 50 + (i * 4),
        topic: i % 2 === 0 ? "React Hooks" : "Node.js Streams",
        difficulty: "beginner"
    });
  }

  await Progress.findOneAndUpdate({ userId }, progressData, { upsert: true });

  console.log("✅ Seeded realistic performance data for user:", user.email);
  process.exit(0);
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
