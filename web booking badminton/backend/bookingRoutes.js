const express = require('express');
const router = express.Router();
const Booking = require('../backend/Booking');
const Transaksi = require('../backend/Transaksi'); // Menggunakan model Transaksi
const Member = require('../backend/Member');
const moment = require('moment');

// GET all bookings
router.get('/', async (req, res) => {
  try {
    const bookings = await Booking.find({ isDeleted: { $ne: true } });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST create booking
router.post('/', async (req, res) => {
  try {
    // Pastikan posisiLapangan wajib diisi
    if (!req.body.posisiLapangan) {
      return res.status(400).json({ message: 'posisiLapangan wajib diisi' });
    }
    const booking = new Booking(req.body);
    await booking.save();
    res.status(201).json(booking);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT update booking
router.put('/:id', async (req, res) => {
  try {
    const originalBooking = await Booking.findById(req.params.id);
    const updatedBooking = await Booking.findByIdAndUpdate(req.params.id, req.body, { new: true });
    
    // Pemicu hanya jika status berubah dari BUKAN 'selesai' menjadi 'selesai'
    if (req.body.status === 'selesai' && originalBooking.status !== 'selesai') {
      const transaksi = new Transaksi({
        tanggal: updatedBooking.tanggal,
        keterangan: `Booking Lapangan ${updatedBooking.jenisLapangan} - Posisi ${updatedBooking.posisiLapangan}`,
        tipe: 'Pemasukan',
        jumlah: updatedBooking.harga,
        sumberId: updatedBooking._id,
        sumberModel: 'Booking'
      });
      await transaksi.save();
    }
    
    res.json(updatedBooking);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE booking
router.delete('/:id', async (req, res) => {
  try {
    await Booking.findByIdAndUpdate(req.params.id, { isDeleted: true });
    res.json({ message: 'Booking deleted' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PATCH approve booking
router.patch('/:id/approve', async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(req.params.id, { approved: true, status: 'approved' }, { new: true });
    res.json(booking);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET jadwal harian
router.get('/jadwal/:startDate', async (req, res) => {
    try {
        const { startDate } = req.params;
        const start = moment(startDate).startOf('day');
        const end = moment(startDate).add(2, 'days').endOf('day'); // Ambil data untuk 3 hari

        const bookings = await Booking.find({
            tanggal: { $gte: start.toDate(), $lte: end.toDate() },
            isDeleted: { $ne: true }
        });

        const members = await Member.find({
            tanggalMulai: { $lte: end.toDate() },
            // Logika untuk memastikan member masih aktif bisa ditambahkan di sini
        });
        
        res.json({ bookings, members });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
