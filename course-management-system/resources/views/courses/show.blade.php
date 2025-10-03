<x-app-layout>
    <x-slot name="header">
        <div class="flex justify-between items-center">
            <h2 class="font-semibold text-xl text-gray-800 leading-tight">
                {{ $course->title }}
            </h2>
            @auth
                @if(auth()->user()->isAdmin())
                    <div class="flex space-x-2">
                        <a href="{{ route('courses.edit', $course) }}" class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                            Edit Kursus
                        </a>
                        <form action="{{ route('courses.destroy', $course) }}" method="POST" class="inline" onsubmit="return confirm('Yakin ingin menghapus kursus ini?')">
                            @csrf
                            @method('DELETE')
                            <button type="submit" class="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">
                                Hapus
                            </button>
                        </form>
                    </div>
                @endif
            @endauth
        </div>
    </x-slot>

    <div class="py-12">
        <div class="max-w-7xl mx-auto sm:px-6 lg:px-8">
            @if(session('success'))
                <div class="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
                    {{ session('success') }}
                </div>
            @endif

            @if(session('error'))
                <div class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                    {{ session('error') }}
                </div>
            @endif

            <div class="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                <div class="p-6">
                    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <!-- Main Content -->
                        <div class="lg:col-span-2">
                            <div class="mb-6">
                                <h1 class="text-3xl font-bold text-gray-900 mb-4">{{ $course->title }}</h1>
                                <p class="text-gray-600 text-lg leading-relaxed">{{ $course->description }}</p>
                            </div>

                            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                                <div class="bg-gray-50 p-4 rounded-lg">
                                    <div class="flex items-center">
                                        <svg class="w-6 h-6 text-blue-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                        </svg>
                                        <div>
                                            <p class="text-sm text-gray-500">Durasi</p>
                                            <p class="font-semibold">{{ $course->duration }} jam</p>
                                        </div>
                                    </div>
                                </div>

                                <div class="bg-gray-50 p-4 rounded-lg">
                                    <div class="flex items-center">
                                        <svg class="w-6 h-6 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                        </svg>
                                        <div>
                                            <p class="text-sm text-gray-500">Level</p>
                                            <p class="font-semibold capitalize">{{ $course->level }}</p>
                                        </div>
                                    </div>
                                </div>

                                <div class="bg-gray-50 p-4 rounded-lg">
                                    <div class="flex items-center">
                                        <svg class="w-6 h-6 text-purple-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                                        </svg>
                                        <div>
                                            <p class="text-sm text-gray-500">Status</p>
                                            <p class="font-semibold">{{ $course->is_active ? 'Aktif' : 'Tidak Aktif' }}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Sidebar -->
                        <div class="lg:col-span-1">
                            <div class="bg-gray-50 p-6 rounded-lg sticky top-4">
                                <div class="text-center mb-6">
                                    <div class="text-3xl font-bold text-green-600 mb-2">
                                        Rp {{ number_format($course->price, 0, ',', '.') }}
                                    </div>
                                    <p class="text-gray-500">Harga Kursus</p>
                                </div>

                                @auth
                                    @if(!auth()->user()->isAdmin())
                                        @if($isEnrolled)
                                            <div class="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded mb-4">
                                                Anda sudah terdaftar di kursus ini!
                                            </div>
                                        @else
                                            <button type="button" id="openEnrollModal" class="w-full bg-green-500 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg text-lg">
                                                Daftar Sekarang
                                            </button>
                                            <!-- Modal -->
                                            <div id="enroll-modal" class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50 hidden">
                                                <div class="bg-white rounded-lg shadow-lg w-full max-w-md p-6 relative">
                                                    <button type="button" id="closeEnrollModal" class="absolute top-2 right-2 text-gray-400 hover:text-gray-600 text-2xl">&times;</button>
                                                    <h3 class="text-xl font-bold mb-4">Konfirmasi Pendaftaran Kursus</h3>
                                                    <form action="{{ route('enrollments.store', $course) }}" method="POST" onsubmit="return confirm('Apakah Anda yakin membeli kursus ini?')">
                                                        @csrf
                                                        <div class="mb-4">
                                                            <label for="email" class="block text-gray-700">Email</label>
                                                            <input type="email" id="email" name="email" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm" value="{{ old('email', auth()->user()->email) }}" required>
                                                        </div>
                                                        <div class="mb-4">
                                                            <label for="whatsapp" class="block text-gray-700">Nomor WhatsApp</label>
                                                            <input type="text" id="whatsapp" name="whatsapp" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm" value="{{ old('whatsapp') }}" required placeholder="08xxxxxxxxxx">
                                                        </div>
                                                        <div class="mb-4 text-sm text-gray-600">
                                                            Apakah Anda yakin membeli kursus ini?
                                                        </div>
                                                        <div class="flex justify-end space-x-2">
                                                            <button type="button" id="cancelEnrollModal" class="bg-gray-400 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded">Batal</button>
                                                            <button type="submit" class="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">Konfirmasi</button>
                                                        </div>
                                                    </form>
                                                </div>
                                            </div>
                                            <script>
                                                document.getElementById('openEnrollModal').onclick = function() {
                                                    document.getElementById('enroll-modal').classList.remove('hidden');
                                                };
                                                document.getElementById('closeEnrollModal').onclick = function() {
                                                    document.getElementById('enroll-modal').classList.add('hidden');
                                                };
                                                document.getElementById('cancelEnrollModal').onclick = function() {
                                                    document.getElementById('enroll-modal').classList.add('hidden');
                                                };
                                            </script>
                                        @endif
                                    @endif
                                @else
                                    <a href="{{ route('login') }}" class="block w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg text-lg text-center">
                                        Login untuk Daftar
                                    </a>
                                @endauth

                                <div class="mt-6 pt-6 border-t border-gray-200">
                                    <h3 class="font-semibold text-gray-900 mb-3">Informasi Kursus</h3>
                                    <ul class="space-y-2 text-sm text-gray-600">
                                        <li class="flex items-center">
                                            <svg class="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                                            </svg>
                                            Akses seumur hidup
                                        </li>
                                        <li class="flex items-center">
                                            <svg class="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                                            </svg>
                                            Sertifikat penyelesaian
                                        </li>
                                        <li class="flex items-center">
                                            <svg class="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                                            </svg>
                                            Dukungan mentor
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="mt-6">
                <a href="{{ route('courses.index') }}" class="text-blue-600 hover:text-blue-800 font-medium">
                    ← Kembali ke Daftar Kursus
                </a>
            </div>
        </div>
    </div>
</x-app-layout> 