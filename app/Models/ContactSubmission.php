<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ContactSubmission extends Model
{
    protected $fillable = [
        'name',
        'email',
        'phone',
        'service',
        'message',
        'subscribe_newsletter',
    ];

    protected function casts(): array
    {
        return [
            'subscribe_newsletter' => 'boolean',
        ];
    }
}
