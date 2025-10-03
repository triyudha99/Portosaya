# 📋 Panduan Instalasi Lengkap

## 🎯 Tujuan
Panduan ini akan membantu Anda menginstall dan menggunakan library **Data Wilayah Indonesia Terlengkap & Terbaru** dengan Node.js.

## 📋 Prerequisites

Sebelum memulai, pastikan Anda telah menginstall:

### 1. Node.js
- **Versi minimal**: Node.js 14.0.0 atau lebih baru
- **Cara cek versi**: `node --version`
- **Download**: [https://nodejs.org/](https://nodejs.org/)

### 2. npm (Node Package Manager)
- **Biasanya terinstall otomatis** dengan Node.js
- **Cara cek versi**: `npm --version`

### 3. Git (Opsional)
- **Untuk clone repository**: [https://git-scm.com/](https://git-scm.com/)

## 🚀 Langkah-langkah Instalasi

### Step 1: Persiapan Project

```bash
# 1. Buka terminal/command prompt
# 2. Navigasi ke direktori yang diinginkan
cd /path/ke/direktori/anda

# 3. Buat folder project baru (jika belum ada)
mkdir data-lengkap-indonesia
cd data-lengkap-indonesia
```

### Step 2: Install Dependencies

```bash
# Install library indonesia-nodejs
npm install indonesia-nodejs

# Install Express.js untuk aplikasi web (opsional)
npm install express
```

### Step 3: Verifikasi Instalasi

```bash
# Cek apakah library terinstall dengan benar
npm list indonesia-nodejs
```

## 📁 Struktur Project

Setelah instalasi, project Anda akan memiliki struktur seperti ini:

```
data-lengkap-indonesia/
├── node_modules/          # Dependencies (auto-generated)
├── package.json           # Konfigurasi project
├── package-lock.json      # Lock file dependencies
├── index.js              # File utama demo
├── test.js               # File testing
├── app.js                # Aplikasi web (opsional)
├── README.md             # Dokumentasi
├── INSTALASI.md          # Panduan ini
└── .gitignore            # Git ignore file
```

## 🧪 Testing Instalasi

### 1. Test Dasar
```bash
# Jalankan test sederhana
node test.js
```

**Output yang diharapkan:**
```
🧪 Testing Library indonesia-nodejs
=====================================

Test 1: getAllProvinces()
✅ PASSED - Ditemukan 38 provinsi

Test 2: getProvinceByCode(31)
✅ PASSED - DKI Jakarta: DKI Jakarta

...

🎉 SEMUA TEST BERHASIL! Library berfungsi dengan baik.
```

### 2. Test Demo Lengkap
```bash
# Jalankan demo lengkap
node index.js
```

## 🌐 Menjalankan Aplikasi Web

### 1. Install Express.js (jika belum)
```bash
npm install express
```

### 2. Jalankan Server Web
```bash
# Jalankan aplikasi web
node app.js
```

### 3. Akses di Browser
- Buka browser
- Kunjungi: `http://localhost:3000`
- Anda akan melihat dokumentasi API dan statistik data

## 🔧 Troubleshooting

### Masalah Umum dan Solusi

#### 1. Error: "Cannot find module 'indonesia-nodejs'"
```bash
# Solusi: Install ulang library
npm uninstall indonesia-nodejs
npm install indonesia-nodejs
```

#### 2. Error: "SyntaxError: Cannot use import statement outside a module"
```bash
# Solusi: Pastikan package.json memiliki "type": "module"
# Atau gunakan require() sebagai gantinya
```

#### 3. Error: "Permission denied"
```bash
# Solusi: Jalankan dengan sudo (Linux/Mac) atau Run as Administrator (Windows)
sudo npm install indonesia-nodejs
```

#### 4. Error: "Network timeout"
```bash
# Solusi: Cek koneksi internet dan coba lagi
npm config set timeout 60000
npm install indonesia-nodejs
```

#### 5. Error: "Node version not supported"
```bash
# Solusi: Update Node.js ke versi terbaru
# Cek versi: node --version
# Download dari: https://nodejs.org/
```

## 📊 Verifikasi Data

Setelah instalasi berhasil, Anda dapat memverifikasi data dengan:

```javascript
import { getAllProvinces, getAllRegencies } from 'indonesia-nodejs';

// Cek jumlah provinsi
const provinces = await getAllProvinces();
console.log(`Total Provinsi: ${provinces.length}`); // Harusnya 38

// Cek jumlah kabupaten/kota
const cities = await getAllRegencies();
console.log(`Total Kabupaten/Kota: ${cities.length}`); // Harusnya 514
```

## 🎯 Contoh Penggunaan Cepat

### 1. Mendapatkan Data Provinsi
```javascript
import { getAllProvinces, getProvinceByCode } from 'indonesia-nodejs';

// Semua provinsi
const provinces = await getAllProvinces();
console.log(provinces);

// Provinsi tertentu
const jakarta = await getProvinceByCode(31);
console.log(jakarta); // { code: 31, name: "DKI Jakarta" }
```

### 2. Mendapatkan Data Kabupaten/Kota
```javascript
import { getAllRegencies, getCityByCode } from 'indonesia-nodejs';

// Semua kabupaten/kota
const cities = await getAllRegencies();
console.log(cities);

// Kota tertentu
const bandung = await getCityByCode(3273);
console.log(bandung); // { code: 3273, province_code: 32, name: "Kota Bandung" }
```

## 📞 Support

Jika mengalami masalah:

1. **Cek dokumentasi**: [README.md](README.md)
2. **Cek repository**: [https://github.com/dhank77/indonesia-nodejs.git](https://github.com/dhank77/indonesia-nodejs.git)
3. **Hubungi maintainer**: d41113512@gmail.com
4. **Buat issue**: Di repository GitHub

## ✅ Checklist Instalasi

- [ ] Node.js terinstall (versi 14+)
- [ ] npm terinstall
- [ ] Library indonesia-nodejs terinstall
- [ ] Test berhasil dijalankan
- [ ] Demo berhasil dijalankan
- [ ] Aplikasi web berhasil dijalankan (opsional)

---

**🎉 Selamat! Anda telah berhasil menginstall dan menggunakan Data Wilayah Indonesia Terlengkap & Terbaru!** 