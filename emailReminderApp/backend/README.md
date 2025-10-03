# Email Reminder API

Aplikasi backend REST API untuk mengelola pengingat email otomatis berbasis Golang, Gin, GORM, PostgreSQL, dan scheduler robfig/cron. Mendukung pengiriman email via SMTP Gmail.

## Fitur
- Tambah reminder email terjadwal
- Lihat semua reminder
- Scheduler otomatis kirim email sesuai jadwal
- Validasi input dan logging

## Struktur Proyek
```
GO LANG/
├── main.go
├── go.mod
├── go.sum
├── models/
│   └── reminder.go
├── .env
└── README.md
```

## Setup & Instalasi
1. **Clone repo & masuk ke folder**
2. **Buat file `.env` di root:**
   ```env
   # Database
   DB_HOST=localhost
   DB_USER=postgres
   DB_PASSWORD=yourpassword
   DB_NAME=email_reminder
   DB_PORT=5432

   # SMTP Gmail
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=yourgmail@gmail.com
   SMTP_PASS=yourapppassword
   ```
3. **Install dependency:**
   ```sh
   go mod tidy
   ```
4. **Buat database PostgreSQL:**
   ```sql
   CREATE DATABASE email_reminder;
   ```
5. **Jalankan aplikasi:**
   ```sh
   go run main.go
   ```

## Endpoint API
### 1. Tambah Reminder (POST /reminders)
- **URL:** `/reminders`
- **Method:** POST
- **Body JSON:**
  ```json
  {
    "email": "target@email.com",
    "subject": "Judul Email",
    "body": "Isi email",
    "schedule_time": "2025-07-06T22:20:00Z"
  }
  ```
- **Response:**
  ```json
  { "success": true, "reminder": { ... } }
  ```

### 2. Lihat Semua Reminder (GET /reminders)
  http://localhost:8080/reminders
- **URL:** `/reminders`
- **Method:** GET
- **Response:**
  ```json
  [ { ... }, ... ]
  ```

## Scheduler & Email
- Scheduler berjalan otomatis setiap menit.
- Reminder yang waktunya sudah lewat dan belum terkirim akan dikirim via email (cek inbox/spam).

## Pengembangan Frontend
- Frontend dapat dibuat dengan framework apapun (React, Vue, Angular, dsb).
- Konsumsi endpoint `/reminders` (GET & POST) untuk menampilkan dan menambah reminder.
- Contoh alur:
  - Form input reminder → POST ke `/reminders`
  - Tabel/list reminder → GET dari `/reminders`
- Untuk demo cepat, bisa gunakan Postman/Insomnia/curl.

## Catatan
- Pastikan App Password Gmail sudah diaktifkan.
- Jangan commit file `.env` ke repository publik.
- Untuk produksi, gunakan mode release Gin dan setting trusted proxy.

---

**Happy coding & reminder development!** 