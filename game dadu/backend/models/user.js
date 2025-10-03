const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  avatar: { type: String }, // URL file gambar avatar
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema); 