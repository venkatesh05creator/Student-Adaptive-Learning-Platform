const Progress = require('../models/Progress.model');

const recommendationService = {
  getRecommendations: async (userId) => {
    const progress = await Progress.findOne({ userId });
    if (!progress) return [];

    const recommendations = [];

    progress.topicStats.forEach(stat => {
      const levels = ['beginner', 'intermediate', 'expert'];
      
      for (let i = 0; i < levels.length; i++) {
        const current = stat[levels[i]];
        const next = i < levels.length - 1 ? stat[levels[i+1]] : null;

        if (current.totalAttempts > 0) {
          if (current.avgScore >= 80 && (!next || next.totalAttempts === 0)) {
            recommendations.push({
              topic: stat.topic,
              type: 'LEVEL_UP',
              message: `You've mastered ${stat.topic} at ${levels[i]} level. Try the ${levels[i+1]} tier!`,
              priority: 'medium'
            });
          } else if (current.avgScore < 60) {
            recommendations.push({
              topic: stat.topic,
              type: 'REVISION',
              message: `Your score in ${stat.topic} (${levels[i]}) is low. We recommend re-reading the foundations.`,
              priority: 'high'
            });
          } else if (current.avgTimeTaken > 300) {
            recommendations.push({
              topic: stat.topic,
              type: 'SPEED_PRACTICE',
              message: `You're getting them right, but taking too long on ${stat.topic}. Try a timed practice.`,
              priority: 'low'
            });
          }
        }
      }
    });

    // Limited to top 3
    return recommendations.slice(0, 5);
  }
};

module.exports = recommendationService;
