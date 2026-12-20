<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ApiAuthenticationTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->withHeaders([
            'Origin' => 'http://127.0.0.1:5173',
            'Referer' => 'http://127.0.0.1:5173/',
        ]);
    }

    public function test_api_login_authenticates_the_user_for_the_current_session(): void
    {
        $user = User::factory()->create([
            'email' => 'api-admin@example.com',
            'password' => 'password',
            'is_active' => true,
        ]);

        $this->postJson('/api/login', [
            'email' => 'api-admin@example.com',
            'password' => 'password',
        ])
            ->assertOk()
            ->assertJsonPath('success', true);

        $this->assertAuthenticatedAs($user, 'web');

        $this->getJson('/api/user')
            ->assertOk()
            ->assertJsonPath('user.email', 'api-admin@example.com');
    }

    public function test_api_login_rejects_inactive_users(): void
    {
        User::factory()->create([
            'email' => 'inactive-api-user@example.com',
            'password' => 'password',
            'is_active' => false,
        ]);

        $this->postJson('/api/login', [
            'email' => 'inactive-api-user@example.com',
            'password' => 'password',
        ])
            ->assertUnauthorized()
            ->assertJsonPath('success', false);

        $this->assertGuest('web');
    }
}
