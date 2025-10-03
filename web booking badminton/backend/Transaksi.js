const mongoose = require('mongoose');

const TransaksiSchema = new mongoose.Schema({
  tanggal: { type: Date, required: true },
  keterangan: { type: String, required: true },
  tipe: { type: String, required: true, enum: ['Pemasukan', 'Pengeluaran'] },
  jumlah: { type: Number, required: true },
  sumberId: { type: mongoose.Schema.Types.ObjectId, required: true },
  sumberModel: { type: String, required: true, enum: ['Booking', 'Member'] }
}, { timestamps: true });

module.exports = mongoose.model('Transaksi', TransaksiSchema); 