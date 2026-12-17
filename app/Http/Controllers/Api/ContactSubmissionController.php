<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ContactSubmission;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ContactSubmissionController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'max:50'],
            'service' => ['nullable', 'string', 'max:100'],
            'message' => ['required', 'string', 'max:5000'],
            'subscribe_newsletter' => ['sometimes', 'boolean'],
        ]);

        ContactSubmission::create([
            ...$validated,
            'subscribe_newsletter' => $validated['subscribe_newsletter'] ?? false,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Your inquiry has been received.',
        ], 201);
    }
}
