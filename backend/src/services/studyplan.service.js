const StudyPlan = require('../models/StudyPlan.model');
const User = require('../models/User.model');
const Roadmap = require('../models/Roadmap.model');
const alphaNimbleClient = require('../ai/alphaNimbleClient');
const llmClient = require('../ai/llmClient');
const promptBuilder = require('../ai/promptBuilder');

const generatePlan = async (userId, { availableHoursPerDay = 2 }) => {
  const user = await User.findById(userId);
  const roadmap = await Roadmap.findOne({ userId });

  let subject = user.goal || 'General CS Fundamentals';
  let activeTopics = [];

  if (roadmap && roadmap.weeks) {
    subject = roadmap.subject || subject;
    // Find first unfinished week
    const currentWeek = roadmap.weeks.find(w => {
       const hasUncompleted = w.topics.some(t => !t.isCompleted);
       return hasUncompleted;
    }) || roadmap.weeks[0];

    if (currentWeek && currentWeek.topics) {
      activeTopics = currentWeek.topics;
    }
  }

  if (activeTopics.length === 0) {
    activeTopics = [
      { name: 'Foundations of ' + subject, difficulty: 'beginner' },
      { name: 'Core Principals', difficulty: 'intermediate' }
    ];
  }

  const prompt = promptBuilder.buildStudyPlanPrompt({
    subject: subject,
    topics: activeTopics
  });

  const systemPrompt = "You are a study planner. Return a JSON object with a 'days' array containing specific goals.";
  
  let parsedResponse = await llmClient.generateJSON(prompt, systemPrompt);
  
  if (!parsedResponse || !parsedResponse.days) {
    parsedResponse = alphaNimbleClient._mockResponse(prompt);
  }

  // Mark all days as !isDone explicitly in the new schema
  const days = parsedResponse.days.map(d => ({
    ...d,
    isDone: false
  }));

  const newPlan = await StudyPlan.findOneAndUpdate(
    { userId },
    { goal: subject, days: days, updatedAt: Date.now() },
    { upsert: true, new: true }
  );

  return newPlan;
};

const getLatestPlan = async (userId) => {
  return await StudyPlan.findOne({ userId }).sort({ updatedAt: -1 });
};

const markDayDone = async (userId, planId, dayNumber) => {
  const plan = await StudyPlan.findOne({ _id: planId, userId });
  if (!plan) throw new Error('Plan not found');

  const dayObj = plan.days.find(d => d.dayNumber === dayNumber);
  if (dayObj) {
    dayObj.isDone = !dayObj.isDone;
    await plan.save();
  }

  return dayObj;
};

const updatePlan = async (userId, planId, updatedData) => {
  const plan = await StudyPlan.findOneAndUpdate(
    { _id: planId, userId },
    { days: updatedData.days, updatedAt: Date.now() },
    { new: true }
  );
  return plan;
}

module.exports = { generatePlan, getLatestPlan, markDayDone, updatePlan };
