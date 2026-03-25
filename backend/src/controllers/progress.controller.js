const progressService = require('../services/progress.service');
const performanceService = require('../services/performance.service');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const getProgress = asyncHandler(async (req, res) => {
  const progress = await progressService.getProgress(req.user._id);
  return res.status(200).json(new ApiResponse(200, progress, 'Progress fetched successfully'));
});

const getWeakTopics = asyncHandler(async (req, res) => {
  const progress = await progressService.getProgress(req.user._id);
  const weakTopics = progress ? progress.weakTopics : [];
  return res.status(200).json(new ApiResponse(200, { weakTopics }, 'Weak topics fetched'));
});

const getAnalytics = asyncHandler(async (req, res) => {
  const analytics = await performanceService.getDashboardAnalytics(req.user._id);
  return res.status(200).json(new ApiResponse(200, analytics, 'Analytics fetched successfully'));
});

module.exports = { getProgress, getWeakTopics, getAnalytics };

