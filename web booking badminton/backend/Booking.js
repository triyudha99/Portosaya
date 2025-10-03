const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
  jenisLapangan: { type: String, required: true },
  posisiLapangan: { type: Number, required: true }, // Tambah posisi lapangan
  tanggal: { type: Date, required: true },
  hari: { type: String, required: true },
  jam: { type: String, required: true },
  durasi: { type: Number, required: true },
  status: { type: String, enum: ['pending', 'approved', 'selesai'], default: 'pending' },
  harga: { type: Number },
  approved: { type: Boolean, default: false },
  isDeleted: { type: Boolean, default: false } // Menambahkan field untuk soft delete
}, { timestamps: true });

module.exports = mongoose.model('Booking', BookingSchema);
