const { Router } = require('express');
const progressController = require('../controllers/progress.controller');
const { verifyJWT } = require('../middleware/auth');

const router = Router();

router.use(verifyJWT);

router.get('/', progressController.getProgress);
router.get('/weak-topics', progressController.getWeakTopics);
router.get('/analytics', progressController.getAnalytics);

module.exports = router;
