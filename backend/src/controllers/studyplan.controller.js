const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const studyplanService = require('../services/studyplan.service');

const generatePlan = asyncHandler(async (req, res) => {
  const plan = await studyplanService.generatePlan(req.user._id, req.body);
  return res.status(200).json(new ApiResponse(200, plan, 'Study plan generated'));
});

const getPlan = asyncHandler(async (req, res) => {
  const plan = await studyplanService.getLatestPlan(req.user._id);
  return res.status(200).json(new ApiResponse(200, plan, 'Latest plan fetched'));
});

const markDayDone = asyncHandler(async (req, res) => {
  const { planId, dayNumber } = req.params;
  const updatedDay = await studyplanService.markDayDone(req.user._id, planId, parseInt(dayNumber));
  return res.status(200).json(new ApiResponse(200, updatedDay, 'Day status updated'));
});

const updatePlan = asyncHandler(async (req, res) => {
  const { planId } = req.params;
  const plan = await studyplanService.updatePlan(req.user._id, planId, req.body);
  return res.status(200).json(new ApiResponse(200, plan, 'Study plan updated'));
});

module.exports = { generatePlan, getPlan, markDayDone, updatePlan };
