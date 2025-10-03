const express = require('express');
const router = express.Router();
const moment = require('moment');
const Transaksi = require('./Transaksi'); // Menggunakan model Transaksi terpusat

// GET all financial data
router.get('/', async (req, res) => {
    try {
        const transactions = await Transaksi.find({}).sort({ tanggal: -1 });

        if (transactions.length === 0) {
            return res.json({ transactions: [], monthlyIncome: 0, dailyIncome: 0 });
        }

        const latestDate = moment(transactions[0].tanggal);
        const operationalMonth = latestDate.format('YYYY-MM');
        const operationalDay = latestDate.format('YYYY-MM-DD');

        let monthlyIncome = 0;
        let dailyIncome = 0;

        transactions.forEach(t => {
            if (moment(t.tanggal).format('YYYY-MM') === operationalMonth) {
                monthlyIncome += t.jumlah;
            }
            if (moment(t.tanggal).format('YYYY-MM-DD') === operationalDay) {
                dailyIncome += t.jumlah;
            }
        });

        res.json({
            transactions,
            monthlyIncome,
            dailyIncome
        });
    } catch (error) {
        res.status(500).json({ message: 'Server Error: ' + error.message });
    }
});

// POST reset ALL financial data
router.post('/reset', async (req, res) => {
    try {
        // Hapus semua transaksi dari koleksi Transaksi
        await Transaksi.deleteMany({});
        res.status(200).json({ message: 'Semua data keuangan telah direset.' });
    } catch (error) {
        res.status(500).json({ message: 'Gagal mereset data: ' + error.message });
    }
});

// GET download financial report
router.get('/download', async (req, res) => {
    try {
        const transactions = await Transaksi.find({}).sort({ tanggal: 'asc' });

        if (transactions.length === 0) {
            return res.status(404).json({ message: 'Tidak ada data transaksi untuk diunduh.' });
        }

        let csv = 'Tanggal;Keterangan;Tipe;Jumlah\n'; // CSV Header

        transactions.forEach(t => {
            const date = moment(t.tanggal).format('YYYY-MM-DD');
            csv += `${date};"${t.keterangan}";${t.tipe};${t.jumlah}\n`;
        });

        res.header('Content-Type', 'text/csv; charset=utf-8');
        res.attachment('rekap-keuangan-bulanan.csv');
        res.send(csv);
    } catch (error) {
        res.status(500).json({ message: 'Server Error: ' + error.message });
    }
});

module.exports = router; 