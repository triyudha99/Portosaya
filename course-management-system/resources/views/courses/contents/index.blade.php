<x-app-layout>
<div class="container mx-auto py-8" x-data="{ showModal: false }">
    <h2 class="text-2xl font-bold mb-4">Kelola Isi Kursus: {{ $course->title }}</h2>
    @if(session('success'))
        <div class="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
            {{ session('success') }}
        </div>
    @endif
    <button @click="showModal = true" class="bg-blue-500 hover:bg-blue-700 text-white px-4 py-2 rounded mb-4 inline-block">Tambah Materi</button>
    <!-- Modal Form Tambah Materi -->
    <div x-show="showModal" class="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-40" style="display: none;">
        <div class="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
            <h3 class="text-lg font-bold mb-4">Tambah Materi</h3>
            <form method="POST" action="{{ route('courses.contents.store', $course) }}">
                @csrf
                <div class="mb-4">
                    <label class="block">Judul Materi</label>
                    <input type="text" name="title" class="w-full border rounded px-3 py-2 mt-1" required>
                </div>
                <div class="mb-4">
                    <label class="block">Isi Materi</label>
                    <textarea name="content" class="w-full border rounded px-3 py-2 mt-1" rows="6" required></textarea>
                </div>
                <div class="mb-4">
                    <label class="block">Urutan</label>
                    <input type="number" name="order" class="w-full border rounded px-3 py-2 mt-1" value="0">
                </div>
                <div class="flex justify-end space-x-2">
                    <button type="button" @click="showModal = false" class="bg-gray-400 hover:bg-gray-600 text-white px-4 py-2 rounded">Batal</button>
                    <button type="submit" class="bg-blue-500 hover:bg-blue-700 text-white px-4 py-2 rounded">Simpan</button>
                </div>
            </form>
        </div>
    </div>
    <table class="min-w-full bg-white mt-4">
        <thead>
            <tr>
                <th class="py-2 px-4 border-b">Urutan</th>
                <th class="py-2 px-4 border-b">Judul</th>
                <th class="py-2 px-4 border-b">Isi (preview)</th>
                <th class="py-2 px-4 border-b">Aksi</th>
            </tr>
        </thead>
        <tbody>
            @foreach($contents as $content)
            <tr>
                <td class="py-2 px-4 border-b">{{ $content->order }}</td>
                <td class="py-2 px-4 border-b">{{ $content->title }}</td>
                <td class="py-2 px-4 border-b">{{ Str::limit(strip_tags($content->content), 50) }}</td>
                <td class="py-2 px-4 border-b">
                    <a href="{{ route('courses.contents.edit', [$course, $content]) }}" class="text-blue-600 hover:underline mr-2">Edit</a>
                    <form action="{{ route('courses.contents.destroy', [$course, $content]) }}" method="POST" class="inline" onsubmit="return confirm('Yakin hapus materi?')">
                        @csrf
                        @method('DELETE')
                        <button type="submit" class="text-red-600 hover:underline">Hapus</button>
                    </form>
                </td>
            </tr>
            @endforeach
        </tbody>
    </table>
</div>
</x-app-layout> 