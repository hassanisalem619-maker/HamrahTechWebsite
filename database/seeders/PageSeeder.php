<?php

namespace Database\Seeders;

use App\Models\Page;
use Illuminate\Database\Seeder;

class PageSeeder extends Seeder
{
    /**
     * Seed the initial website pages.
     */
    public function run(): void
    {
        $pages = [
            [
                'slug' => 'home',
                'title' => 'Full-Service Digital Solutions To Get You More Leads & Growth',
                'content' => 'At Hamrah Tech, we help businesses grow online through data-driven digital marketing, from SEO and paid ads to software engineering, web design, and brand identity. Whether you are building from scratch or scaling up, we provide the strategy, execution, and results you need to move forward.',
                'metadata' => [
                    'imageUrl' => '',
                ],
                'sort_order' => 0,
            ],
            [
                'slug' => 'about',
                'title' => 'Built by a Business Owner Who Understands Growth.',
                'content' => "We understand that as a business owner, you don't just want fancy reports—you want tangible, real-world growth. That's why Hamrah Tech was founded: to bridge the gap between technical execution and actual revenue generation.",
                'metadata' => [
                    'imageUrl' => '',
                ],
                'sort_order' => 1,
            ],
            [
                'slug' => 'services',
                'title' => 'Optimize and transform your business',
                'content' => '',
                'metadata' => [
                    'imageUrl' => '',
                ],
                'sort_order' => 2,
            ],
            [
                'slug' => 'gallery',
                'title' => 'Explore Our Products & Client Masterpieces',
                'content' => 'Discover high-performance SaaS portals, e-commerce platforms, cutting-edge UI/UX designs, and growth-driven marketing products engineered by Hamrah Tech.',
                'metadata' => [
                    'imageUrl' => '',
                ],
                'sort_order' => 3,
            ],
            [
                'slug' => 'faqs',
                'title' => 'Learn more from FAQs',
                'content' => '',
                'metadata' => [
                    'imageUrl' => '',
                ],
                'sort_order' => 4,
            ],
            [
                'slug' => 'contact',
                'title' => 'Contact Us',
                'content' => 'Get in touch with the Hamrah Tech team.',
                'metadata' => [
                    'imageUrl' => '',
                ],
                'sort_order' => 5,
            ],
        ];

        foreach ($pages as $pageData) {
            Page::firstOrCreate(
                ['slug' => $pageData['slug']],
                [
                    ...$pageData,
                    'template' => null,
                    'is_published' => true,
                    'published_at' => null,
                ]
            );
        }
    }
}
