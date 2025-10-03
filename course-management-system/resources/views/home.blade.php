<x-app-layout>
    <!-- Hero Section -->
    <section id="home" class="relative overflow-hidden">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div class="grid lg:grid-cols-2 gap-12 items-center">
                <div class="space-y-8">
                    <div class="space-y-4">
                        <h1 class="text-5xl lg:text-6xl font-bold text-gray-800 leading-tight">
                            Selamat Datang di Platform 
                            <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                                Belajar Online
                            </span> 
                            Anda!
                        </h1>
                        <p class="text-xl text-gray-600 leading-relaxed">
                            Tingkatkan skill Anda di dunia teknologi bersama kami. Mulai dari dasar hingga level profesional, semua kursus disusun untuk membantu Anda mahir lebih cepat!
                        </p>
                    </div>
                    
                    <div class="flex flex-col sm:flex-row gap-4">
                        <a href="{{ route('courses.index') }}" class="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-indigo-600 hover:to-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center justify-center">
                            <i class="fas fa-rocket mr-2"></i>
                            Mulai Perjalanan Belajar
                        </a>
                    </div>

                    <div class="flex items-center space-x-8 pt-4">
                        <div class="flex items-center space-x-2">
                            <div class="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                            <span class="text-sm text-gray-600">10,000+ Siswa Aktif</span>
                        </div>
                        <div class="flex items-center space-x-2">
                            <div class="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                            <span class="text-sm text-gray-600">50+ Kursus Premium</span>
                        </div>
                    </div>
                </div>

                <div class="relative">
                    <div class="relative z-10">
                        <div class="bg-gradient-to-br from-blue-600/20 to-indigo-600/20 rounded-3xl p-8 backdrop-blur-sm">
                            <div class="bg-white rounded-2xl p-8 shadow-2xl flex flex-col items-center text-center relative overflow-hidden">
                                <div class="absolute inset-0 pointer-events-none" style="background: rgba(255,255,255,0.50);"></div>
                                <div class="relative z-10 w-full flex flex-col items-center">
                                    <h3 class="font-bold text-2xl text-black mb-2 mt-2">Daftar Sekarang & Dapatkan Diskon 20%!</h3>
                                    <div class="mb-4"></div>
                                    <div class="mb-4">
                                        <span class="inline-block bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-lg font-semibold text-lg animate-pulse">
                                            Kode Promo: <span class="font-bold">BELAJAR20</span>
                                        </span>
                                    </div>
                                    <div class="mb-6">
                                        <span class="block text-gray-500 text-sm mb-1">Sisa waktu promo:</span>
                                        <span id="countdown" class="text-3xl font-bold text-blue-600 tracking-widest">04:00:00</span>
                                    </div>
                                    <a href="{{ route('courses.index') }}" class="bg-blue-600 hover:bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold text-lg shadow-lg transition-all duration-300 transform hover:scale-105">
                                        Daftar Sekarang
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <!-- Floating elements -->
                    <div class="absolute -top-4 -right-4 w-20 h-20 bg-yellow-400/20 rounded-full animate-bounce"></div>
                    <div class="absolute -bottom-4 -left-4 w-16 h-16 bg-blue-600/20 rounded-full animate-pulse"></div>
                </div>
            </div>
        </div>
    </section>

    <!-- Courses Section -->
    <section id="courses" class="py-20 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <h2 class="text-4xl font-bold text-gray-800 mb-4">
                    🚀 Mulai Perjalanan Belajar Anda Sekarang!
                </h2>
                <p class="text-xl text-gray-600 max-w-3xl mx-auto">
                    Temukan kursus terbaik sesuai minat dan kebutuhan Anda:
                </p>
            </div>

            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <!-- Course Card 1 -->
                <div class="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden">
                    <div class="bg-gradient-to-r from-red-500 to-pink-500 p-6">
                        <div class="text-4xl mb-4">🔥</div>
                        <h3 class="text-xl font-bold text-white mb-2">Laravel untuk Pemula</h3>
                        <p class="text-red-100">Cocok untuk Anda yang ingin membangun aplikasi web modern dari nol.</p>
                    </div>
                    <div class="p-6">
                        <div class="flex items-center justify-between mb-4">
                            <span class="text-2xl font-bold text-blue-600">Rp 299.000</span>
                            <span class="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">Bestseller</span>
                        </div>
                        <ul class="space-y-2 text-gray-600 mb-6">
                            <li class="flex items-center"><i class="fas fa-check text-green-500 mr-2"></i>12 modul lengkap</li>
                            <li class="flex items-center"><i class="fas fa-check text-green-500 mr-2"></i>Proyek real-world</li>
                            <li class="flex items-center"><i class="fas fa-check text-green-500 mr-2"></i>Sertifikat resmi</li>
                        </ul>
                        <a href="{{ route('courses.index') }}" class="w-full bg-blue-600 hover:bg-indigo-600 text-white py-3 rounded-xl font-semibold transition-colors block text-center">
                            Mulai Belajar
                        </a>
                    </div>
                </div>

                <!-- Course Card 2 -->
                <div class="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden">
                    <div class="bg-gradient-to-r from-blue-500 to-purple-500 p-6">
                        <div class="text-4xl mb-4">⚙️</div>
                        <h3 class="text-xl font-bold text-white mb-2">Vue.js Advanced</h3>
                        <p class="text-blue-100">Kuasai Vuex, Vue Router, dan tingkatkan kemampuan frontend Anda.</p>
                    </div>
                    <div class="p-6">
                        <div class="flex items-center justify-between mb-4">
                            <span class="text-2xl font-bold text-blue-600">Rp 399.000</span>
                            <span class="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">Advanced</span>
                        </div>
                        <ul class="space-y-2 text-gray-600 mb-6">
                            <li class="flex items-center"><i class="fas fa-check text-green-500 mr-2"></i>15 modul advanced</li>
                            <li class="flex items-center"><i class="fas fa-check text-green-500 mr-2"></i>State management</li>
                            <li class="flex items-center"><i class="fas fa-check text-green-500 mr-2"></i>Best practices</li>
                        </ul>
                        <a href="{{ route('courses.index') }}" class="w-full bg-blue-600 hover:bg-indigo-600 text-white py-3 rounded-xl font-semibold transition-colors block text-center">
                            Mulai Belajar
                        </a>
                    </div>
                </div>

                <!-- Course Card 3 -->
                <div class="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden">
                    <div class="bg-gradient-to-r from-green-500 to-teal-500 p-6">
                        <div class="text-4xl mb-4">💼</div>
                        <h3 class="text-xl font-bold text-white mb-2">Full Stack Development</h3>
                        <p class="text-green-100">Menjadi developer andalan dengan menguasai backend dan frontend sekaligus.</p>
                    </div>
                    <div class="p-6">
                        <div class="flex items-center justify-between mb-4">
                            <span class="text-2xl font-bold text-blue-600">Rp 599.000</span>
                            <span class="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">Complete</span>
                        </div>
                        <ul class="space-y-2 text-gray-600 mb-6">
                            <li class="flex items-center"><i class="fas fa-check text-green-500 mr-2"></i>20+ modul lengkap</li>
                            <li class="flex items-center"><i class="fas fa-check text-green-500 mr-2"></i>Full-stack project</li>
                            <li class="flex items-center"><i class="fas fa-check text-green-500 mr-2"></i>Career guidance</li>
                        </ul>
                        <a href="{{ route('courses.index') }}" class="w-full bg-blue-600 hover:bg-indigo-600 text-white py-3 rounded-xl font-semibold transition-colors block text-center">
                            Mulai Belajar
                        </a>
                    </div>
                </div>

                <!-- Course Card 4 -->
                <div class="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden">
                    <div class="bg-gradient-to-r from-purple-500 to-indigo-500 p-6">
                        <div class="text-4xl mb-4">🧠</div>
                        <h3 class="text-xl font-bold text-white mb-2">Database Design</h3>
                        <p class="text-purple-100">Bangun fondasi sistem yang efisien dan scalable.</p>
                    </div>
                    <div class="p-6">
                        <div class="flex items-center justify-between mb-4">
                            <span class="text-2xl font-bold text-blue-600">Rp 249.000</span>
                            <span class="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">Foundation</span>
                        </div>
                        <ul class="space-y-2 text-gray-600 mb-6">
                            <li class="flex items-center"><i class="fas fa-check text-green-500 mr-2"></i>10 modul database</li>
                            <li class="flex items-center"><i class="fas fa-check text-green-500 mr-2"></i>Optimization tips</li>
                            <li class="flex items-center"><i class="fas fa-check text-green-500 mr-2"></i>Real case studies</li>
                        </ul>
                        <a href="{{ route('courses.index') }}" class="w-full bg-blue-600 hover:bg-indigo-600 text-white py-3 rounded-xl font-semibold transition-colors block text-center">
                            Mulai Belajar
                        </a>
                    </div>
                </div>

                <!-- Course Card 5 -->
                <div class="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden">
                    <div class="bg-gradient-to-r from-orange-500 to-red-500 p-6">
                        <div class="text-4xl mb-4">🧩</div>
                        <h3 class="text-xl font-bold text-white mb-2">Golang Dasar</h3>
                        <p class="text-orange-100">Mulai petualangan Anda dengan bahasa yang cepat dan ringan untuk backend.</p>
                    </div>
                    <div class="p-6">
                        <div class="flex items-center justify-between mb-4">
                            <span class="text-2xl font-bold text-blue-600">Rp 199.000</span>
                            <span class="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">Beginner</span>
                        </div>
                        <ul class="space-y-2 text-gray-600 mb-6">
                            <li class="flex items-center"><i class="fas fa-check text-green-500 mr-2"></i>8 modul dasar</li>
                            <li class="flex items-center"><i class="fas fa-check text-green-500 mr-2"></i>Concurrency basics</li>
                            <li class="flex items-center"><i class="fas fa-check text-green-500 mr-2"></i>Web API building</li>
                        </ul>
                        <a href="{{ route('courses.index') }}" class="w-full bg-blue-600 hover:bg-indigo-600 text-white py-3 rounded-xl font-semibold transition-colors block text-center">
                            Mulai Belajar
                        </a>
                    </div>
                </div>

                <!-- Course Card 6 - Special Offer -->
                <div class="group bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden relative">
                    <div class="absolute top-4 right-4 bg-yellow-400 text-white px-3 py-1 rounded-full text-sm font-bold">
                        BUNDLE
                    </div>
                    <div class="p-6 text-white">
                        <div class="text-4xl mb-4">🎁</div>
                        <h3 class="text-xl font-bold mb-2">All Access Pass</h3>
                        <p class="text-blue-100 mb-4">Akses semua kursus dengan harga spesial!</p>
                        <div class="mb-4">
                            <span class="text-3xl font-bold">Rp 999.000</span>
                            <span class="text-blue-200 line-through ml-2">Rp 1.745.000</span>
                        </div>
                        <ul class="space-y-2 text-blue-100 mb-6">
                            <li class="flex items-center"><i class="fas fa-check mr-2"></i>Semua kursus</li>
                            <li class="flex items-center"><i class="fas fa-check mr-2"></i>Akses seumur hidup</li>
                            <li class="flex items-center"><i class="fas fa-check mr-2"></i>Update gratis</li>
                        </ul>
                        <a href="{{ route('courses.index') }}" class="w-full bg-white text-blue-600 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors block text-center">
                            Dapatkan Sekarang
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Features Section -->
    <section id="features" class="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <h2 class="text-4xl font-bold text-gray-800 mb-4">
                    💡 Kenapa Belajar di Sini?
                </h2>
                <p class="text-xl text-gray-600 max-w-3xl mx-auto">
                    Kami menyediakan pengalaman belajar terbaik dengan fitur-fitur unggulan
                </p>
            </div>

            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                    <div class="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mb-6">
                        <i class="fas fa-sync-alt text-white text-2xl"></i>
                    </div>
                    <h3 class="text-xl font-bold text-gray-800 mb-4">Materi Up-to-Date</h3>
                    <p class="text-gray-600">Konten selalu diperbarui sesuai perkembangan teknologi terbaru</p>
                </div>

                <div class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                    <div class="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center mb-6">
                        <i class="fas fa-infinity text-white text-2xl"></i>
                    </div>
                    <h3 class="text-xl font-bold text-gray-800 mb-4">Akses Seumur Hidup</h3>
                    <p class="text-gray-600">Belajar tanpa batas waktu, akses materi kapan saja Anda inginkan</p>
                </div>

                <div class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                    <div class="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6">
                        <i class="fas fa-mobile-alt text-white text-2xl"></i>
                    </div>
                    <h3 class="text-xl font-bold text-gray-800 mb-4">Belajar Fleksibel</h3>
                    <p class="text-gray-600">Belajar kapan saja, di mana saja dengan device apapun</p>
                </div>

                <div class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                    <div class="w-16 h-16 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center mb-6">
                        <i class="fas fa-certificate text-white text-2xl"></i>
                    </div>
                    <h3 class="text-xl font-bold text-gray-800 mb-4">Sertifikat Resmi</h3>
                    <p class="text-gray-600">Dapatkan sertifikat setelah lulus untuk meningkatkan CV Anda</p>
                </div>

                <div class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                    <div class="w-16 h-16 bg-gradient-to-r from-red-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6">
                        <i class="fas fa-users text-white text-2xl"></i>
                    </div>
                    <h3 class="text-xl font-bold text-gray-800 mb-4">Komunitas Aktif</h3>
                    <p class="text-gray-600">Bergabung dengan komunitas developer dan dapatkan support mentor</p>
                </div>

                <div class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                    <div class="w-16 h-16 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6">
                        <i class="fas fa-headset text-white text-2xl"></i>
                    </div>
                    <h3 class="text-xl font-bold text-gray-800 mb-4">Support 24/7</h3>
                    <p class="text-gray-600">Tim support kami siap membantu Anda kapan saja</p>
                </div>
            </div>
        </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 class="text-4xl font-bold text-white mb-6">
                📈 Siap Naik Level?
            </h2>
            <p class="text-xl text-blue-100 mb-8">
                Mulailah dengan kursus pertama Anda hari ini.
            </p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="{{ route('courses.index') }}" class="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center justify-center">
                    <i class="fas fa-arrow-right mr-2"></i>
                    Daftar Kursus
                </a>
            </div>
            <p class="text-blue-200 mt-6">
                ➡️ Klik "Daftar Kursus" dan wujudkan karier impian Anda sekarang!
            </p>
        </div>
    </section>

    @push('scripts')
    <script>
        // Countdown timer dengan reset otomatis
        let countdownInterval;
        let remainingTime = 4 * 60 * 60; // 4 jam dalam detik (14400 detik)
        
        function updateCountdown() {
            const hours = Math.floor(remainingTime / 3600);
            const minutes = Math.floor((remainingTime % 3600) / 60);
            const seconds = remainingTime % 60;
            
            const countdownElement = document.getElementById('countdown');
            if (countdownElement) {
                countdownElement.textContent = 
                    `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            }
            
            // Jika countdown mencapai 0, reset ke 4 jam lagi
            if (remainingTime <= 0) {
                remainingTime = 4 * 60 * 60; // Reset ke 4 jam
            } else {
                remainingTime--; // Kurangi 1 detik
            }
        }
        
        // Mulai countdown timer
        function startCountdown() {
            // Hapus interval yang ada jika ada
            if (countdownInterval) {
                clearInterval(countdownInterval);
            }
            
            // Update countdown setiap detik
            countdownInterval = setInterval(updateCountdown, 1000);
        updateCountdown(); // Initial call
        }
        
        // Mulai countdown ketika halaman dimuat
        document.addEventListener('DOMContentLoaded', function() {
            startCountdown();
        });
        
        // Pastikan countdown berjalan meskipun halaman sudah dimuat
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', startCountdown);
        } else {
            startCountdown();
        }
    </script>
    @endpush
</x-app-layout> 