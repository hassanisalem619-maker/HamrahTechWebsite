<?php

namespace Tests\Feature;

use App\Models\Page;
use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class AdminContentApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_public_page_endpoints_return_published_content(): void
    {
        Page::create([
            'slug' => 'about',
            'title' => 'About Us',
            'content' => 'Company information',
            'is_published' => true,
            'published_at' => now(),
        ]);

        $this->getJson('/api/pages')
            ->assertOk()
            ->assertJsonPath('data.0.slug', 'about');

        $this->getJson('/api/pages/about')
            ->assertOk()
            ->assertJsonPath('data.title', 'About Us');
    }

    public function test_admin_can_create_update_and_delete_a_page(): void
    {
        $this->actingAsAdmin();

        $created = $this->postJson('/api/admin/pages', [
            'title' => 'Services',
            'content' => 'Our services',
            'is_published' => true,
        ]);

        $created->assertCreated()
            ->assertJsonPath('data.slug', 'services');

        $pageId = $created->json('data.id');

        $this->putJson("/api/admin/pages/{$pageId}", [
            'title' => 'Updated Services',
            'sort_order' => 3,
        ])
            ->assertOk()
            ->assertJsonPath('data.title', 'Updated Services');

        $this->deleteJson("/api/admin/pages/{$pageId}")
            ->assertOk();

        $this->assertDatabaseMissing('pages', ['id' => $pageId]);
    }

    public function test_translations_and_settings_support_bulk_updates(): void
    {
        $this->actingAsAdmin();

        $this->putJson('/api/admin/translations/bulk', [
            'translations' => [
                [
                    'locale' => 'en',
                    'group' => 'navigation',
                    'key' => 'home',
                    'value' => 'Home',
                ],
                [
                    'locale' => 'fa',
                    'group' => 'navigation',
                    'key' => 'home',
                    'value' => 'خانه',
                ],
            ],
        ])->assertOk();

        $this->putJson('/api/admin/settings/bulk', [
            'settings' => [
                [
                    'key' => 'site_name',
                    'value' => 'HamrahTech',
                    'type' => 'text',
                ],
                [
                    'key' => 'maintenance_mode',
                    'value' => true,
                    'type' => 'boolean',
                ],
            ],
        ])->assertOk();

        $this->getJson('/api/translations?locale=en')
            ->assertOk()
            ->assertJsonPath('data.navigation.home', 'Home');

        $this->getJson('/api/translations?locale=prs')
            ->assertOk()
            ->assertJsonPath('data.navigation.home', 'خانه');

        $this->getJson('/api/admin/dashboard')
            ->assertOk()
            ->assertJsonStructure([
                'data' => ['publishedPages', 'mediaItems', 'pendingChanges', 'recentActivity'],
            ]);

        $this->getJson('/api/settings')
            ->assertOk()
            ->assertJsonPath('data.site_name', 'HamrahTech')
            ->assertJsonPath('data.maintenance_mode', true);
    }

    private function actingAsAdmin(): void
    {
        $role = Role::create([
            'name' => 'Super Admin',
            'slug' => 'super_admin',
        ]);

        $user = User::factory()->create();
        $user->roles()->attach($role);

        Sanctum::actingAs($user);
    }
}
