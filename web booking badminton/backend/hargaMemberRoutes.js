const express = require('express');
const router = express.Router();
const HargaMember = require('../backend/HargaMember');

// GET all harga member
router.get('/', async (req, res) => {
  try {
    const hargaMember = await HargaMember.find();
    res.json(hargaMember);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST create harga member
router.post('/', async (req, res) => {
  try {
    const hargaMember = new HargaMember(req.body);
    await hargaMember.save();
    res.status(201).json(hargaMember);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT update harga member
router.put('/:id', async (req, res) => {
  try {
    const hargaMember = await HargaMember.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(hargaMember);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE harga member
router.delete('/:id', async (req, res) => {
  try {
    await HargaMember.findByIdAndDelete(req.params.id);
    res.json({ message: 'Harga member deleted' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
