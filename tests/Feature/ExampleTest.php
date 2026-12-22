<?php

namespace Tests\\Feature;

use Illuminate\\Support\\Facades\\Vite;
use Tests\\TestCase;

class ExampleTest extends TestCase
{
    public function test_the_home_page_renders_the_react_frontend(): void
    {
        Vite::fake();

        $this->get('/')
            ->assertOk()
            ->assertViewIs('welcome');
    }

    public function test_react_routes_render_the_spa_shell_on_direct_navigation(): void
    {
        Vite::fake();

        foreach ([
            '/login',
            '/about',
            '/about-us',
            '/services',
            '/our-services',
            '/faqs',
            '/faq',
            '/contact',
            '/gallery',
            '/products',
            '/admin',
        ] as $path) {
            $this->get($path)
                ->assertOk()
                ->assertViewIs('welcome');
        }
    }
}
