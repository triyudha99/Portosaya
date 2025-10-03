# Course Management System (Laravel 11 + PostgreSQL)

Sistem manajemen kursus online berbasis Laravel 11 dan PostgreSQL. Mendukung autentikasi, role admin/user, CRUD kursus, pendaftaran kursus, dan tampilan modern dengan Blade + Tailwind.

## 🚀 Fitur Utama
- Autentikasi (Register/Login) dengan Laravel Breeze
- Role: Admin & User
- Admin: CRUD data kursus
- User: Mendaftar ke kursus
- Relasi tabel: users, courses, enrollments
- Eloquent ORM, migration, seeder, controller
- Tampilan modern dengan Blade

## 🛠️ Instalasi & Setup

### 1. Clone & Masuk ke Folder Project
```bash
cd course-management-system
```

### 2. Install Dependency PHP
```bash
composer install
```

### 3. Install Dependency Frontend
```bash
npm install
```

### 4. Copy & Edit File .env
- Salin `.env.example` ke `.env` (atau buat manual jika belum ada)
- Atur koneksi database PostgreSQL:
  ```env
  DB_CONNECTION=pgsql
  DB_HOST=127.0.0.1
  DB_PORT=5432
  DB_DATABASE=kursus_db
  DB_USERNAME=postgres
  DB_PASSWORD=your_password
  ```

### 5. Generate Key & Migrasi Database
```bash
php artisan key:generate
php artisan migrate
php artisan db:seed
```

### 6. Jalankan Vite (Frontend Assets)
```bash
npm run dev
```

### 7. Jalankan Server Laravel
```bash
php artisan serve
```

Akses aplikasi di: [http://localhost:8000](http://localhost:8000)

---

## 👤 Akun Default
- **Admin:**
  - Email: `admin@example.com`
  - Password: `password`
- **User:**
  - Email: `user@example.com`
  - Password: `password`

## 🗂️ Struktur Fitur
- **Admin:**
  - Tambah/Edit/Hapus kursus
  - Lihat semua kursus
- **User:**
  - Lihat daftar kursus
  - Daftar ke kursus
  - Lihat kursus yang diikuti

## 📝 Catatan
- Pastikan ekstensi `pdo_pgsql` aktif di PHP.
- Database `kursus_db` harus sudah dibuat di PostgreSQL.
- Untuk reset data: `php artisan migrate:fresh --seed`

---

## 📄 Lisensi
Open source untuk kebutuhan belajar dan pengembangan.

##gambar tersimpan di storage
