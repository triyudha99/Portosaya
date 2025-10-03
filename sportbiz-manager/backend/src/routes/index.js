const express = require('express');
const router = express.Router();

const authRoutes = require('./auth');
const bookingRoutes = require('./booking');
const memberPackageRoutes = require('./memberPackage');

router.use('/auth', authRoutes);
router.use('/booking', bookingRoutes);
router.use('/member-packages', memberPackageRoutes);

module.exports = router;
