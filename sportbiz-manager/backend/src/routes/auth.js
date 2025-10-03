const express = require('express');
const router = express.Router();
const { register, login, getMembers } = require('../controllers/authController');

router.post('/register', register);
router.post('/login', login);
router.get('/members', getMembers);

module.exports = router;
