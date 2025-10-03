require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bookingRoutes = require('./bookingRoutes');
const memberRoutes = require('./memberRoutes');
const hargaRoutes = require('./hargaRoutes');
const hargaMemberRoutes = require('./hargaMemberRoutes');
const keuanganRoutes = require('./keuanganRoutes'); // Impor route keuangan sederhana

const app = express();
app.use(cors());
app.use(express.json());

// Database connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch((err) => console.error('MongoDB connection error:', err));

// Placeholder route
app.get('/', (req, res) => {
  res.send('API is running');
});

app.use('/api/bookings', bookingRoutes);
app.use('/api/members', memberRoutes);
app.use('/api/harga', hargaRoutes);
app.use('/api/harga-member', hargaMemberRoutes);
app.use('/api/keuangan', keuanganRoutes); // Gunakan route keuangan sederhana

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
