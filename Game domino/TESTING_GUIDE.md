# 🎯 Testing Guide - Slot Machine Bonus Features

## 📋 Cara Mengatur Tingkat Kemenangan untuk Testing

### 🔧 Konfigurasi Testing di `server.js`

File `server.js` sekarang memiliki sistem konfigurasi yang mudah diubah untuk testing:

```javascript
// --- TESTING CONFIGURATION ---
const TESTING_MODE = true;  // Set ke true untuk mode testing

const TESTING_CONFIG = {
    OVERALL_WIN_RATE: 1.0,    // 100% chance untuk menang
    JACKPOT_RATE: 0.0,        // 0% chance untuk Jackpot
    SCATTER_RATE: 0.0,        // 0% chance untuk Scatter  
    BONUS_RATE: 1.0,          // 100% chance untuk Bonus (Dollar Coin)
    REGULAR_WIN_RATE: 0.0     // 0% chance untuk Regular Line Win
};
```

### 🎮 Cara Testing Fitur Bonus

#### 1. **Testing Bonus Koin Dollar (100%)**
```javascript
const TESTING_CONFIG = {
    OVERALL_WIN_RATE: 1.0,    // 100% menang
    JACKPOT_RATE: 0.0,        // 0% Jackpot
    SCATTER_RATE: 0.0,        // 0% Scatter
    BONUS_RATE: 1.0,          // 100% Bonus Dollar
    REGULAR_WIN_RATE: 0.0     // 0% Regular Win
};
```

#### 2. **Testing Jackpot (100%)**
```javascript
const TESTING_CONFIG = {
    OVERALL_WIN_RATE: 1.0,    // 100% menang
    JACKPOT_RATE: 1.0,        // 100% Jackpot
    SCATTER_RATE: 0.0,        // 0% Scatter
    BONUS_RATE: 0.0,          // 0% Bonus Dollar
    REGULAR_WIN_RATE: 0.0     // 0% Regular Win
};
```

#### 3. **Testing Scatter (100%)**
```javascript
const TESTING_CONFIG = {
    OVERALL_WIN_RATE: 1.0,    // 100% menang
    JACKPOT_RATE: 0.0,        // 0% Jackpot
    SCATTER_RATE: 1.0,        // 100% Scatter
    BONUS_RATE: 0.0,          // 0% Bonus Dollar
    REGULAR_WIN_RATE: 0.0     // 0% Regular Win
};
```

#### 4. **Testing Regular Line Win (100%)**
```javascript
const TESTING_CONFIG = {
    OVERALL_WIN_RATE: 1.0,    // 100% menang
    JACKPOT_RATE: 0.0,        // 0% Jackpot
    SCATTER_RATE: 0.0,        // 0% Scatter
    BONUS_RATE: 0.0,          // 0% Bonus Dollar
    REGULAR_WIN_RATE: 1.0     // 100% Regular Win
};
```

### ⚠️ **PENTING: Aturan Konfigurasi**

1. **Total Rate harus = 1.0** (100%)
   ```javascript
   JACKPOT_RATE + SCATTER_RATE + BONUS_RATE + REGULAR_WIN_RATE = 1.0
   ```

2. **Contoh Konfigurasi Campuran:**
   ```javascript
   const TESTING_CONFIG = {
       OVERALL_WIN_RATE: 1.0,    // 100% menang
       JACKPOT_RATE: 0.2,        // 20% Jackpot
       SCATTER_RATE: 0.3,        // 30% Scatter
       BONUS_RATE: 0.3,          // 30% Bonus Dollar
       REGULAR_WIN_RATE: 0.2     // 20% Regular Win
   };
   ```

### 🔄 Cara Kembali ke Mode Production

Untuk kembali ke pengaturan normal, ubah:

```javascript
const TESTING_MODE = false;  // Set ke false untuk mode production
```

### 🎯 Fitur yang Bisa Di-Test

#### **Bonus Koin Dollar ($)**
- **Cara Menang:** 3 koin dollar di baris tengah
- **Hadiah:** 3 Free Spins gratis
- **Testing:** Set `BONUS_RATE: 1.0`

#### **Free Spins System**
- **Indikator:** Muncul di UI dengan animasi pulse hijau
- **Logika:** Tidak mengurangi balance
- **Tracking:** Menghitung sisa free spins

#### **Animasi & Efek Visual**
- **Coin Rain:** 50 koin jatuh saat menang
- **Prize Popup:** Menampilkan jumlah hadiah
- **Bonus Alert:** Popup khusus untuk bonus dollar
- **Win Animation:** Efek "WIN!" untuk jackpot

### 🚀 Langkah Testing

1. **Edit `server.js`** - Ubah konfigurasi testing
2. **Restart Server** - `node server.js`
3. **Buka Browser** - `http://localhost:3000`
4. **Klik Auto Spin** - Test fitur yang diinginkan
5. **Observasi** - Periksa animasi, free spins, dll

### 📊 Monitoring Testing

- **Console Log:** Cek `freeSpinsRemaining` di browser console
- **UI Indicator:** Lihat "Free Spins: X" di interface
- **Balance:** Monitor perubahan balance
- **Messages:** Perhatikan pesan kemenangan

### 🎮 Tips Testing

1. **Test Free Spins:** Pastikan balance tidak berkurang saat free spins
2. **Test Bonus Alert:** Cek popup "BONUS! 3 Free Spins!"
3. **Test Animasi:** Verifikasi coin rain dan prize popup
4. **Test Counter:** Pastikan free spins counter berkurang dengan benar
5. **Test Reset:** Cek apakah free spins habis setelah 3 kali

---

**Happy Testing! 🎰✨** 