<?php

namespace Tests\Feature;

use App\Models\Page;
use App\Models\Role;
use App\Models\Translation;
use App\Models\User;
use Database\Seeders\PageSeeder;
use Database\Seeders\SiteTranslationSeeder;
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

    public function test_site_seeders_publish_pages_and_preserve_translation_edits(): void
    {
        $this->seed([PageSeeder::class, SiteTranslationSeeder::class]);

        $this->getJson('/api/pages')
            ->assertOk()
            ->assertJsonFragment(['slug' => 'contact']);

        $this->assertDatabaseHas('translations', [
            'locale' => 'en',
            'group' => 'site',
            'key' => 'servicesPage.servicesList.0.name',
            'value' => 'Brand Identity & Graphics',
        ]);
        $this->assertDatabaseHas('translations', [
            'locale' => 'fa',
            'group' => 'site',
            'key' => 'galleryPage.products.0.title',
            'value' => 'پورتال سازمانی FinVista SaaS',
        ]);
        $this->assertDatabaseHas('translations', [
            'locale' => 'en',
            'group' => 'site',
            'key' => 'footer.termsOfService',
            'value' => 'Terms of Service',
        ]);
        $this->assertDatabaseMissing('translations', [
            'locale' => 'en',
            'group' => 'site',
            'key' => 'galleryPage.products.0.img',
        ]);

        $this->getJson('/api/translations?locale=en')
            ->assertOk()
            ->assertJsonFragment([
                'servicesPage.servicesList.0.name' => 'Brand Identity & Graphics',
            ]);

        $translation = Translation::where('locale', 'fa')
            ->where('group', 'site')
            ->where('key', 'nav.home')
            ->firstOrFail();

        $translation->update(['value' => 'منوی سفارشی']);
        $this->seed(SiteTranslationSeeder::class);

        $this->assertDatabaseHas('translations', [
            'locale' => 'fa',
            'group' => 'site',
            'key' => 'nav.home',
            'value' => 'منوی سفارشی',
        ]);
    }

    public function test_contact_submissions_are_validated_and_saved(): void
    {
        $this->postJson('/api/contact', [
            'name' => 'Site visitor',
            'email' => 'visitor@example.com',
            'phone' => '+1 555 0100',
            'service' => 'web',
            'message' => 'I would like to discuss a website project.',
            'subscribe_newsletter' => true,
        ])
            ->assertCreated()
            ->assertJsonPath('success', true);

        $this->assertDatabaseHas('contact_submissions', [
            'email' => 'visitor@example.com',
            'service' => 'web',
            'subscribe_newsletter' => true,
        ]);

        $this->postJson('/api/contact', [
            'name' => 'Site visitor',
            'email' => 'not-an-email',
            'message' => 'A request with an invalid email.',
        ])->assertUnprocessable();
    }

    public function test_marketing_and_admin_paths_serve_the_spa(): void
    {
        foreach (['/', '/about', '/services', '/faqs', '/contact', '/admin', '/admin/content', '/login'] as $path) {
            $this->get($path)
                ->assertOk()
                ->assertSee('id="app"', false);
        }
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
