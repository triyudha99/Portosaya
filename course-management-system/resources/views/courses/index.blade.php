<x-app-layout>
    <x-slot name="header">
        <div class="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
                <h2 class="font-extrabold text-3xl bg-gradient-to-r from-blue-600 to-indigo-600 text-transparent bg-clip-text drop-shadow">
                    {{ __('Daftar Kursus') }}
                </h2>
                <p class="text-gray-500 text-base mt-1">Pilih kursus favoritmu dan mulai belajar hari ini 🚀</p>
            </div>
            @auth
                @if(auth()->user()->isAdmin())
                    <a href="{{ route('courses.create') }}" class="bg-gradient-to-r from-green-400 to-blue-500 hover:from-blue-500 hover:to-green-400 text-white font-bold py-2 px-6 rounded-lg shadow-lg flex items-center gap-2 transition-all">
                        <i class="fas fa-plus"></i> Tambah Kursus
                    </a>
                @endif
            @endauth
        </div>
    </x-slot>

    <div class="py-12">
        <div class="max-w-7xl mx-auto sm:px-6 lg:px-8">
            @if(session('success'))
                <div class="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
                    <strong>Berhasil!</strong> {{ session('success') }}
                </div>
            @endif
            @if(session('error'))
                <div class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                    <strong>Gagal!</strong> {{ session('error') }}
                </div>
            @endif

            <div>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    @foreach($courses as $course)
                        <div class="course-card bg-gradient-to-br from-white via-blue-50 to-indigo-50 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 rounded-2xl overflow-hidden border border-gray-100 group" style="position: relative; z-index: 1;">
                            @if($course->image)
                                <img src="{{ asset('storage/'.$course->image) }}" alt="Gambar Kursus" class="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300" style="pointer-events: none;">
                            @endif
                            <div class="p-6 flex flex-col h-full" style="position: relative; z-index: 2;">
                                <div class="flex justify-between items-start mb-3">
                                    <h3 class="text-xl font-bold text-gray-800 group-hover:text-blue-700 transition-colors">{{ $course->title }}</h3>
                                    @auth
                                        @if(auth()->user()->isAdmin())
                                            <div class="flex space-x-2">
                                                <a href="{{ route('courses.edit', $course) }}" class="text-blue-600 hover:text-blue-800">
                                                    <i class="fas fa-edit"></i>
                                                </a>
                                                <form action="{{ route('courses.destroy', $course) }}" method="POST" class="inline" onsubmit="return confirm('Yakin ingin menghapus kursus ini?')">
                                                    @csrf
                                                    @method('DELETE')
                                                    <button type="submit" class="text-red-600 hover:text-red-800">
                                                        <i class="fas fa-trash-alt"></i>
                                                    </button>
                                                </form>
                                            </div>
                                        @endif
                                    @endauth
                                </div>
                                <p class="text-gray-600 text-sm mb-4 line-clamp-3">{{ Str::limit($course->description, 120) }}</p>
                                <div class="flex items-center justify-between mb-4">
                                    <div class="flex items-center space-x-3 text-sm">
                                        <span class="flex items-center text-gray-500">
                                            <i class="fas fa-clock mr-1"></i> {{ $course->duration }} jam
                                        </span>
                                        @php
                                            $levelColors = [
                                                'Beginner' => 'bg-green-100 text-green-700',
                                                'Intermediate' => 'bg-yellow-100 text-yellow-700',
                                                'Advanced' => 'bg-purple-100 text-purple-700',
                                            ];
                                            $level = ucfirst($course->level);
                                        @endphp
                                        <span class="px-2 py-1 rounded-full text-xs font-semibold {{ $levelColors[$level] ?? 'bg-gray-100 text-gray-700' }}">
                                            {{ $level }}
                                        </span>
                                    </div>
                                    <div class="text-lg font-bold">
                                        <span class="bg-gradient-to-r from-green-400 to-blue-400 text-white px-3 py-1 rounded-lg shadow">
                                            Rp {{ number_format($course->price, 0, ',', '.') }}
                                        </span>
                                    </div>
                                </div>
                                <div class="flex flex-col space-y-2 mt-auto pt-2">
                                
                                    
                                    
                                    
                                    <!-- Debug info -->
                                    <div class="text-xs text-gray-500">
                                        Course ID: {{ $course->id }} | 
                                        Auth: {{ auth()->check() ? 'YES' : 'NO' }} | 
                                        Admin: {{ auth()->check() && auth()->user()->isAdmin() ? 'YES' : 'NO' }}
                                    </div>
                                </div>
                            </div>
                        </div>
                    @endforeach
                </div>
                <!-- Modal -->
                <div id="enrollmentModal" class="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-40" style="display: none;">
                    <div class="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
                        <h2 class="text-lg font-bold mb-4">Konfirmasi Pendaftaran Kursus</h2>
                        <form id="enrollmentForm" method="POST" onsubmit="return confirm('Apakah Anda yakin ingin membeli kursus ini?')">
                            @csrf
                            <div class="mb-4">
                                <label class="block text-gray-700">Email</label>
                                <input type="email" name="email" id="modalEmail" class="w-full border rounded px-3 py-2 mt-1" required>
                            </div>
                            <div class="mb-4">
                                <label class="block text-gray-700">WhatsApp</label>
                                <input type="text" name="whatsapp" id="modalWhatsapp" class="w-full border rounded px-3 py-2 mt-1" required placeholder="08xxxxxxxxxx">
                            </div>
                            <div class="flex justify-end space-x-2">
                                <button type="button" onclick="closeEnrollmentModal()" class="bg-gray-400 hover:bg-gray-600 text-white px-4 py-2 rounded">Batal</button>
                                <button type="submit" class="bg-gradient-to-r from-green-500 to-blue-500 hover:from-blue-600 hover:to-green-600 text-white px-4 py-2 rounded font-bold flex items-center gap-1">
                                    <i class="fas fa-check-circle"></i> Konfirmasi & Daftar
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            <div class="mt-10 flex justify-center">
                {{ $courses->links() }}
            </div>
        </div>
    </div>

    @push('scripts')
    <style>
        /* Ensure clickable elements are not blocked */
        .course-card button, .course-card a {
            pointer-events: auto !important;
            position: relative !important;
            z-index: 20 !important;
        }
        .course-card {
            position: relative !important;
            z-index: 1 !important;
        }
        .course-card img {
            pointer-events: none !important;
        }
        .course-card .p-6 {
            position: relative !important;
            z-index: 2 !important;
        }
        /* Remove any overlay that might block clicks */
        .course-card::before {
            display: none !important;
        }
        .course-card::after {
            display: none !important;
        }
    </style>
    <script>
        // Test JavaScript loading
        console.log('JavaScript loaded successfully!');
        alert('JavaScript is working!');
        
        function openEnrollmentModal(courseId, email) {
            console.log('Opening modal for course:', courseId, 'with email:', email);
            const modal = document.getElementById('enrollmentModal');
            const form = document.getElementById('enrollmentForm');
            const emailInput = document.getElementById('modalEmail');
            const whatsappInput = document.getElementById('modalWhatsapp');
            
            if (modal && form && emailInput && whatsappInput) {
                modal.style.display = 'flex';
                form.action = '/courses/' + courseId + '/enroll';
                emailInput.value = email;
                whatsappInput.value = '';
                console.log('Modal opened successfully');
            } else {
                console.error('Modal elements not found');
                alert('Modal elements not found!');
            }
        }

        function closeEnrollmentModal() {
            console.log('Closing modal');
            const modal = document.getElementById('enrollmentModal');
            if (modal) {
                modal.style.display = 'none';
            }
        }

        // Close modal when clicking outside
        document.addEventListener('DOMContentLoaded', function() {
            console.log('DOM Content Loaded');
            const modal = document.getElementById('enrollmentModal');
            if (modal) {
                modal.addEventListener('click', function(e) {
                    if (e.target === this) {
                        closeEnrollmentModal();
                    }
                });
            }
            
            // Test button clicks
            const buttons = document.querySelectorAll('.course-card button');
            const links = document.querySelectorAll('.course-card a');
            
            console.log('Found buttons:', buttons.length);
            console.log('Found links:', links.length);
            
            buttons.forEach((button, index) => {
                console.log('Button', index, ':', button);
                button.addEventListener('click', function(e) {
                    console.log('Button clicked via event listener!', e.target);
                    e.preventDefault();
                    e.stopPropagation();
                });
            });
            
            links.forEach((link, index) => {
                console.log('Link', index, ':', link);
                link.addEventListener('click', function(e) {
                    console.log('Link clicked via event listener!', e.target);
                    e.preventDefault();
                    e.stopPropagation();
                });
            });
        });
    </script>
    @endpush
