<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\CourseController;
use App\Http\Controllers\EnrollmentController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CourseContentController;

Route::get('/', function () {
    return view('home');
});

Route::get('/dashboard', function () {
    return view('dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

// Course routes
Route::resource('courses', CourseController::class)
    ->where(['course' => '[0-9]+']);

// Enrollment routes
Route::middleware('auth')->group(function () {
    Route::get('/enrollments', [EnrollmentController::class, 'index'])->name('enrollments.index');
    Route::post('/courses/{course}/enroll', [EnrollmentController::class, 'store'])->name('enrollments.store');
    Route::get('/enrollments/{enrollment}', [EnrollmentController::class, 'show'])->name('enrollments.show');
    Route::patch('/enrollments/{enrollment}', [EnrollmentController::class, 'update'])->name('enrollments.update');
    Route::delete('/enrollments/{enrollment}', [EnrollmentController::class, 'destroy'])->name('enrollments.destroy');
});

// Data Masuk (enrollment) untuk admin
Route::middleware(['auth', 'admin'])->get('/admin/enrollments', [EnrollmentController::class, 'adminIndex'])->name('admin.enrollments');
Route::middleware(['auth', 'admin'])->patch('/admin/enrollments/{enrollment}/status', [EnrollmentController::class, 'updateStatus'])->name('admin.enrollments.status');

// Statistik admin: jumlah pengguna per kursus & kursus terlaris
Route::middleware(['auth', 'admin'])->get('/admin/stats', [EnrollmentController::class, 'adminStats'])->name('admin.stats');

// Admin: CRUD isi kursus
Route::middleware(['auth'])->group(function () {
    Route::resource('courses.contents', CourseContentController::class)->where(['course' => '[0-9]+']);
});

// User: akses materi kursus jika sudah di-approve
Route::get('courses/{course}/materi', [CourseContentController::class, 'showForUser'])
    ->middleware('auth')
    ->name('courses.contents.user');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
