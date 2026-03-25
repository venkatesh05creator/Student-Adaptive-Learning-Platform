const Progress = require('../models/Progress.model');
const gapDetectionService = require('./gapDetection.service');
const recommendationService = require('./recommendation.service');

const performanceService = {
  getDashboardAnalytics: async (userId) => {
    const progress = await Progress.findOne({ userId });
    if (!progress) return {
      overallScore: 0,
      accuracyTrend: [],
      scoreDistribution: { beginner: 0, intermediate: 0, expert: 0 },
      weakTopics: [],
      recommendations: []
    };

    // 1. Accuracy Trend (Last 10 attempts)
    const accuracyTrend = progress.performanceHistory
      .slice(-10)
      .map(h => ({
        date: h.date,
        accuracy: h.accuracy,
        topic: h.topic
      }));

    // 2. Score Distribution
    const distribution = { beginner: 0, intermediate: 0, expert: 0 };
    let count = 0;
    progress.topicStats.forEach(t => {
      ['beginner', 'intermediate', 'expert'].forEach(lvl => {
        if (t[lvl].totalAttempts > 0) {
          distribution[lvl] += t[lvl].avgScore;
          count++;
        }
      });
    });

    if (count > 0) {
      distribution.beginner = Math.round(distribution.beginner / count);
      distribution.intermediate = Math.round(distribution.intermediate / count);
      distribution.expert = Math.round(distribution.expert / count);
    }

    // 3. Fetch Gaps & Recommendations
    const weakTopics = await gapDetectionService.detectWeakTopics(userId);
    const recommendations = await recommendationService.getRecommendations(userId);

    return {
      overallScore: progress.overallScore,
      accuracyTrend,
      scoreDistribution: distribution,
      weakTopics: progress.weakTopics, // Detailed with reasons
      recommendations
    };
  }
};

module.exports = performanceService;
