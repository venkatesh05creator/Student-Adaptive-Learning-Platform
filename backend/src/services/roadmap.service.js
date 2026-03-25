const User = require('../models/User.model');
const Progress = require('../models/Progress.model');
const Roadmap = require('../models/Roadmap.model');
const alphaNimbleClient = require('../ai/alphaNimbleClient');
const llmClient = require('../ai/llmClient');
const promptBuilder = require('../ai/promptBuilder');

const getRoadmap = async (userId) => {
  const userRoadmap = await Roadmap.findOne({ userId });
  if (!userRoadmap) return { weeks: [] };

  const progress = await Progress.findOne({ userId });

  const weeks = userRoadmap.weeks.map(week => {
    let status = 'locked';
    const topics = week.topics.map(topic => {
      let isCompleted = topic.isCompleted;
      if (progress) {
        const topicStat = progress.topicStats.find(t => t.topic.toLowerCase() === topic.name.toLowerCase());
        if (topicStat && topicStat[topic.difficulty]) {
          if (topicStat[topic.difficulty].avgScore >= 75) {
            isCompleted = true;
          }
        }
      }
      return { ...topic.toObject(), isCompleted };
    });

    const completedTopics = topics.filter(t => t.isCompleted).length;
    if (topics.length > 0 && completedTopics === topics.length) {
      status = 'completed';
    } else if (completedTopics > 0) {
      status = 'inProgress';
    }

    return { ...week.toObject(), topics, status };
  });

  if (weeks.length > 0 && weeks.every(w => w.status === 'locked')) {
    weeks[0].status = 'inProgress';
  }

  return { ...userRoadmap.toObject(), weeks };
};

const generateAIPath = async (userId) => {
  const user = await User.findById(userId);
  if (!user) throw new Error('User not found');

  const subject = user.goal || 'General Computer Science';
  const level = user.explanationStyle || 'beginner';

  const prompt = promptBuilder.buildRoadmapPrompt({ subject, level });
  const systemPrompt = "You are a learning path generator. Return a structured roadmap in JSON format.";
  const parsed = await llmClient.generateJSON(prompt, systemPrompt);
  
  if (!parsed || !parsed.weeks) {
    // Fail-safe to mock if LLM fails
    const mockParsed = alphaNimbleClient._mockResponse(prompt);
    return _saveRoadmap(userId, subject, level, mockParsed.weeks);
  }

  return _saveRoadmap(userId, subject, level, parsed.weeks);
};

const _saveRoadmap = async (userId, subject, level, weeksData) => {
  const weeks = weeksData.map(week => ({
    weekNumber: week.weekNumber,
    title: week.title,
    description: week.description,
    estimatedTime: week.estimatedTime || '2 hours',
    topics: week.topics || [],
    resources: week.resources || [],
    status: 'locked'
  }));

  const roadmap = await Roadmap.findOneAndUpdate(
    { userId },
    { subject, level, weeks, updatedAt: Date.now() },
    { upsert: true, new: true }
  );

  return roadmap;
};

const generateAIModule = async (subject, weekTitle) => {
  const prompt = `Create a single week/module plan for '${subject}' specifically focusing on '${weekTitle}'.

  Return EXACTLY this JSON format:
  {
    "weeks": [
      {
        "weekNumber": 1,
        "title": "${weekTitle}",
        "description": "...",
        "topics": [
          { "name": "Topic 1", "difficulty": "beginner" },
          { "name": "Topic 2", "difficulty": "intermediate" }
        ],
        "resources": ["Book 1", "Site 2"],
        "estimatedTime": "5 hours"
      }
    ]
  }`;

  const systemPrompt = "You are a module generator. Return a single week plan in JSON format.";
  const parsed = await llmClient.generateJSON(prompt, systemPrompt);
  
  if (!parsed || !parsed.weeks || !parsed.weeks[0]) {
    const mockParsed = alphaNimbleClient._mockResponse(prompt);
    return mockParsed.weeks[0];
  }

  return parsed.weeks[0];
};

const updateRoadmap = async (userId, roadmapData) => {
  const roadmap = await Roadmap.findOneAndUpdate(
    { userId },
    { subject: roadmapData.subject, level: roadmapData.level, weeks: roadmapData.weeks, updatedAt: Date.now() },
    { new: true }
  );
  return roadmap;
};

module.exports = { getRoadmap, generateAIPath, generateAIModule, updateRoadmap };
