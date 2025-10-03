<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Course;

class CourseSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Course::create([
            'title' => 'Laravel untuk Pemula',
            'description' => 'Belajar Laravel dari dasar hingga mahir. Kursus ini akan mengajarkan Anda semua konsep penting Laravel termasuk routing, controller, model, migration, dan authentication.',
            'image' => 'courses/9p540f2j5f7g2pCbdkhlcSII6lfAfmjJbx2VTxjv.png',
            'price' => 299000,
            'duration' => 20,
            'level' => 'beginner',
            'is_active' => true,
        ]);

        Course::create([
            'title' => 'Vue.js Advanced',
            'description' => 'Kursus lanjutan Vue.js untuk developer yang sudah familiar dengan dasar-dasar Vue.js. Mempelajari Vuex, Vue Router, dan best practices.',
            'image' => 'courses/scgLtBXSSwdA2IGX6VPXglkycP9i4hCxCbflJXLm.png',
            'price' => 399000,
            'duration' => 25,
            'level' => 'intermediate',
            'is_active' => true,
        ]);

        Course::create([
            'title' => 'Full Stack Development',
            'description' => 'Kursus lengkap untuk menjadi Full Stack Developer. Mempelajari Laravel, Vue.js, dan deployment ke production.',
            'image' => 'courses/Wm7dnn2qSSAtU62KCBsRYatB2PEdCaW42AlqrThN.jpg',
            'price' => 599000,
            'duration' => 40,
            'level' => 'advanced',
            'is_active' => true,
        ]);

        Course::create([
            'title' => 'Database Design',
            'description' => 'Belajar merancang database yang efisien dan scalable. Mempelajari normalisasi, indexing, dan optimization.',
            'image' => 'courses/23rPs8w4kyKVGFgUjBXlOLAMlD8gXv4xBvhy3WUd.png',
            'price' => 199000,
            'duration' => 15,
            'level' => 'beginner',
            'is_active' => true,
        ]);
    }
}
