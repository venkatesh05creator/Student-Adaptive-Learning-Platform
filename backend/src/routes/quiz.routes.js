const { Router } = require('express');
const quizController = require('../controllers/quiz.controller');
const { verifyJWT } = require('../middleware/auth');
const { aiLimiter } = require('../middleware/rateLimiter');

const router = Router();

router.use(verifyJWT);

router.post('/generate', aiLimiter, quizController.generateQuiz);
router.post('/submit', quizController.submitQuiz);

module.exports = router;