</x-app-layout> 
                                        @php

                                            $levelColors = [

                                                'Beginner' => 'bg-green-100 text-green-700',

                                                'Intermediate' => 'bg-yellow-100 text-yellow-700',

                                                'Advanced' => 'bg-purple-100 text-purple-700',

                                            ];

                                            $level = ucfirst($course->level);

                                        @endphp

                                        <span class="px-2 py-1 rounded-full text-xs font-semibold {{ $levelColors[$level] ?? 'bg-gray-100 text-gray-700' }}">

                                            {{ $level }}

                                        </span>

                                    </div>

                                    <div class="text-lg font-bold">

                                        <span class="bg-gradient-to-r from-green-400 to-blue-400 text-white px-3 py-1 rounded-lg shadow">

                                            Rp {{ number_format($course->price, 0, ',', '.') }}

                                        </span>

                                    </div>

                                </div>

                                <div class="flex justify-between items-center mt-auto pt-2">

                                    <a href="{{ route('courses.show', $course) }}" class="text-blue-600 hover:text-indigo-700 font-semibold flex items-center gap-1 transition-colors">

                                        <i class="fas fa-info-circle"></i> Lihat Detail

                                    </a>

                                    @auth

                                        @if(!auth()->user()->isAdmin())

                                            <button @click="selectedCourse = {{ $course->id }}; showModal = true; email = '{{ auth()->user()->email ?? '' }}'; whatsapp = ''" class="bg-gradient-to-r from-green-500 to-blue-500 hover:from-blue-600 hover:to-green-600 text-white font-bold py-2 px-4 rounded-lg text-sm flex items-center gap-1 shadow transition-all">

                                                <i class="fas fa-sign-in-alt"></i> Daftar Kursus

                                            </button>

                                        @endif

                                    @endauth

                                </div>

                            </div>

                        </div>

                    @endforeach

                </div>

                <!-- Modal -->

                <div x-show="showModal" class="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-40" style="display: none;">

                    <div class="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">

                        <h2 class="text-lg font-bold mb-4">Konfirmasi Pendaftaran Kursus</h2>

                        <form method="POST" :action="'/courses/' + selectedCourse + '/enroll'" @submit="if(!confirm('Apakah Anda yakin ingin membeli kursus ini?')){ $event.preventDefault(); }">

                            @csrf

                            <div class="mb-4">

                                <label class="block text-gray-700">Email</label>

                                <input type="email" name="email" x-model="email" class="w-full border rounded px-3 py-2 mt-1" required>

                            </div>

                            <div class="mb-4">

                                <label class="block text-gray-700">WhatsApp</label>

                                <input type="text" name="whatsapp" x-model="whatsapp" class="w-full border rounded px-3 py-2 mt-1" required placeholder="08xxxxxxxxxx">

                            </div>

                            <div class="flex justify-end space-x-2">

                                <button type="button" @click="showModal = false" class="bg-gray-400 hover:bg-gray-600 text-white px-4 py-2 rounded">Batal</button>

                                <button type="submit" class="bg-gradient-to-r from-green-500 to-blue-500 hover:from-blue-600 hover:to-green-600 text-white px-4 py-2 rounded font-bold flex items-center gap-1">

                                    <i class="fas fa-check-circle"></i> Konfirmasi & Daftar

                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            </div>



            <div class="mt-10 flex justify-center">

                {{ $courses->links() }}

            </div>

        </div>

    </div>

</x-app-layout> 