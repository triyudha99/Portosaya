# 🚀 Cara Penggunaan Data Wilayah Indonesia

## ⚡ Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Test Library
```bash
npm test
```

### 3. Jalankan Demo
```bash
npm start
```

### 4. Jalankan Aplikasi Web
```bash
npm run web
```

## 📚 Contoh Penggunaan

### Mendapatkan Data Provinsi
```javascript
import { getAllProvinces, getProvinceByCode, getProvinceByName } from 'indonesia-nodejs';

// Semua provinsi
const provinces = await getAllProvinces();
console.log(provinces); // 38 provinsi

// Provinsi berdasarkan kode
const jakarta = await getProvinceByCode(31);
console.log(jakarta); // { code: 31, name: "DKI Jakarta" }

// Provinsi berdasarkan nama
const bali = await getProvinceByName('bali');
console.log(bali); // { code: 51, name: "Bali" }
```

### Mendapatkan Data Kabupaten/Kota
```javascript
import { getAllRegencies, getCityByCode, getCityByName } from 'indonesia-nodejs';

// Semua kabupaten/kota
const cities = await getAllRegencies();
console.log(cities); // 514 kabupaten/kota

// Kota berdasarkan kode
const bandung = await getCityByCode(3273);
console.log(bandung); // { code: 3273, province_code: 32, name: "Kota Bandung" }

// Kota berdasarkan nama
const surabaya = await getCityByName('surabaya');
console.log(surabaya); // { code: 3578, province_code: 35, name: "Kota Surabaya" }
```

### Mendapatkan Data Kecamatan
```javascript
import { getAllDistricts, getDistrictByCode, getDistrictsOfCityCode } from 'indonesia-nodejs';

// Semua kecamatan
const districts = await getAllDistricts();
console.log(districts); // 7.285 kecamatan

// Kecamatan berdasarkan kode
const kecamatan = await getDistrictByCode(327301);
console.log(kecamatan); // { code: 327301, city_code: 3273, name: "Sukasari" }

// Kecamatan di kota tertentu
const districtsInBandung = await getDistrictsOfCityCode(3273);
console.log(districtsInBandung); // 30 kecamatan di Bandung
```

### Mendapatkan Data Desa/Kelurahan
```javascript
import { getAllVillages, getVillageByCode, getVillagesOfDistrictCode } from 'indonesia-nodejs';

// Semua desa/kelurahan
const villages = await getAllVillages();
console.log(villages); // 83.762 desa/kelurahan

// Desa/kelurahan berdasarkan kode
const kelurahan = await getVillageByCode(3273011001);
console.log(kelurahan); // { code: 3273011001, district_code: 327301, name: "Sukarasa" }

// Desa/kelurahan di kecamatan tertentu
const villagesInDistrict = await getVillagesOfDistrictCode(327301);
console.log(villagesInDistrict); // Desa/kelurahan di Kecamatan Sukasari
```

## 🌐 API Endpoints (Web App)

Setelah menjalankan `npm run web`, akses:

- **Homepage**: `http://localhost:3000`
- **Semua Provinsi**: `http://localhost:3000/api/provinces`
- **Provinsi by Code**: `http://localhost:3000/api/provinces/31`
- **Provinsi by Name**: `http://localhost:3000/api/provinces/search/bali`
- **Semua Kota**: `http://localhost:3000/api/cities`
- **Kota by Code**: `http://localhost:3000/api/cities/3273`
- **Kota by Name**: `http://localhost:3000/api/cities/search/surabaya`
- **Kota di Provinsi**: `http://localhost:3000/api/provinces/31/cities`
- **Semua Kecamatan**: `http://localhost:3000/api/districts`
- **Kecamatan by Code**: `http://localhost:3000/api/districts/327301`
- **Kecamatan di Kota**: `http://localhost:3000/api/cities/3273/districts`
- **Semua Desa**: `http://localhost:3000/api/villages`
- **Desa by Code**: `http://localhost:3000/api/villages/3273011001`
- **Desa di Kecamatan**: `http://localhost:3000/api/districts/327301/villages`

## 📊 Struktur Data

### Province (Provinsi)
```javascript
{
  code: number,    // Kode provinsi (contoh: 31)
  name: string     // Nama provinsi (contoh: "DKI Jakarta")
}
```

### City (Kabupaten/Kota)
```javascript
{
  code: number,          // Kode kabupaten/kota (contoh: 3171)
  province_code: number, // Kode provinsi (contoh: 31)
  name: string           // Nama kabupaten/kota (contoh: "Jakarta Pusat")
}
```

### District (Kecamatan)
```javascript
{
  code: number,      // Kode kecamatan (contoh: 317101)
  city_code: number, // Kode kabupaten/kota (contoh: 3171)
  name: string       // Nama kecamatan (contoh: "Tanah Abang")
}
```

### Village (Desa/Kelurahan)
```javascript
{
  code: number,          // Kode desa/kelurahan (contoh: 3171011001)
  district_code: number, // Kode kecamatan (contoh: 317101)
  name: string           // Nama desa/kelurahan (contoh: "Gelora")
}
```

## 🎯 Scripts yang Tersedia

```bash
npm start          # Jalankan demo lengkap
npm test           # Jalankan test
npm run web        # Jalankan aplikasi web
npm run web:dev    # Jalankan web dengan auto-reload
npm run contoh     # Jalankan contoh sederhana
npm run dev        # Jalankan demo dengan auto-reload
```

## 📈 Statistik Data

- **38 Provinsi** di Indonesia
- **514 Kabupaten/Kota** di Indonesia
- **7.285 Kecamatan** di Indonesia
- **83.762 Desa/Kelurahan** di Indonesia
- **Total: 91.599 entri** data wilayah

## 🔗 Referensi

- **Repository**: [https://github.com/dhank77/indonesia-nodejs.git](https://github.com/dhank77/indonesia-nodejs.git)
- **NPM Package**: [https://www.npmjs.com/package/indonesia-nodejs](https://www.npmjs.com/package/indonesia-nodejs)
- **Dokumentasi Lengkap**: [README.md](README.md)
- **Panduan Instalasi**: [INSTALASI.md](INSTALASI.md)

## 🆘 Troubleshooting

### Error: "Cannot find module 'indonesia-nodejs'"
```bash
npm install indonesia-nodejs
```

### Error: "SyntaxError: Cannot use import statement"
Pastikan `package.json` memiliki `"type": "module"`

### Error: "Permission denied"
```bash
# Windows: Run as Administrator
# Linux/Mac: 
sudo npm install indonesia-nodejs
```

---

**🇮🇩 Selamat menggunakan Data Wilayah Indonesia Terlengkap & Terbaru!** 