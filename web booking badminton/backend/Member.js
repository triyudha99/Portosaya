const mongoose = require('mongoose');

const MemberSchema = new mongoose.Schema({
  jenisLapangan: { type: String, required: true },
  posisiLapangan: { type: Number, required: true }, // Tambah field posisiLapangan
  kategori: { type: String, required: true },
  tanggalMulai: { type: Date, required: true },
  tanggal: { type: Date, required: true },
  keterangan: { type: String },
  produk: { type: String },
  namaMember: { type: String, required: true },
  hari: { type: String, required: true },
  jam: { type: String, required: true },
  durasi: { type: Number, required: true },
  status: { type: String, enum: ['hadir', 'tidak'], default: 'tidak' },
  absensi: { type: [Boolean], default: [] }
}, { timestamps: true });

module.exports = mongoose.model('Member', MemberSchema);
