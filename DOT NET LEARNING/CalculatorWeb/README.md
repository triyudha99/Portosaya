# CalculatorWeb - Aplikasi Kalkulator Web

Aplikasi kalkulator web sederhana yang dibuat menggunakan ASP.NET Core Razor Pages. Aplikasi ini menyediakan operasi matematika dasar dengan antarmuka web yang user-friendly.

## Fitur

- ✅ **Operasi Penjumlahan** (+)
- ✅ **Operasi Pengurangan** (-)
- ✅ **Operasi Perkalian** (×)
- ✅ **Operasi Pembagian** (÷)
- ✅ **Validasi Input** - Memastikan input yang valid
- ✅ **Validasi Pembagian dengan Nol** - Mencegah error pembagian dengan nol
- ✅ **Antarmuka Web** - Tampilan yang responsif dengan Bootstrap
- ✅ **Error Handling** - Penanganan error yang baik
- ✅ **Model Binding** - Otomatis mapping form data ke C# properties

## Cara Menjalankan

1. Pastikan .NET 9.0 SDK sudah terinstall di komputer Anda
2. Buka terminal/command prompt
3. Navigasi ke direktori project:
   ```bash
   cd CalculatorWeb
   ```
4. Jalankan aplikasi:
   ```bash
   dotnet run
   ```
5. Buka browser dan kunjungi: `http://localhost:5000` atau port yang ditampilkan di terminal

## Struktur Project dan File-File Utama

```
CalculatorWeb/
├── Program.cs                    # Entry point aplikasi
├── CalculatorWeb.csproj          # Konfigurasi project
├── appsettings.json             # Konfigurasi aplikasi
├── Pages/
│   ├── Index.cshtml             # Halaman utama (UI)
│   ├── Index.cshtml.cs          # Logic backend halaman utama
│   └── Shared/
│       └── _Layout.cshtml       # Template layout HTML
└── wwwroot/                     # File statis (CSS, JS, gambar)
```

## Penjelasan Lengkap Urutan Kerja Aplikasi

### 1. Startup (Program.cs)

**Yang terjadi saat aplikasi dimulai:**

```csharp
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddRazorPages();  // Registrasi Razor Pages
var app = builder.Build();
```

1. **WebApplication.CreateBuilder()** - Membuat builder untuk konfigurasi aplikasi
2. **AddRazorPages()** - Mendaftarkan layanan Razor Pages ke dependency injection
3. **builder.Build()** - Membangun aplikasi web

**Middleware Pipeline:**
```csharp
app.UseHttpsRedirection();    // Redirect HTTP ke HTTPS
app.UseRouting();            // Setup routing
app.UseAuthorization();      // Setup authorization
app.MapRazorPages();         // Map Razor Pages ke routing
```

### 2. Urutan Kerja Saat User Mengunjungi Halaman

#### A. Request Pertama (GET Request)
1. **Browser** mengirim request ke `http://localhost:5000/`
2. **Routing** mengarahkan ke halaman Index (default)
3. **Index.cshtml.cs** - Method `OnGet()` dipanggil
4. **Index.cshtml** - Render halaman HTML

#### B. Proses Render Halaman

**1. Layout Template (_Layout.cshtml)**
```html
<!DOCTYPE html>
<html>
<head>
    <title>@ViewData["Title"] - CalculatorWeb</title>
    <link rel="stylesheet" href="~/lib/bootstrap/dist/css/bootstrap.min.css" />
</head>
<body>
    <header>...</header>
    <div class="container">
        <main>@RenderBody()</main>  <!-- Konten halaman dimasukkan di sini -->
    </div>
    <footer>...</footer>
</body>
</html>
```

**2. Konten Halaman (Index.cshtml)**
```html
@page
@model IndexModel
@{
    ViewData["Title"] = "Kalkulator Web";  // Judul halaman
}
<div class="container mt-5">
    <h2>Kalkulator Sederhana</h2>
    <form method="post">  <!-- Form untuk input -->
        <!-- Input fields -->
    </form>
</div>
```

### 3. Urutan Kerja Saat User Mengisi Form dan Submit

#### A. User Mengisi Form
1. User memasukkan **Angka Pertama**
2. User memasukkan **Angka Kedua**  
3. User memilih **Operasi** (tambah/kurang/kali/bagi)
4. User klik tombol **"Hitung"**

#### B. POST Request Diproses

