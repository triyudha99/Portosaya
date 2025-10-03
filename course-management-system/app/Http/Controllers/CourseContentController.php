<?php

namespace App\Http\Controllers;

use App\Models\Course;
use App\Models\CourseContent;
use Illuminate\Http\Request;

class CourseContentController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Course $course)
    {
        $contents = $course->contents()->orderBy('order')->get();
        return view('courses.contents.index', compact('course', 'contents'));
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(Course $course)
    {
        return view('courses.contents.create', compact('course'));
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request, Course $course)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'order' => 'nullable|integer',
        ]);
        $course->contents()->create($validated);
        return redirect()->route('courses.contents.index', $course)->with('success', 'Materi berhasil ditambahkan!');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Course $course, CourseContent $content)
    {
        return view('courses.contents.edit', compact('course', 'content'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Course $course, CourseContent $content)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'order' => 'nullable|integer',
        ]);
        $content->update($validated);
        return redirect()->route('courses.contents.index', $course)->with('success', 'Materi berhasil diupdate!');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Course $course, CourseContent $content)
    {
        $content->delete();
        return redirect()->route('courses.contents.index', $course)->with('success', 'Materi berhasil dihapus!');
    }

    /**
     * Show course contents for user.
     */
    public function showForUser(Course $course)
    {
        $contents = $course->contents()->orderBy('order')->get();
        return view('courses.contents.user', compact('course', 'contents'));
    }
}
