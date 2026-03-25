const Progress = require('../models/Progress.model');

const gapDetectionService = {
  detectWeakTopics: async (userId) => {
    const progress = await Progress.findOne({ userId });
    if (!progress) return [];

    const weakTopics = [];
    
    progress.topicStats.forEach(stat => {
      let isWeak = false;
      let reason = "";

      // Check all tiers
      ['beginner', 'intermediate', 'expert'].forEach(lvl => {
        const tier = stat[lvl];
        if (tier && tier.totalAttempts > 0) {
          if (tier.avgScore < 60) {
            isWeak = true;
            reason = "Low average score";
          } else if (tier.accuracy < 70) {
            isWeak = true;
            reason = "High error rate";
          } else if (tier.avgTimeTaken > 300) { // Over 5 mins
            isWeak = true;
            reason = "Time management issues";
          }
        }
      });

      if (isWeak) {
        weakTopics.push({
          topic: stat.topic,
          reason,
          lastActivity: stat.lastAttempted
        });
      }
    });

    progress.weakTopics = weakTopics;
    await progress.save();
    
    return weakTopics;
  }
};

module.exports = gapDetectionService;
