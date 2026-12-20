<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('website_settings')) {
            return;
        }

        DB::table('website_settings')->updateOrInsert(
            ['key' => 'contact_email'],
            [
                'value' => 'hassanisalem619@gmail.com',
                'type' => 'email',
                'group' => 'contact',
                'label' => 'Contact email',
                'is_public' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ]
        );
    }

    public function down(): void
    {
        if (Schema::hasTable('website_settings')) {
            DB::table('website_settings')
                ->where('key', 'contact_email')
                ->delete();
        }
    }
};
