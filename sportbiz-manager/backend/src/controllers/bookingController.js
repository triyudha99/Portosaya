const Booking = require('../models/Booking');
const User = require('../models/User');

exports.createBooking = async (req, res) => {
  try {
    const { fieldType, date, time } = req.body;
    const userId = req.user.id;
    // Cek bentrok booking (optional, bisa dikembangkan)
    const conflict = await Booking.findOne({ fieldType, date, time });
    if (conflict) return res.status(400).json({ message: 'Jadwal sudah dibooking orang lain' });
    const booking = await Booking.create({ user: userId, fieldType, date, time });
    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().populate('user', 'name email');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
