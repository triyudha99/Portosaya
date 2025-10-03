# 🇮🇩 Data Wilayah Indonesia Terlengkap & Terbaru

Project ini menggunakan library [indonesia-nodejs](https://github.com/dhank77/indonesia-nodejs.git) untuk mengakses data wilayah Indonesia yang terlengkap dan terbaru.

## 📋 Daftar Isi

- [Instalasi](#-instalasi)
- [Penggunaan](#-penggunaan)
- [Struktur Data](#-struktur-data)
- [Testing](#-testing)
- [Contoh Aplikasi](#-contoh-aplikasi)

## 🚀 Instalasi

### Prerequisites
- Node.js (versi 14 atau lebih baru)
- npm atau yarn

### Langkah-langkah Instalasi

1. **Clone atau download project ini**
   ```bash
   # Jika menggunakan git
   git clone <repository-url>
   cd data-lengkap-indonesia
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Verifikasi instalasi**
   ```bash
   npm test
   ```

## 📖 Penggunaan

### Menjalankan Demo Lengkap
```bash
npm start
```

### Menjalankan Test
```bash
npm test
```

### Development Mode (Auto-reload)
```bash
npm run dev
```

## 🏛️ Contoh Penggunaan

### Provinsi
```javascript
import { 
  getAllProvinces, 
  getProvinceByCode, 
  getProvinceByName 
} from 'indonesia-nodejs';

// Mendapatkan semua provinsi
const provinces = await getAllProvinces();

// Mendapatkan provinsi berdasarkan kode
const jakarta = await getProvinceByCode(31);

// Mendapatkan provinsi berdasarkan nama (case-insensitive)
const bali = await getProvinceByName('bali');
```

### Kabupaten/Kota
```javascript
import { 
  getAllRegencies, 
  getCityByCode, 
  getCityByName,
  getRegenciesOfProvinceCode,
  getRegenciesOfProvinceName 
} from 'indonesia-nodejs';

// Mendapatkan semua kabupaten/kota
const cities = await getAllRegencies();

// Mendapatkan kabupaten/kota berdasarkan kode
const bandung = await getCityByCode(3273);

// Mendapatkan kabupaten/kota berdasarkan nama
const surabaya = await getCityByName('surabaya');

// Mendapatkan semua kabupaten/kota di provinsi tertentu
const citiesInJakarta = await getRegenciesOfProvinceCode(31);
const citiesInJogja = await getRegenciesOfProvinceName('yogyakarta');
```

### Kecamatan
```javascript
import { 
  getAllDistricts, 
  getDistrictByCode, 
  getDistrictByName,
  getDistrictsOfCityCode,
  getDistrictsOfCityName 
} from 'indonesia-nodejs';

// Mendapatkan semua kecamatan
const districts = await getAllDistricts();

// Mendapatkan kecamatan berdasarkan kode
const kecamatan = await getDistrictByCode(327301);

// Mendapatkan kecamatan berdasarkan nama
const cilandak = await getDistrictByName('cilandak');

// Mendapatkan semua kecamatan di kota tertentu
const districtsInBandung = await getDistrictsOfCityCode(3273);
const districtsInSurabaya = await getDistrictsOfCityName('surabaya');
```

### Desa/Kelurahan
```javascript
import { 
  getAllVillages, 
  getVillageByCode, 
  getVillageByName,
  getVillagesOfDistrictCode,
  getVillagesOfDistrictName 
} from 'indonesia-nodejs';

// Mendapatkan semua desa/kelurahan
const villages = await getAllVillages();

// Mendapatkan desa/kelurahan berdasarkan kode
const kelurahan = await getVillageByCode(3273011001);

// Mendapatkan desa/kelurahan berdasarkan nama
const pondokIndah = await getVillageByName('pondok indah');

// Mendapatkan semua desa/kelurahan di kecamatan tertentu
const villagesInDistrict = await getVillagesOfDistrictCode(327301);
const villagesInCilandak = await getVillagesOfDistrictName('cilandak');
```

## 📊 Struktur Data

### Province (Provinsi)
```typescript
interface Province {
  code: number;   // Kode provinsi (contoh: 31)
  name: string;   // Nama provinsi (contoh: "DKI Jakarta")
}
```

### City (Kabupaten/Kota)
```typescript
interface City {
  code: number;          // Kode kabupaten/kota (contoh: 3171)
  province_code: number; // Kode provinsi (contoh: 31)
  name: string;          // Nama kabupaten/kota (contoh: "Jakarta Pusat")
}
```

### District (Kecamatan)
```typescript
interface District {
  code: number;      // Kode kecamatan (contoh: 317101)
  city_code: number; // Kode kabupaten/kota (contoh: 3171)
  name: string;      // Nama kecamatan (contoh: "Tanah Abang")
}
```

### Village (Desa/Kelurahan)
```typescript
interface Village {
  code: number;          // Kode desa/kelurahan (contoh: 3171011001)
  district_code: number; // Kode kecamatan (contoh: 317101)
  name: string;          // Nama desa/kelurahan (contoh: "Gelora")
}
```

## 🧪 Testing

Library ini dilengkapi dengan comprehensive test suite:

```bash
npm test
```

Test akan memverifikasi:
- ✅ Fungsi getAllProvinces()
- ✅ Fungsi getProvinceByCode()
- ✅ Fungsi getProvinceByName()
- ✅ Fungsi getAllRegencies()
- ✅ Fungsi getCityByCode()
- ✅ Fungsi getCityByName()

## 📈 Fitur Library

- **Data Terlengkap**: 38 provinsi, 514 kabupaten/kota, 7.285 kecamatan, dan 83.762 desa/kelurahan
- **Data Terbaru**: Berdasarkan Kepmendagri 2025
- **Type-Safe**: Full TypeScript support
- **Zero Dependencies**: Tidak ada dependency eksternal
- **Fast Performance**: Optimized untuk performa tinggi
- **Case-Insensitive Search**: Pencarian berdasarkan nama tidak case-sensitive

## 🔗 Referensi

- [Repository GitHub](https://github.com/dhank77/indonesia-nodejs.git)
- [NPM Package](https://www.npmjs.com/package/indonesia-nodejs)
- [Dokumentasi Lengkap](https://github.com/dhank77/indonesia-nodejs#readme)

## 📞 Support

Jika ada pertanyaan atau masalah, silakan:
- Buat issue di repository GitHub
- Hubungi maintainer: d41113512@gmail.com

---

**🇮🇩 Made with ❤️ for Indonesian Developers** 