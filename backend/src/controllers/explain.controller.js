const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const explainService = require('../services/explain.service');

const getExplanation = asyncHandler(async (req, res) => {
  const { topic, style } = req.body;
  const explanation = await explainService.generateExplanation(req.user._id, { topic, style });
  
  return res.status(200).json(new ApiResponse(200, explanation, 'Explanation generated successfully'));
});

module.exports = { getExplanation };
