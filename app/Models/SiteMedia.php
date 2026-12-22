<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SiteMedia extends Model
{
    protected $fillable = [
        'name',
        'original_name',
        'path',
        'disk',
        'mime_type',
        'size',
        'alt_text',
        'collection',
        'is_active',
    ];

    protected function casts(): array
    {
        return [
            'size' => 'integer',
            'is_active' => 'boolean',
        ];
    }
}
