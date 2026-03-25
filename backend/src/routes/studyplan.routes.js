const { Router } = require('express');
const studyplanController = require('../controllers/studyplan.controller');
const { verifyJWT } = require('../middleware/auth');
const { aiLimiter } = require('../middleware/rateLimiter');

const router = Router();

router.use(verifyJWT);

router.post('/generate', aiLimiter, studyplanController.generatePlan);
router.get('/', studyplanController.getPlan);
router.put('/:planId', studyplanController.updatePlan);
router.patch('/:planId/day/:dayNumber', studyplanController.markDayDone);

module.exports = router;
