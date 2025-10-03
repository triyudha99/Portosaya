<x-app-layout>
<div class="container mx-auto py-8">
    <h2 class="text-2xl font-bold mb-4">Materi Kursus: {{ $course->title }}</h2>
    @if($contents->isEmpty())
        <div class="text-gray-500">Belum ada materi untuk kursus ini.</div>
    @else
        <div class="space-y-4">
            @foreach($contents as $content)
                <div class="bg-white rounded shadow p-4">
                    <div class="font-semibold mb-2">{{ $content->order }}. {{ $content->title }}</div>
                    <div class="prose max-w-none">{!! nl2br(e($content->content)) !!}</div>
                </div>
            @endforeach
        </div>
    @endif
</div>
</x-app-layout> 