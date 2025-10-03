<?php

namespace App\Http\Controllers;

use App\Models\Course;
use App\Models\Enrollment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class EnrollmentController extends Controller
{
    // Hapus function __construct()

    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $enrollments = Auth::user()->enrollments()->with('course')->paginate(10);
        return view('enrollments.index', compact('enrollments'));
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request, Course $course)
    {
        // Check if user is already enrolled
        $existingEnrollment = $course->enrollments()
            ->where('user_id', Auth::id())
            ->first();

        if ($existingEnrollment) {
            return redirect()->route('courses.show', $course)
                ->with('error', 'Anda sudah terdaftar di kursus ini!');
        }

        $validated = $request->validate([
            'email' => 'required|email',
            'whatsapp' => 'required|string',
        ]);

        // Create enrollment
        $course->enrollments()->create([
            'user_id' => Auth::id(),
            'status' => 'pending',
            'email' => $validated['email'],
            'whatsapp' => $validated['whatsapp'],
        ]);

        return redirect()->route('courses.show', $course)
            ->with('success', 'Berhasil mendaftar ke kursus!');
    }

    /**
     * Display the specified resource.
     */
    public function show(Enrollment $enrollment)
    {
        // Ensure user can only view their own enrollment
        if ($enrollment->user_id !== Auth::id() && !Auth::user()->isAdmin()) {
            abort(403);
        }

        return view('enrollments.show', compact('enrollment'));
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Enrollment $enrollment)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Enrollment $enrollment)
    {
        // Only admin can update enrollment status
        if (!Auth::user()->isAdmin()) {
            abort(403);
        }

        $validated = $request->validate([
            'status' => 'required|in:pending,approved,completed,cancelled',
        ]);

        $enrollment->update($validated);

        return redirect()->back()->with('success', 'Status enrollment berhasil diperbarui!');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Enrollment $enrollment)
    {
        // User can only cancel their own enrollment, admin can delete any
        if ($enrollment->user_id !== Auth::id() && !Auth::user()->isAdmin()) {
            abort(403);
        }

        $enrollment->delete();

        return redirect()->route('enrollments.index')
            ->with('success', 'Enrollment berhasil dibatalkan!');
    }

    // Untuk admin: lihat semua data masuk
    public function adminIndex()
    {
        $enrollments = Enrollment::with(['user', 'course'])->orderByDesc('enrolled_at')->paginate(15);
        return view('admin.enrollments.index', compact('enrollments'));
    }

    // Untuk admin: update status enrollment
    public function updateStatus(Request $request, Enrollment $enrollment)
    {
        $request->validate([
            'status' => 'required|in:pending,approved,completed,cancelled',
        ]);
        $enrollment->status = $request->status;
        $enrollment->save();
        return redirect()->route('admin.enrollments')->with('success', 'Status enrollment berhasil diubah!');
    }

    // Statistik untuk admin: jumlah pengguna per kursus & kursus terlaris
    public function adminStats()
    {
        // Ambil semua kursus beserta jumlah enrollments yang sudah di-approve
        $courses = \App\Models\Course::withCount(['enrollments' => function ($query) {
            $query->where('status', 'approved');
        }])->get();

        // Kursus terlaris (jumlah enrollments terbanyak)
        $topCourse = $courses->sortByDesc('enrollments_count')->first();

        return view('admin.stats.index', compact('courses', 'topCourse'));
    }
}
