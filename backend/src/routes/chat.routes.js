const { Router } = require('express');
const chatController = require('../controllers/chat.controller');
const { verifyJWT } = require('../middleware/auth');
const { aiLimiter } = require('../middleware/rateLimiter');

const router = Router();

router.use(verifyJWT);

router.post('/message', aiLimiter, chatController.sendMessage);
router.get('/history', chatController.getHistory);
router.delete('/clear', chatController.clearHistory);

module.exports = router;
