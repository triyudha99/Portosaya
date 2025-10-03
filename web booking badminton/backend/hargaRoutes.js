const express = require('express');
const router = express.Router();
const Harga = require('../backend/Harga');

// GET all harga
router.get('/', async (req, res) => {
  try {
    const harga = await Harga.find();
    res.json(harga);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST create harga
router.post('/', async (req, res) => {
  try {
    const harga = new Harga(req.body);
    await harga.save();
    res.status(201).json(harga);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT update harga
router.put('/:id', async (req, res) => {
  try {
    const harga = await Harga.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(harga);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE harga
router.delete('/:id', async (req, res) => {
  try {
    await Harga.findByIdAndDelete(req.params.id);
    res.json({ message: 'Harga deleted' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
