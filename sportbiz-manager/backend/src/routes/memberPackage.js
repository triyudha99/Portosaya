const express = require('express');
const router = express.Router();
const { createMemberPackage, getMemberPackages } = require('../controllers/memberPackageController');
const { auth } = require('../middleware/auth');

// Create member package (admin or user)
router.post('/', auth, createMemberPackage);
// Get all member packages
router.get('/', getMemberPackages);

module.exports = router;
