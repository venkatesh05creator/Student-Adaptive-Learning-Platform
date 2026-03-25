const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const roadmapService = require('../services/roadmap.service');

const getRoadmap = asyncHandler(async (req, res) => {
  const roadmap = await roadmapService.getRoadmap(req.user._id);
  return res.status(200).json(new ApiResponse(200, roadmap, 'Roadmap fetched'));
});

const generateRoadmap = asyncHandler(async (req, res) => {
  const roadmap = await roadmapService.generateAIPath(req.user._id);
  return res.status(201).json(new ApiResponse(201, roadmap, 'AI Roadmap generated successfully'));
});

const generateRoadmapModule = asyncHandler(async (req, res) => {
  const { subject, weekTitle } = req.body;
  const moduleData = await roadmapService.generateAIModule(subject, weekTitle);
  return res.status(200).json(new ApiResponse(200, moduleData, 'Module generated successfully'));
});

const updateRoadmap = asyncHandler(async (req, res) => {
  const roadmap = await roadmapService.updateRoadmap(req.user._id, req.body);
  return res.status(200).json(new ApiResponse(200, roadmap, 'Roadmap updated successfully'));
});

module.exports = { getRoadmap, generateRoadmap, generateRoadmapModule, updateRoadmap };
