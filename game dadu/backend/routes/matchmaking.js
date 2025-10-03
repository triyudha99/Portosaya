const express = require('express');
const router = express.Router();
const matchmakingController = require('../controllers/matchmakingController');
const auth = require('../middleware/auth');
// Middleware untuk inject io ke req
const injectIo = (req, res, next) => {
  req.io = req.app.get('io');
  next();
};

router.post('/find', auth, injectIo, matchmakingController.findMatch);
router.post('/room/:roomId/bet', auth, matchmakingController.setBetAndChoice);
router.post('/room/:roomId', auth, matchmakingController.setBetAndChoice);

module.exports = router;