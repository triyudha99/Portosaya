const express = require('express');
const cors = require('cors');
const { MongoClient, ObjectId } = require('mongodb');
const path = require('path');

// Ganti dengan connection string MongoDB Anda
const mongoUrl = 'mongodb://localhost:27017'; // atau string Atlas
const dbName = 'rfidabsen';
let db, absensiCollection;

MongoClient.connect(mongoUrl)
  .then(client => {
    db = client.db(dbName);
    absensiCollection = db.collection('absensi');
    console.log('Connected to MongoDB');
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
  });

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Serve dashboard.html statically
app.use('/', express.static(path.join(__dirname)));

// Endpoint untuk menerima absensi dari ESP32
app.post('/api/absen', async (req, res) => {
  const { uid } = req.body;
  if (!uid) return res.status(400).json({ error: 'UID required' });
  if (!absensiCollection) return res.status(500).json({ error: 'Database not ready' });

  const now = new Date().toISOString();
  try {
    const result = await absensiCollection.insertOne({ uid, waktu: now });
    res.json({ status: 'success', data: { id: result.insertedId, uid, waktu: now } });
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});

// Endpoint untuk melihat data absensi
app.get('/api/absen', async (req, res) => {
  if (!absensiCollection) return res.status(500).json({ error: 'Database not ready' });
  try {
    const rows = await absensiCollection.find().sort({ _id: -1 }).toArray();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});

// Endpoint hapus data absensi
app.delete('/api/absen/:id', async (req, res) => {
  if (!absensiCollection) return res.status(500).json({ error: 'Database not ready' });
  try {
    const result = await absensiCollection.deleteOne({ _id: new ObjectId(req.params.id) });
    if (result.deletedCount === 0) return res.status(404).json({ error: 'Not found' });
    res.json({ status: 'deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});

// Endpoint edit data absensi
app.put('/api/absen/:id', async (req, res) => {
  if (!absensiCollection) return res.status(500).json({ error: 'Database not ready' });
  const { uid } = req.body;
  if (!uid) return res.status(400).json({ error: 'UID required' });
  try {
    const result = await absensiCollection.updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: { uid } }
    );
    if (result.matchedCount === 0) return res.status(404).json({ error: 'Not found' });
    res.json({ status: 'updated' });
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});

// ========== CRUD USER (MAHASISWA) ==========
// GET semua user (dengan filter query)
app.get('/api/users', async (req, res) => {
  if (!db) return res.status(500).json({ error: 'Database not ready' });
  try {
    const q = {};
    if (req.query.nama) q.nama = { $regex: req.query.nama, $options: 'i' };
    if (req.query.uid) q.uid = { $regex: req.query.uid, $options: 'i' };
    if (req.query.jurusan) q.jurusan = { $regex: req.query.jurusan, $options: 'i' };
    if (req.query.semester) q.semester = req.query.semester;
    const users = await db.collection('users').find(q).sort({ _id: -1 }).toArray();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});
// POST user baru
app.post('/api/users', async (req, res) => {
  const { uid, nama, jurusan, semester } = req.body;
  if (!uid || !nama || !jurusan || !semester) return res.status(400).json({ error: 'Lengkapi data' });
  try {
    const result = await db.collection('users').insertOne({ uid, nama, jurusan, semester });
    res.json({ status: 'success', data: { id: result.insertedId, uid, nama, jurusan, semester } });
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});
// DELETE user
app.delete('/api/users/:id', async (req, res) => {
  try {
    const result = await db.collection('users').deleteOne({ _id: new ObjectId(req.params.id) });
    if (result.deletedCount === 0) return res.status(404).json({ error: 'Not found' });
    res.json({ status: 'deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});
// PUT (edit) user
app.put('/api/users/:id', async (req, res) => {
  const { uid, nama, jurusan, semester } = req.body;
  if (!uid || !nama || !jurusan || !semester) return res.status(400).json({ error: 'Lengkapi data' });
  try {
    const result = await db.collection('users').updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: { uid, nama, jurusan, semester } }
    );
    if (result.matchedCount === 0) return res.status(404).json({ error: 'Not found' });
    res.json({ status: 'updated' });
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});

// ========== CRUD JADWAL (ROSTER) ==========
// GET semua jadwal (dengan filter query)
app.get('/api/jadwal', async (req, res) => {
  if (!db) return res.status(500).json({ error: 'Database not ready' });
  try {
    const q = {};
    if (req.query.jurusan) q.jurusan = { $regex: req.query.jurusan, $options: 'i' };
    if (req.query.semester) q.semester = req.query.semester;
    if (req.query.hari) q.hari = { $regex: req.query.hari, $options: 'i' };
    if (req.query.matkul) q.matkul = { $regex: req.query.matkul, $options: 'i' };
    const jadwal = await db.collection('jadwal').find(q).sort({ jurusan: 1, semester: 1, hari: 1, jam: 1 }).toArray();
    res.json(jadwal);
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});
// POST jadwal baru
app.post('/api/jadwal', async (req, res) => {
  const { jurusan, semester, hari, matkul, jam } = req.body;
  if (!jurusan || !semester || !hari || !matkul || !jam) return res.status(400).json({ error: 'Lengkapi data' });
  try {
    const result = await db.collection('jadwal').insertOne({ jurusan, semester, hari, matkul, jam });
    res.json({ status: 'success', data: { id: result.insertedId, jurusan, semester, hari, matkul, jam } });
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});
// DELETE jadwal
app.delete('/api/jadwal/:id', async (req, res) => {
  try {
    const result = await db.collection('jadwal').deleteOne({ _id: new ObjectId(req.params.id) });
    if (result.deletedCount === 0) return res.status(404).json({ error: 'Not found' });
    res.json({ status: 'deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});
// PUT (edit) jadwal
app.put('/api/jadwal/:id', async (req, res) => {
  const { jurusan, semester, hari, matkul, jam } = req.body;
  if (!jurusan || !semester || !hari || !matkul || !jam) return res.status(400).json({ error: 'Lengkapi data' });
  try {
    const result = await db.collection('jadwal').updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: { jurusan, semester, hari, matkul, jam } }
    );
    if (result.matchedCount === 0) return res.status(404).json({ error: 'Not found' });
    res.json({ status: 'updated' });
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
