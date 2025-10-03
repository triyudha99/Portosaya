const express = require('express');
const router = express.Router();
const historyController = require('../controllers/historyController');
const auth = require('../middleware/auth');

router.get('/', auth, historyController.getHistory);
router.post('/', auth, historyController.addHistory);

module.exports = router;