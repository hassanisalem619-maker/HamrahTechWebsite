<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Media;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class MediaController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Media::query();

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('alt_text', 'like', "%{$search}%")
                    ->orWhere('title', 'like', "%{$search}%");
            });
        }

        if ($request->filled('folder')) {
            $query->where('folder', $request->input('folder'));
        }

        $media = $query->latest()->paginate(
            min((int) $request->input('per_page', 24), 100)
        );

        return response()->json([
            'success' => true,
            'message' => 'Media retrieved successfully.',
            'data' => $media,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'file' => ['required', 'file', 'mimes:jpg,jpeg,png,webp,gif', 'max:10240'],
            'alt_text' => ['nullable', 'string', 'max:255'],
            'title' => ['nullable', 'string', 'max:255'],
            'folder' => ['nullable', 'string', 'max:100', 'regex:/^[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_-]+)*$/'],
        ]);

        $file = $request->file('file');
        $folder = trim($request->input('folder', 'uploads'), '/');
        $filename = Str::uuid().'.'.$file->getClientOriginalExtension();
        $path = $file->storeAs($folder, $filename, 'public');

        if (! $path) {
            return response()->json([
                'success' => false,
                'message' => 'Image upload failed.',
            ], 500);
        }

        [$width, $height] = $this->imageDimensions($file);

        $media = Media::create([
            'name' => $file->getClientOriginalName(),
            'disk' => 'public',
            'path' => $path,
            'url' => Storage::disk('public')->url($path),
            'mime_type' => $file->getMimeType(),
            'size' => $file->getSize(),
            'width' => $width,
            'height' => $height,
            'alt_text' => $request->input('alt_text'),
            'title' => $request->input('title'),
            'folder' => $folder,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Media uploaded successfully.',
            'data' => $media,
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $media = Media::findOrFail($id);

        return response()->json([
            'success' => true,
            'message' => 'Media retrieved successfully.',
            'data' => $media,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $media = Media::findOrFail($id);
        $validated = $request->validate([
            'alt_text' => ['sometimes', 'nullable', 'string', 'max:255'],
            'title' => ['sometimes', 'nullable', 'string', 'max:255'],
            'name' => ['sometimes', 'required', 'string', 'max:255'],
        ]);
        $media->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Media updated successfully.',
            'data' => $media->fresh(),
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $media = Media::findOrFail($id);

        if ($media->disk === 'public') {
            Storage::disk('public')->delete($media->path);
        } else {
            Storage::disk($media->disk)->delete($media->path);
        }

        $media->delete();

        return response()->json([
            'success' => true,
            'message' => 'Media deleted successfully.',
        ]);
    }

    public function upload(Request $request)
    {
        return $this->store($request);
    }

    private function imageDimensions(UploadedFile $file): array
    {
        $dimensions = @getimagesize($file->getRealPath());

        return $dimensions ? [$dimensions[0], $dimensions[1]] : [null, null];
    }
}
