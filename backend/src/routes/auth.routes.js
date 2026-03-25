const { Router } = require('express');
const authController = require('../controllers/auth.controller');
const { verifyJWT } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const Joi = require('joi');

const router = Router();

const registerSchema = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  goal: Joi.string().optional(),
  explanationStyle: Joi.string().valid('beginner', 'intermediate', 'advanced').optional()
}).unknown(true);

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

router.post('/signup', validate(registerSchema), authController.registerUser);
router.post('/login', validate(loginSchema), authController.loginUser);
router.get('/me', verifyJWT, authController.getCurrentUser);
router.put('/preferences', verifyJWT, authController.updatePreferences);

module.exports = router;
