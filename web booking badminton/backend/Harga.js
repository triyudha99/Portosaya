const mongoose = require('mongoose');

const HargaSchema = new mongoose.Schema({
  jenisLapangan: { type: String, required: true },
  hargaPerJam: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Harga', HargaSchema);
