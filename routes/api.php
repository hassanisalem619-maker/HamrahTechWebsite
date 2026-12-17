
<?php

use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\MediaController;
use App\Http\Controllers\Admin\PageController;
use App\Http\Controllers\Admin\TranslationController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Admin\WebsiteSettingController;
use App\Http\Controllers\Api\ContactSubmissionController;
use App\Http\Controllers\AuthController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Public Website API
|--------------------------------------------------------------------------
*/

Route::get('/pages', [PageController::class, 'publicIndex'])
    ->name('api.pages.index');

Route::get('/pages/{slug}', [PageController::class, 'publicShow'])
    ->name('api.pages.show');

Route::get('/translations', [TranslationController::class, 'publicIndex'])
    ->name('api.translations.index');

Route::get('/settings', [WebsiteSettingController::class, 'publicIndex'])
    ->name('api.settings.index');

Route::post('/contact', [ContactSubmissionController::class, 'store'])
    ->middleware('throttle:5,1')
    ->name('api.contact.store');

/*
|--------------------------------------------------------------------------
| Authentication API
|--------------------------------------------------------------------------
*/

Route::post('/login', [AuthController::class, 'apiLogin'])
    ->middleware('throttle:5,1')
    ->name('api.login');

Route::post('/logout', [AuthController::class, 'apiLogout'])
    ->middleware('auth:sanctum')
    ->name('api.logout');

Route::middleware('auth:sanctum')->group(function () {

    Route::get('/user', function (Request $request) {
        return response()->json([
            'user' => $request->user()->load('roles'),
        ]);
    })->name('api.user');

});

/*
|--------------------------------------------------------------------------
| Admin API
|--------------------------------------------------------------------------
*/

Route::middleware([
    'auth:sanctum',
    'role:admin,super_admin',
])->prefix('admin')->name('api.admin.')->group(function () {

    // Dashboard summary
    Route::get('/dashboard', [DashboardController::class, 'index'])
        ->name('dashboard');

    // User management
    Route::apiResource('users', UserController::class)
        ->parameters(['users' => 'id']);

    // Page management
    Route::apiResource('pages', PageController::class)
        ->parameters(['pages' => 'id']);

    // Media management
    Route::get('/media', [MediaController::class, 'index'])
        ->name('media.index');

    Route::post('/media', [MediaController::class, 'store'])
        ->name('media.store');

    Route::post('/media/upload', [MediaController::class, 'upload'])
        ->name('media.upload');

    Route::get('/media/{id}', [MediaController::class, 'show'])
        ->name('media.show');

    Route::put('/media/{id}', [MediaController::class, 'update'])
        ->name('media.update');

    Route::delete('/media/{id}', [MediaController::class, 'destroy'])
        ->name('media.destroy');

    // Translation management
    Route::get('/translations', [TranslationController::class, 'index'])
        ->name('translations.index');

    Route::post('/translations', [TranslationController::class, 'store'])
        ->name('translations.store');

    Route::put('/translations/bulk', [TranslationController::class, 'bulkUpdate'])
        ->name('translations.bulk');

    Route::get('/translations/{id}', [TranslationController::class, 'show'])
        ->name('translations.show');

    Route::put('/translations/{id}', [TranslationController::class, 'update'])
        ->name('translations.update');

    Route::delete('/translations/{id}', [TranslationController::class, 'destroy'])
        ->name('translations.destroy');

    // Website settings
    Route::get('/settings', [WebsiteSettingController::class, 'index'])
        ->name('settings.index');

    Route::post('/settings', [WebsiteSettingController::class, 'store'])
        ->name('settings.store');

    Route::put('/settings/bulk', [WebsiteSettingController::class, 'bulkUpdate'])
        ->name('settings.bulk');

    Route::get('/settings/{id}', [WebsiteSettingController::class, 'show'])
        ->name('settings.show');

    Route::put('/settings/{id}', [WebsiteSettingController::class, 'update'])
        ->name('settings.update');

    Route::delete('/settings/{id}', [WebsiteSettingController::class, 'destroy'])
        ->name('settings.destroy');

});

// Super administrator only
Route::middleware([
    'auth:sanctum',
    'role:super_admin',
])->prefix('admin')->name('api.admin.')->group(function () {

    Route::put('/users/{id}/role', [UserController::class, 'updateRole'])
        ->name('users.role');

});
