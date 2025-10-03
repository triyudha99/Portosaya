const mongoose = require('mongoose');

const gameSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  result: { type: String, required: true }, // misal: "win", "lose", "draw"
  dice: { type: [Number], required: true }, // hasil dadu, misal: [3, 5]
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Game', gameSchema);