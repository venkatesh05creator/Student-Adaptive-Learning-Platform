const { Router } = require('express');
const explainController = require('../controllers/explain.controller');
const { verifyJWT } = require('../middleware/auth');
const { aiLimiter } = require('../middleware/rateLimiter');

const router = Router();

router.use(verifyJWT);

router.post('/', aiLimiter, explainController.getExplanation);

module.exports = router;
