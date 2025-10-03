# 🎓 EduTech - Landing Page Platform Belajar Online

Landing page modern dan menarik untuk platform belajar online dengan desain yang keren menggunakan Tailwind CSS.

## ✨ Fitur Utama

### 🎨 Design Modern
- **Responsive Design**: Tampilan optimal di semua device (desktop, tablet, mobile)
- **Modern UI/UX**: Menggunakan gradient, shadow, dan animasi yang menarik
- **Tailwind CSS**: Framework CSS utility-first untuk styling yang cepat dan konsisten
- **Smooth Animations**: Hover effects, transitions, dan micro-interactions

### 📱 Sections Lengkap
1. **Navigation Bar**: Sticky navigation dengan smooth scrolling
2. **Hero Section**: Headline utama dengan CTA buttons dan progress card
3. **Courses Section**: 6 kartu kursus dengan gradient yang berbeda-beda
4. **Features Section**: 6 fitur unggulan platform
5. **CTA Section**: Call-to-action untuk konversi
6. **Footer**: Informasi kontak dan social media

### 🚀 Kursus yang Ditampilkan
- 🔥 **Laravel untuk Pemula** - Rp 299.000
- ⚙️ **Vue.js Advanced** - Rp 399.000  
- 💼 **Full Stack Development** - Rp 599.000
- 🧠 **Database Design** - Rp 249.000
- 🧩 **Golang Dasar** - Rp 199.000
- 🎁 **All Access Pass** - Rp 999.000 (Bundle)

### 💡 Fitur Platform
- ✅ Materi up-to-date
- ✅ Akses seumur hidup
- ✅ Belajar fleksibel (kapan saja, di mana saja)
- ✅ Sertifikat resmi
- ✅ Komunitas aktif & support mentor
- ✅ Support 24/7

## 🛠️ Teknologi yang Digunakan

- **HTML5**: Struktur semantic yang baik
- **Tailwind CSS**: Framework CSS utility-first
- **Font Awesome**: Icons yang menarik
- **Google Fonts**: Inter font family
- **Vanilla JavaScript**: Smooth scrolling dan scroll effects

## 📁 Struktur File

```
kursus-theme/
├── index.html          # File utama landing page
└── README.md          # Dokumentasi project
```

## 🚀 Cara Menjalankan

1. **Clone atau download** project ini
2. **Buka file `index.html`** di browser Anda
3. **Atau gunakan live server** untuk development:
   ```bash
   # Jika menggunakan VS Code
   # Install extension "Live Server" dan klik "Go Live"
   
   # Atau menggunakan Python
   python -m http.server 8000
   
   # Atau menggunakan Node.js
   npx serve .
   ```

## 🎨 Customization

### Mengubah Warna
Warna utama dapat diubah di bagian `<script>` dalam `index.html`:

```javascript
tailwind.config = {
    theme: {
        extend: {
            colors: {
                primary: '#3B82F6',    // Biru utama
                secondary: '#1E40AF',  // Biru gelap
                accent: '#F59E0B',     // Orange
                dark: '#1F2937',       // Abu-abu gelap
                light: '#F8FAFC'       // Abu-abu terang
            }
        }
    }
}
```

### Mengubah Konten
- **Teks**: Ganti semua teks sesuai kebutuhan
- **Harga**: Update harga kursus di setiap card
- **Kontak**: Ubah informasi kontak di footer
- **Social Media**: Update link social media

### Menambah Kursus
Untuk menambah kursus baru, copy template card berikut:

```html
<div class="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden">
    <div class="bg-gradient-to-r from-[COLOR1] to-[COLOR2] p-6">
        <div class="text-4xl mb-4">[EMOJI]</div>
        <h3 class="text-xl font-bold text-white mb-2">[NAMA KURSUS]</h3>
        <p class="text-[COLOR]-100">[DESKRIPSI]</p>
    </div>
    <div class="p-6">
        <div class="flex items-center justify-between mb-4">
            <span class="text-2xl font-bold text-primary">[HARGA]</span>
            <span class="bg-[COLOR]-100 text-[COLOR]-800 px-3 py-1 rounded-full text-sm font-medium">[LABEL]</span>
        </div>
        <ul class="space-y-2 text-gray-600 mb-6">
            <li class="flex items-center"><i class="fas fa-check text-green-500 mr-2"></i>[FITUR 1]</li>
            <li class="flex items-center"><i class="fas fa-check text-green-500 mr-2"></i>[FITUR 2]</li>
            <li class="flex items-center"><i class="fas fa-check text-green-500 mr-2"></i>[FITUR 3]</li>
        </ul>
        <button class="w-full bg-primary hover:bg-secondary text-white py-3 rounded-xl font-semibold transition-colors">
            Mulai Belajar
        </button>
    </div>
</div>
```

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

## 🎯 Optimasi

- **Performance**: Menggunakan CDN untuk Tailwind CSS dan Font Awesome
- **SEO**: Meta tags dan semantic HTML
- **Accessibility**: Proper heading structure dan alt texts
- **Loading**: Optimized images dan lazy loading ready

## 🔧 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

Project ini dibuat untuk tujuan pembelajaran dan dapat digunakan secara bebas.

## 🤝 Kontribusi

Silakan berkontribusi dengan:
- Melaporkan bugs
- Menyarankan fitur baru
- Membuat pull request

---

**Dibuat dengan ❤️ untuk developer Indonesia** 