**1. Form Data Dikirim**
```html
<form method="post">
    <input asp-for="Number1" />     <!-- Data dikirim sebagai Number1 -->
    <input asp-for="Number2" />     <!-- Data dikirim sebagai Number2 -->
    <select asp-for="Operation" />  <!-- Data dikirim sebagai Operation -->
</form>
```

**2. Model Binding (Index.cshtml.cs)**
```csharp
[BindProperty]
public double? Number1 { get; set; }    // Data form otomatis di-bind ke property ini
[BindProperty] 
public double? Number2 { get; set; }
[BindProperty]
public string? Operation { get; set; }
```

**3. Method OnPost() Dipanggil**
```csharp
public void OnPost()
{
    // 1. Validasi Input
    if (Number1 == null || Number2 == null || string.IsNullOrEmpty(Operation))
    {
        ErrorMessage = "Input tidak boleh kosong.";
        return;
    }
    
    // 2. Proses Perhitungan
    switch (Operation)
    {
        case "add": Result = Number1 + Number2; break;
        case "sub": Result = Number1 - Number2; break;
        case "mul": Result = Number1 * Number2; break;
        case "div": 
            if (Number2 == 0) throw new DivideByZeroException();
            Result = Number1 / Number2; 
            break;
    }
}
```

### 4. Urutan Kerja Saat Hasil Ditampilkan

#### A. Halaman Di-render Ulang
1. **Index.cshtml.cs** - Property `Result` dan `ErrorMessage` sudah terisi
2. **Index.cshtml** - Render ulang dengan data baru

#### B. Tampilan Hasil
```html
@if (Model.Result != null)
{
    <div class="alert alert-success">
        <strong>Hasil:</strong> @Model.Result
    </div>
}
@if (!string.IsNullOrEmpty(Model.ErrorMessage))
{
    <div class="alert alert-danger">
        <strong>Error:</strong> @Model.ErrorMessage
    </div>
}
```

### 5. Alur Lengkap dalam Diagram

```
1. User Buka Browser
   ↓
2. Request GET ke http://localhost:5000/
   ↓
3. Program.cs → Routing → Index.cshtml.cs.OnGet()
   ↓
4. Index.cshtml di-render dengan _Layout.cshtml
   ↓
5. User Lihat Form Kalkulator
   ↓
6. User Isi Form & Submit
   ↓
7. Request POST ke http://localhost:5000/
   ↓
8. Index.cshtml.cs.OnPost() dipanggil
   ↓
9. Model Binding (form data → properties)
   ↓
10. Validasi & Perhitungan
    ↓
11. Property Result/ErrorMessage diisi
    ↓
12. Index.cshtml di-render ulang
    ↓
13. User Lihat Hasil/Error
```

## Teknologi yang Digunakan

- **ASP.NET Core 9.0** - Framework web
- **Razor Pages** - Pattern untuk halaman web
- **Bootstrap 5** - CSS framework untuk styling
- **Model Binding** - Otomatis mapping form data ke C# properties
- **Tag Helpers** - `asp-for`, `asp-page` untuk HTML generation

## Keunggulan Arsitektur Ini

1. **Separation of Concerns** - UI terpisah dari logic
2. **Model Binding** - Otomatis handling form data
3. **Validation** - Built-in validation dan error handling
4. **Responsive** - Bootstrap membuat tampilan responsive
5. **Maintainable** - Kode terstruktur dan mudah dipahami

## Cara Penggunaan

1. **Buka Aplikasi** - Jalankan `dotnet run` dan buka browser
2. **Input Angka** - Masukkan dua angka yang akan dihitung
3. **Pilih Operasi** - Pilih operasi matematika yang diinginkan
4. **Klik Hitung** - Lihat hasil perhitungan atau pesan error
5. **Ulangi** - Lakukan perhitungan lain jika diperlukan

## Contoh Penggunaan

1. Masukkan **Angka Pertama**: 10
2. Masukkan **Angka Kedua**: 5
3. Pilih **Operasi**: Penjumlahan (+)
4. Klik **Hitung**
5. Hasil: **15** akan ditampilkan dalam kotak hijau

## Error Handling

- **Input Kosong**: "Input tidak boleh kosong."
- **Pembagian dengan Nol**: "Tidak dapat membagi dengan nol!"
- **Operasi Tidak Valid**: "Operasi tidak valid."
- **Error Umum**: "Terjadi kesalahan perhitungan."

## Lisensi

Aplikasi ini dibuat untuk tujuan pembelajaran dan dapat digunakan secara bebas. 