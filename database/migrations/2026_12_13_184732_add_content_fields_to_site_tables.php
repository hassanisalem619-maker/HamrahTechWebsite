
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('site_pages', function (Blueprint $table) {
            if (!Schema::hasColumn('site_pages', 'page_key')) {
                $table->string('page_key')->nullable()->unique();
            }
        });

        Schema::table('site_media', function (Blueprint $table) {
            if (!Schema::hasColumn('site_media', 'media_key')) {
                $table->string('media_key')->nullable()->unique();
            }
        });

        Schema::table('site_settings', function (Blueprint $table) {
            if (!Schema::hasColumn('site_settings', 'setting_type')) {
                $table->string('setting_type', 50)->default('text');
            }
        });
    }

    public function down(): void
    {
        Schema::table('site_pages', function (Blueprint $table) {
            if (Schema::hasColumn('site_pages', 'page_key')) {
                $table->dropUnique(['page_key']);
                $table->dropColumn('page_key');
            }
        });

        Schema::table('site_media', function (Blueprint $table) {
            if (Schema::hasColumn('site_media', 'media_key')) {
                $table->dropUnique(['media_key']);
                $table->dropColumn('media_key');
            }
        });

        Schema::table('site_settings', function (Blueprint $table) {
            if (Schema::hasColumn('site_settings', 'setting_type')) {
                $table->dropColumn('setting_type');
            }
        });
    }
};
