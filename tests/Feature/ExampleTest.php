<?php

namespace Tests\Feature;

// use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ExampleTest extends TestCase
{
<<<<<<< Updated upstream
    /**
     * A basic test example.
     */
    public function test_the_application_returns_a_successful_response(): void
    {
        $response = $this->get('/');

        $response->assertStatus(200);
=======
    public function test_the_home_page_serves_the_site(): void
    {
        $this->get('/')
            ->assertOk()
            ->assertSee('id="app"', false);
>>>>>>> Stashed changes
    }
}
