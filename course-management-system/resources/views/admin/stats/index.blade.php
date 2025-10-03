<x-app-layout>
    <x-slot name="header">
        <h2 class="font-semibold text-xl text-gray-800 leading-tight">
            Statistik Kursus
        </h2>
    </x-slot>

    <div class="py-12">
        <div class="max-w-7xl mx-auto sm:px-6 lg:px-8">
            <div class="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                <div class="p-6 text-gray-900">
                    <h3 class="text-lg font-bold mb-4">Jumlah Pengguna per Kursus</h3>
                    <table class="min-w-full divide-y divide-gray-200 mb-8">
                        <thead>
                            <tr>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kursus</th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Jumlah Pengguna</th>
                            </tr>
                        </thead>
                        <tbody class="bg-white divide-y divide-gray-200">
                            @foreach($courses as $course)
                                <tr>
                                    <td class="px-6 py-4 whitespace-nowrap">{{ $course->title }}</td>
                                    <td class="px-6 py-4 whitespace-nowrap">{{ $course->enrollments_count }}</td>
                                </tr>
                            @endforeach
                        </tbody>
                    </table>

                    <h3 class="text-lg font-bold mb-4">Kursus Paling Laris</h3>
                    @if($topCourse)
                        <div class="p-4 bg-green-100 rounded shadow">
                            <strong>{{ $topCourse->title }}</strong><br>
                            Jumlah Pengguna: {{ $topCourse->enrollments_count }}
                        </div>
                    @else
                        <div class="text-gray-500">Belum ada data kursus terlaris.</div>
                    @endif
                </div>
            </div>
        </div>
    </div>
</x-app-layout> 