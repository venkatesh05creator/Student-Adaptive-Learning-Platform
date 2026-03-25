const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const authService = require('../services/auth.service');

const registerUser = asyncHandler(async (req, res) => {
  const user = await authService.registerUser(req.body);
  return res.status(201).json(new ApiResponse(201, user, 'User registered successfully'));
});

const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const { user, accessToken } = await authService.loginUser(email, password);
  
  return res.status(200).json(
    new ApiResponse(
      200,
      { user, token: accessToken },
      'User logged in successfully'
    )
  );
});

const getCurrentUser = asyncHandler(async (req, res) => {
  return res.status(200).json(new ApiResponse(200, req.user, 'User fetched successfully'));
});

const updatePreferences = asyncHandler(async (req, res) => {
  const user = await authService.updatePreferences(req.user._id, req.body);
  return res.status(200).json(new ApiResponse(200, user, 'Preferences updated successfully'));
});

module.exports = {
  registerUser,
  loginUser,
  getCurrentUser,
  updatePreferences
};
