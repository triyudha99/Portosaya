const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const multer = require('multer');
const auth = require('../middleware/auth');
const upload = multer({ dest: 'uploads/' });

router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/avatar', auth, upload.single('avatar'), authController.uploadAvatar);

module.exports = router; 