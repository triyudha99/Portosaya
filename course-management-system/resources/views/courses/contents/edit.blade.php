<x-app-layout>
<div class="container mx-auto py-8">
    <h2 class="text-2xl font-bold mb-4">Edit Materi: {{ $content->title }}</h2>
    <form method="POST" action="{{ route('courses.contents.update', [$course, $content]) }}">
        @csrf
        @method('PUT')
        <div class="mb-4">
            <label class="block">Judul Materi</label>
            <input type="text" name="title" class="w-full border rounded px-3 py-2 mt-1" required value="{{ old('title', $content->title) }}">
            @error('title')<div class="text-red-500 text-sm">{{ $message }}</div>@enderror
        </div>
        <div class="mb-4">
            <label class="block">Isi Materi</label>
            <textarea name="content" class="w-full border rounded px-3 py-2 mt-1" rows="6" required>{{ old('content', $content->content) }}</textarea>
            @error('content')<div class="text-red-500 text-sm">{{ $message }}</div>@enderror
        </div>
        <div class="mb-4">
            <label class="block">Urutan</label>
            <input type="number" name="order" class="w-full border rounded px-3 py-2 mt-1" value="{{ old('order', $content->order) }}">
            @error('order')<div class="text-red-500 text-sm">{{ $message }}</div>@enderror
        </div>
        <div class="flex justify-end">
            <a href="{{ route('courses.contents.index', $course) }}" class="bg-gray-400 hover:bg-gray-600 text-white px-4 py-2 rounded mr-2">Batal</a>
            <button type="submit" class="bg-blue-500 hover:bg-blue-700 text-white px-4 py-2 rounded">Update</button>
        </div>
    </form>
</div>
</x-app-layout> 