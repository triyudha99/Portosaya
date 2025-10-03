# Aplikasi Kalkulator Sederhana

Aplikasi kalkulator sederhana yang dibuat menggunakan C# dan .NET Console App. Aplikasi ini menyediakan operasi matematika dasar dengan antarmuka yang user-friendly.

## Fitur

- ✅ **Operasi Penjumlahan** (+)
- ✅ **Operasi Pengurangan** (-)
- ✅ **Operasi Perkalian** (×)
- ✅ **Operasi Pembagian** (÷)
- ✅ **Validasi Input** - Memastikan input yang valid
- ✅ **Validasi Pembagian dengan Nol** - Mencegah error pembagian dengan nol
- ✅ **Loop Program** - Dapat melakukan multiple perhitungan
- ✅ **Error Handling** - Penanganan error yang baik
- ✅ **Kode Bersih** - Struktur kode yang mudah dibaca dan dipahami

## Cara Menjalankan

1. Pastikan .NET SDK sudah terinstall di komputer Anda
2. Buka terminal/command prompt
3. Navigasi ke direktori project:
   ```bash
   cd CalculatorApp
   ```
4. Jalankan aplikasi:
   ```bash
   dotnet run
   ```

## Cara Penggunaan

1. **Pilih Operasi**: Masukkan angka 1-4 sesuai operasi yang diinginkan
2. **Input Angka**: Masukkan dua angka yang akan dihitung
3. **Lihat Hasil**: Hasil perhitungan akan ditampilkan
4. **Lanjutkan**: Pilih 'y' untuk melakukan perhitungan lagi atau 'n' untuk keluar

## Contoh Penggunaan

```
=== APLIKASI KALKULATOR SEDERHANA ===

Pilih operasi yang ingin dilakukan:
1. Penjumlahan (+)
2. Pengurangan (-)
3. Perkalian (×)
4. Pembagian (÷)

Masukkan pilihan (1-4): 1
Masukkan angka pertama: 10
Masukkan angka kedua: 5

=== HASIL PERHITUNGAN ===
10 + 5 = 15

Apakah Anda ingin melakukan perhitungan lagi? (y/n): n

Terima kasih telah menggunakan aplikasi kalkulator!
```

## Struktur Kode

Aplikasi ini menggunakan pendekatan modular dengan method-method terpisah:

- `Main()` - Entry point dan loop utama program
- `TampilkanMenu()` - Menampilkan menu operasi
- `AmbilPilihanOperasi()` - Mengambil dan memvalidasi pilihan operasi
- `AmbilInputAngka()` - Mengambil dan memvalidasi input angka
- `LakukanPerhitungan()` - Melakukan perhitungan berdasarkan operasi
- `TampilkanHasil()` - Menampilkan hasil dengan format yang rapi
- `TanyaLanjutkan()` - Menanyakan apakah ingin melanjutkan

## Validasi

- **Input Angka**: Memastikan input adalah angka yang valid
- **Pilihan Operasi**: Memastikan pilihan adalah 1-4
- **Pembagian dengan Nol**: Mencegah error dengan pesan yang informatif

## Teknologi

- **.NET 9.0**
- **C#**
- **Console Application**

## Lisensi

Aplikasi ini dibuat untuk tujuan pembelajaran dan dapat digunakan secara bebas. n