const Progress = require('../models/Progress.model');

const updateProgress = async (userId, topic, difficulty, stats) => {
  const { score, accuracy, timeTaken, mistakes, totalQuestions } = stats;
  let progress = await Progress.findOne({ userId });
  if (!progress) {
    progress = new Progress({ userId, topicStats: [], overallScore: 0 });
  }

  const scorePercentage = (scoreScored / totalScore) * 100;

  let stat = progress.topicStats.find(t => t.topic === topic);
  if (!stat) {
    const emptyTier = () => ({ 
      totalAttempts: 0, totalCorrect: 0, avgScore: 0, 
      accuracy: 0, avgTimeTaken: 0, totalMistakes: 0 
    });
    stat = {
      topic,
      beginner: emptyTier(),
      intermediate: emptyTier(),
      expert: emptyTier(),
      lastAttempted: new Date()
    };
    progress.topicStats.push(stat);
  } else {
    stat.lastAttempted = new Date();
  }

  // Update specific tier averages
  const tier = stat[difficulty];
  const oldAttempts = tier.totalAttempts || 0;
  tier.totalAttempts = oldAttempts + 1;
  tier.totalCorrect += (score / 100) * totalQuestions; // Approximation
  tier.avgScore = ((tier.avgScore * oldAttempts) + score) / tier.totalAttempts;
  tier.accuracy = ((tier.accuracy * oldAttempts) + accuracy) / tier.totalAttempts;
  tier.avgTimeTaken = ((tier.avgTimeTaken * oldAttempts) + timeTaken) / tier.totalAttempts;
  tier.totalMistakes += mistakes;

  // Add to history for trends
  progress.performanceHistory.push({
    date: new Date(),
    score,
    accuracy,
    topic,
    difficulty
  });

  // Calculate overall global score
  let totalTierAverages = 0;
  let activeTiersCount = 0;

  progress.topicStats.forEach(t => {
    ['beginner', 'intermediate', 'expert'].forEach(lvl => {
      if (t[lvl] && t[lvl].totalAttempts > 0) {
        totalTierAverages += t[lvl].avgScore;
        activeTiersCount++;
      }
    });
  });

  progress.overallScore = activeTiersCount > 0 ? Math.round(totalTierAverages / activeTiersCount) : 0;

  // Since we mutate deeply nested arrays, we must manually markModified
  progress.markModified('topicStats');
  
  await progress.save();
  return progress;
};

const getProgress = async (userId) => {
  return await Progress.findOne({ userId });
};

module.exports = { updateProgress, getProgress };
