<?php

namespace App\\Http\\Controllers\\Admin;

use App\\Http\\Controllers\\Controller;
use App\\Models\\Media;
use App\\Models\\Page;

class DashboardController extends Controller
{
    public function index()
    {
        return response()->json([
            'success' => true,
            'data' => [
                'publishedPages' => Page::where('is_published', true)->count(),
                'mediaItems' => Media::count(),
                'pendingChanges' => Page::where('is_published', false)->count(),
                'recentActivity' => [],
            ],
        ]);
    }
}
