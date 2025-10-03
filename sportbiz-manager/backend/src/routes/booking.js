const express = require('express');
const router = express.Router();
const { createBooking, getBookings, getMyBookings } = require('../controllers/bookingController');
const { auth, authorizeRoles } = require('../middleware/auth');

// Semua user login bisa booking
router.post('/', auth, createBooking);
// Admin bisa lihat semua booking
router.get('/', auth, authorizeRoles('admin'), getBookings);
// User bisa lihat booking miliknya sendiri
router.get('/me', auth, getMyBookings);

module.exports = router;
