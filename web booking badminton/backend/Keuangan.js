const mongoose = require('mongoose');

const LaporanHarianSchema = new mongoose.Schema({
  tanggal: { type: Date, required: true },
  total: { type: Number, required: true, default: 0 },
});

const RekapBulananSchema = new mongoose.Schema({
    bulan: { type: String, required: true }, // Format: 'YYYY-MM'
    total: { type: Number, required: true, default: 0 }
});

const KeuanganSchema = new mongoose.Schema({
  laporanHarian: [LaporanHarianSchema],
  rekapBulanan: [RekapBulananSchema]
}, { timestamps: true });

module.exports = mongoose.model('Keuangan', KeuanganSchema); 