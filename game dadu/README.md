# Game Dadu Online

Game dadu multiplayer berbasis web dengan fitur real-time, animasi interaktif, dan chat antar pemain.

---

## Fitur Utama
- **Login & Register**: Autentikasi user dengan username & password.
- **Matchmaking**: Cari lawan secara otomatis, sistem room.
- **Tebak Angka Dadu**: Kedua user menebak 2 angka, backend mengacak 2 angka dadu.
- **Animasi Dadu**: Dadu berputar saat submit tebakan, hasil dadu tampil dengan gambar.
- **Rematch**: Ajukan main lagi ke lawan, dengan konfirmasi.
- **Chat**: Kirim pesan teks real-time selama bermain.
- **UI Modern**: Tampilan responsif, warna dan style menarik.

---

## Struktur Folder
```
game dadu/
  backend/
    controllers/      # API logic (auth, history, matchmaking)
    middleware/       # Middleware (auth)
    models/           # Model mongoose (user, game)
    sockets/          # Socket.io logic (gameSocket.js)
    routes/           # Routing API
    server.js         # Entry point backend
  frontend/
    public/
      gambardadu/     # Gambar dadu (dice-1.png ... gambardaduputar.webp)
      ...             # Asset publik
    src/
      App.js          # Main React app
      App.css         # Style utama
      ...
```

---

## Cara Menjalankan
1. **Install dependencies**
   - Backend: `cd backend && npm install`
   - Frontend: `cd frontend && npm install`
2. **Jalankan backend**
   - `cd backend && node server.js`
3. **Jalankan frontend**
   - `cd frontend && npm start`
4. **Akses di browser**
   - Buka `http://localhost:3000`

---

## Alur Utama & Dokumentasi Fitur

### 1. **Autentikasi & Matchmaking**
- User register/login.
- Setelah login, user masuk lobby dan klik "Cari Lawan".
- Backend mencarikan lawan, jika ketemu, kedua user masuk room yang sama.

### 2. **Alur Permainan**
- Kedua user klik "Main" untuk mulai ronde.
- Backend mengacak 2 angka dadu (1-6, bisa sama atau beda), broadcast ke room.
- Kedua user input 2 tebakan angka (1-6, tidak boleh sama).
- Setelah submit, animasi dadu berputar selama 3 detik.
- Hasil dadu tampil dengan gambar (`dice-1.png` dst).
- Penilaian:
  - Cocok 1 angka: "Kamu menang 1 nomor"
  - Cocok 2 angka: "Kamu menang 2 nomor"
  - Tidak cocok: "Kamu kalah"
  - Jumlah cocok sama: "Seri!"

### 3. **Rematch (Main Lagi)**
- Setelah ronde selesai, user bisa klik "Main Lagi".
- Lawan akan mendapat konfirmasi (alert), jika setuju, ronde baru dimulai.

### 4. **Chat Real-time**
- Tersedia chat box di bawah area game.
- Pesan dikirim via socket.io, broadcast ke semua user di room.

### 5. **Animasi Dadu**
- Dadu berputar (`gambardaduputar.webp`) di atas judul saat user submit tebakan.
- Setelah animasi, hasil dadu tampil dengan gambar statis (`dice-1.png` dst).

---

## Penjelasan Socket & Event
- `joinRoom`: User join ke room tertentu.
- `rollDice`: Minta backend acak 2 angka dadu.
- `submitGuess`: Kirim tebakan user ke backend.
- `gameState`: Broadcast state game (dadu, tebakan, dsb) ke semua user di room.
- `requestRematch`: Ajukan main lagi ke lawan.
- `rematchRequested`: Lawan menerima permintaan rematch.
- `rematchAccepted`/`rematchDeclined`: Lawan setuju/tidak.
- `rematchStart`: Mulai ronde baru.
- `chatMessage`: Kirim/broadcast pesan chat.

---

## Tips Pengembangan Lanjutan
- Tambahkan leaderboard/history pemenang.
- Tambahkan animasi suara/sfx saat menang/kalah.
- Validasi input lebih ketat (misal: tidak boleh angka sama).
- Tambahkan avatar user.
- Deploy ke hosting (Vercel/Netlify untuk frontend, Render/Heroku untuk backend).

---

## Credits
- Dibuat dengan React, Node.js, Express, Socket.io.
- Gambar dadu: folder `public/gambardadu/`.

---

Happy coding & selamat bermain! 