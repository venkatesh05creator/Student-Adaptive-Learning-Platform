const User = require('../models/User.model');
const ApiError = require('../utils/ApiError');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Roadmap = require('../models/Roadmap.model');
const Progress = require('../models/Progress.model');

const generateAccessTokens = async (userId) => {
  try {
    const user = await User.findById(userId);
    const accessToken = jwt.sign(
      {
        id: user._id,
        email: user.email,
        name: user.name,
      },
      process.env.JWT_SECRET || 'your_jwt_secret_256bit',
      {
        expiresIn: process.env.JWT_EXPIRES_IN || '7d',
      }
    );
    return { accessToken };
  } catch (error) {
    throw new ApiError(500, 'Something went wrong while generating token');
  }
};

const registerUser = async (userData) => {
  const { name, email, password, goal, explanationStyle } = userData;

  const existedUser = await User.findOne({ email });
  if (existedUser) {
    throw new ApiError(409, 'User with email already exists');
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    goal,
    explanationStyle: explanationStyle || 'beginner'
  });

  const createdUser = await User.findById(user._id).select('-password');
  if (!createdUser) {
    throw new ApiError(500, 'Something went wrong while registering the user');
  }

  return createdUser;
};

const loginUser = async (email, password) => {
  const user = await User.findOne({ email });
  if (!user) {
    throw new ApiError(404, 'User does not exist');
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw new ApiError(401, 'Invalid credentials');
  }

  const { accessToken } = await generateAccessTokens(user._id);

  const loggedInUser = await User.findById(user._id).select('-password');

  return { user: loggedInUser, accessToken };
};

const updatePreferences = async (userId, preferences) => {
  const { goal, explanationStyle } = preferences;
  // If goal is being set to empty string, it's a reset. Clear roadmap and progress.
  if (goal === '') {
    try {
      await Roadmap.deleteOne({ userId });
      await Progress.deleteOne({ userId });
    } catch (e) {
      console.error('Data reset error (non-fatal):', e);
    }
  }

  const updateObj = {};
  if (goal !== undefined) updateObj.goal = goal;
  if (explanationStyle !== undefined) updateObj.explanationStyle = explanationStyle;

  const user = await User.findByIdAndUpdate(
    userId,
    { $set: updateObj },
    { new: true }
  ).select('-password');

  return user;
};

module.exports = {
  registerUser,
  loginUser,
  updatePreferences
};
