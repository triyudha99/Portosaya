# Web Booking Badminton

## Deskripsi Proyek
Aplikasi Web Booking Badminton adalah sistem manajemen penyewaan dan keanggotaan lapangan olahraga (badminton/futsal) berbasis web. Sistem ini terdiri dari frontend (React) dan backend (Node.js/Express + MongoDB) yang terintegrasi untuk mengelola booking, member, harga, jadwal harian, dan laporan keuangan.

---

## Fitur Utama
- **Booking Lapangan:** Pengguna dapat melakukan pemesanan lapangan berdasarkan jenis, posisi, tanggal, jam, dan durasi.
- **Manajemen Member:** Pendaftaran, absensi, dan pengelolaan member dengan kategori dan jadwal latihan.
- **Pengelolaan Harga:** Atur harga sewa per jam dan harga paket member.
- **Jadwal Harian:** Visualisasi jadwal booking dan member untuk 3 hari ke depan.
- **Laporan Keuangan:** Rekap pemasukan harian dan bulanan, download CSV, dan reset siklus keuangan.

---

## Arsitektur

### 1. Frontend (React)
- Berada di `frontend/reactapp/`
- Menggunakan React Router untuk navigasi antar halaman:
  - Jadwal Harian (`/jadwal-harian`)
  - Booking (`/booking`)
  - Member (`/member`)
  - Harga (`/harga`)
  - Keuangan (`/keuangan`)
- Komunikasi ke backend via REST API (proxy ke `localhost:5000`).
- UI modern dengan sidebar navigasi dan tabel data.

### 2. Backend (Node.js/Express)
- Berada di `backend/`
- Menggunakan Express.js dan MongoDB (via mongoose).
- Routing utama:
  - `/api/bookings` (booking lapangan, jadwal harian)
  - `/api/members` (data member, absensi)
  - `/api/harga` (harga sewa lapangan)
  - `/api/harga-member` (harga paket member)
  - `/api/keuangan` (laporan keuangan, reset, download)
- Koneksi database diatur melalui variabel lingkungan `MONGO_URI`.

### 3. Database (MongoDB)
- Skema utama:
  - **Booking**: jenisLapangan, posisiLapangan, tanggal, hari, jam, durasi, status, harga, approved, isDeleted
  - **Member**: jenisLapangan, posisiLapangan, kategori, tanggalMulai, tanggal, namaMember, hari, jam, durasi, status, absensi[]
  - **Transaksi**: tanggal, keterangan, tipe (Pemasukan/Pengeluaran), jumlah, sumberId, sumberModel
  - **Keuangan**: laporanHarian[], rekapBulanan[]
  - **Harga**: jenisLapangan, hargaPerJam
  - **HargaMember**: jenisLapangan, durasiJam, durasiPertemuan, harga, kodeKategori, namaKategori

---

## Struktur Direktori

```
web booking badminton/
  backend/         # Backend Node.js/Express
    Booking.js
    bookingRoutes.js
    Harga.js
    HargaMember.js
    hargaMemberRoutes.js
    hargaRoutes.js
    Keuangan.js
    keuanganRoutes.js
    Member.js
    memberRoutes.js
    server.js
    Transaksi.js
  frontend/
    reactapp/      # Frontend React
      src/
        components/
        pages/
      public/
      package.json
      ...
  jalankan.txt     # Instruksi singkat menjalankan aplikasi
```

---

## Instalasi & Menjalankan Aplikasi

### 1. Persiapan
- Pastikan Node.js & npm sudah terinstal
- Siapkan MongoDB dan buat database baru
- Buat file `.env` di folder `backend/` dengan isi:
  ```
  MONGO_URI=mongodb://localhost:27017/nama_database_anda
  ```

### 2. Menjalankan Backend
```
cd backend
npx nodemon server.js
```

### 3. Menjalankan Frontend
```
cd frontend/reactapp
npm install
npm start
```

### 4. Akses Aplikasi
- Frontend: [http://localhost:3000](http://localhost:3000)
- Backend API: [http://localhost:5000](http://localhost:5000)

---

## Penjelasan Endpoint API

### Booking (`/api/bookings`)
- `GET /` : List semua booking
- `POST /` : Tambah booking baru
- `PUT /:id` : Update booking
- `DELETE /:id` : Hapus booking (soft delete)
- `PATCH /:id/approve` : Approve booking
- `GET /jadwal/:startDate` : Jadwal booking & member (3 hari)

### Member (`/api/members`)
- `GET /` : List semua member
- `POST /` : Tambah member baru
- `PUT /:id` : Update member
- `DELETE /:id` : Hapus member

### Harga (`/api/harga`)
- `GET /` : List harga sewa
- `POST /` : Tambah harga
- `PUT /:id` : Update harga
- `DELETE /:id` : Hapus harga

### Harga Member (`/api/harga-member`)
- `GET /` : List harga member
- `POST /` : Tambah harga member
- `PUT /:id` : Update harga member
- `DELETE /:id` : Hapus harga member

### Keuangan (`/api/keuangan`)
- `GET /` : Rekap transaksi, pemasukan harian & bulanan
- `POST /reset` : Reset seluruh data keuangan
- `GET /download` : Download rekap keuangan (CSV)

---

## Catatan
- Pastikan backend berjalan di port 5000 dan frontend di 3000 (default)
- Untuk development, gunakan `npx nodemon server.js` agar backend auto-reload
- Proxy frontend ke backend sudah diatur di `frontend/reactapp/package.json`

---

## Lisensi
Proyek ini bebas digunakan untuk pengembangan sistem manajemen booking olahraga. 