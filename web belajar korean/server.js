// // server.js
// // Backend sederhana untuk relay ke OpenAI GPT API
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const axios = require('axios');
require('dotenv').config();

const app = express(); // Pastikan deklarasi app sebelum digunakan
app.use(cors());
app.use(bodyParser.json());

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

app.post('/api/ask', async (req, res) => {
    const { message } = req.body;
    try {
        const response = await axios.post(
            'https://openrouter.ai/api/v1/chat/completions',
            {
                model: 'openai/gpt-3.5-turbo',
                messages: [
                    // { role: 'system', content: 'Jawab setiap pesan hanya dengan bahasa Korea (Hangul) sederhana, tanpa romanisasi atau terjemahan.' },
                    { role: 'system', content: 'Kamu adalah pacar Korea saya. Jawablah HANYA menggunakan huruf Hangul. Jangan pernah menerjemahkan atau menjawab dengan bahasa lain. Jangan gunakan romanisasi. Jangan jelaskan apa pun. Tanggapi langsung dengan kalimat dalam Hangul saja.' },

                    { role: 'user', content: message }
                ],
                max_tokens: 60,
                temperature: 0.5
            },
            {
                headers: {
                    'Authorization': `Bearer ${OPENAI_API_KEY}`,
                    'Content-Type': 'application/json',
                    'HTTP-Referer': 'http://localhost:3001', // OpenRouter sometimes requires this
                    'X-Title': 'Korean Learning Web'
                }
            }
        );
        const aiReply = response.data.choices[0].message.content;
        // Filter hanya karakter Hangul (U+AC00 – U+D7AF untuk Hangul Syllables)
        const hangulOnly = aiReply.replace(/[^\uAC00-\uD7AF\s]/g, ''); // Tetap sisakan spasi
        res.json({ reply: hangulOnly.trim() });
    } catch (err) {
        console.error(err.response ? err.response.data : err);
        res.status(500).json({ reply: 'Maaf, terjadi kesalahan pada server AI.' });
    }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});