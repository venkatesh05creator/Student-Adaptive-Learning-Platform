const { Router } = require('express');
const roadmapController = require('../controllers/roadmap.controller');
const { verifyJWT } = require('../middleware/auth');

const router = Router();

router.use(verifyJWT);

router.get('/', roadmapController.getRoadmap);
router.post('/generate', roadmapController.generateRoadmap);
router.post('/module/generate', roadmapController.generateRoadmapModule);
router.put('/', roadmapController.updateRoadmap);

module.exports = router;
