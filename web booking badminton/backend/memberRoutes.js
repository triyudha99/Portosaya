const express = require('express');
const router = express.Router();
const Member = require('../backend/Member');
const HargaMember = require('../backend/HargaMember'); // Import model HargaMember
const Transaksi = require('../backend/Transaksi'); // Menggunakan model Transaksi

// GET all members
router.get('/', async (req, res) => {
  try {
    const members = await Member.find();
    res.json(members);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST create member
router.post('/', async (req, res) => {
  try {
    const member = new Member(req.body);
    const newMember = await member.save();
    
    // Logika Keuangan Otomatis
    const hargaMember = await HargaMember.findOne({ kodeKategori: newMember.kategori });

    if (hargaMember) {
      const transaksi = new Transaksi({
        tanggal: newMember.tanggalMulai,
        keterangan: `Pendaftaran Member - ${newMember.namaMember}`,
        tipe: 'Pemasukan',
        jumlah: hargaMember.harga,
        sumberId: newMember._id,
        sumberModel: 'Member'
      });
      await transaksi.save();
    } else {
      console.log(`Peringatan: Harga untuk kategori member ${newMember.kategori} tidak ditemukan.`);
    }

    res.status(201).json(newMember);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT update member
router.put('/:id', async (req, res) => {
  try {
    const member = await Member.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(member);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE member
router.delete('/:id', async (req, res) => {
  try {
    await Member.findByIdAndDelete(req.params.id);
    res.json({ message: 'Member deleted' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
