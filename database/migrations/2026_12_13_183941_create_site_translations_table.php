<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('site_translations', function (Blueprint $table) {
            $table->id();
            $table->string('language', 10);
            $table->string('translation_key');
            $table->longText('translation_value')->nullable();
            $table->timestamps();

            $table->unique(
                ['language', 'translation_key'],
                'site_translations_language_key_unique'
            );
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('site_translations');
    }
};
