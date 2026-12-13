<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\SitePage;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class SitePageController extends Controller
{
    // List all pages for administrators.
    public function index()
    {
        $pages = SitePage::latest()->get();

        return response()->json([
            'success' => true,
            'data' => $pages,
        ]);
    }

    // Create a new page.
    public function store(Request $request)
    {
        $validated = $request->validate([
            'slug' => ['required', 'string', 'max:255', 'unique:site_pages,slug'],
            'title' => ['nullable', 'string', 'max:255'],
            'content' => ['nullable', 'array'],
            'image_path' => ['nullable', 'string', 'max:2048'],
            'status' => ['nullable', Rule::in(['draft', 'published'])],
        ]);

        $validated['status'] = $validated['status'] ?? 'draft';

        if ($validated['status'] === 'published') {
            $validated['published_at'] = now();
        }

        $page = SitePage::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Page created successfully.',
            'data' => $page,
        ], 201);
    }

    // Show one page.
    public function show(SitePage $sitePage)
    {
        return response()->json([
            'success' => true,
            'data' => $sitePage,
        ]);
    }

    // Update a page.
    public function update(Request $request, SitePage $sitePage)
    {
        $validated = $request->validate([
            'slug' => [
                'sometimes',
                'required',
                'string',
                'max:255',
                Rule::unique('site_pages', 'slug')->ignore($sitePage->id),
            ],
            'title' => ['sometimes', 'nullable', 'string', 'max:255'],
            'content' => ['sometimes', 'nullable', 'array'],
            'image_path' => ['sometimes', 'nullable', 'string', 'max:2048'],
            'status' => ['sometimes', Rule::in(['draft', 'published'])],
        ]);

        if (
            isset($validated['status']) &&
            $validated['status'] === 'published' &&
            $sitePage->published_at === null
        ) {
            $validated['published_at'] = now();
        }

        if (
            isset($validated['status']) &&
            $validated['status'] === 'draft'
        ) {
            $validated['published_at'] = null;
        }

        $sitePage->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Page updated successfully.',
            'data' => $sitePage->fresh(),
        ]);
    }

    // Publish a page.
    public function publish(SitePage $sitePage)
    {
        $sitePage->update([
            'status' => 'published',
            'published_at' => $sitePage->published_at ?? now(),
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Page published successfully.',
            'data' => $sitePage->fresh(),
        ]);
    }

    // Delete a page.
    public function destroy(SitePage $sitePage)
    {
        $sitePage->delete();

        return response()->json([
            'success' => true,
            'message' => 'Page deleted successfully.',
        ]);
    }

    // List published pages for the public website.
    public function publicIndex()
    {
        $pages = SitePage::where('status', 'published')
            ->latest()
            ->get();

        return response()->json([
            'success' => true,
            'data' => $pages,
        ]);
    }

    // Show a published page by slug.
    public function publicShow(string $slug)
    {
        $page = SitePage::where('slug', $slug)
            ->where('status', 'published')
            ->firstOrFail();

        return response()->json([
            'success' => true,
            'data' => $page,
        ]);
    }
}
