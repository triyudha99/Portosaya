const mongoose = require('mongoose');

const HargaMemberSchema = new mongoose.Schema({
  jenisLapangan: { type: String, required: true },
  durasiJam: { type: Number, required: true },
  durasiPertemuan: { type: Number, required: true },
  harga: { type: Number, required: true },
  kodeKategori: { type: String, required: true },
  namaKategori: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('HargaMember', HargaMemberSchema);
