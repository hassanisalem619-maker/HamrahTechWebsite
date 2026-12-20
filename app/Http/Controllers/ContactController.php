<?php

namespace App\Http\Controllers;

use App\Models\ContactMessage;
use App\Models\WebsiteSetting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Throwable;

class ContactController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'message' => ['required', 'string', 'max:5000'],
            'newsletter' => ['sometimes', 'boolean'],
        ]);

        $contactMessage = ContactMessage::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'message' => $validated['message'],
            'newsletter' => $validated['newsletter'] ?? false,
        ]);

        $recipient = WebsiteSetting::where('key', 'contact_email')->value('value');

        if (is_string($recipient) && filter_var($recipient, FILTER_VALIDATE_EMAIL)) {
            try {
                Mail::raw(
                    "New contact request from {$validated['name']} ({$validated['email']})\\n\\n{$validated['message']}\\n\\nNewsletter subscription: ".(($validated['newsletter'] ?? false) ? 'Yes' : 'No'),
                    function ($mail) use ($recipient, $validated) {
                        $mail->to($recipient)
                            ->replyTo($validated['email'], $validated['name'])
                            ->subject('New contact request - Hamrah Tech');
                    }
                );
            } catch (Throwable $exception) {
                report($exception);
            }
        }

        return response()->json([
            'success' => true,
            'message' => 'Your message has been received successfully.',
            'data' => [
                'id' => $contactMessage->id,
            ],
        ], 201);
    }
}
