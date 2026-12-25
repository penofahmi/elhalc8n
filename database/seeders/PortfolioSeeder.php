<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Setting;
use App\Models\SocialLink;
use App\Models\Category;
use App\Models\Skill;
use App\Models\Project;
use App\Models\Product;
use App\Models\Experience;

class PortfolioSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // 1. Settings
        Setting::firstOrCreate(
            ['id' => 1],
            [
                'site_title' => 'Elhalc8n Space',
                'hero_title' => 'Peno Fahmi — Builder & Engineer.',
                'about_text' => 'Software engineer & indie SaaS builder crafting practical web applications and cloud products under Elhalc8n Studio.',
                'meta_title' => 'Peno | Elhalc8n Portfolio & SaaS Hub',
                'meta_description' => 'Explore SaaS products (Hadirku, ERP Repair) and engineering projects by Peno Fahmi (Elhalc8n).',
            ]
        );

        // 2. Social Links
        SocialLink::firstOrCreate(
            ['platform' => 'GitHub'],
            ['url' => 'https://github.com/penofahmi', 'is_active' => true, 'order_number' => 1]
        );
        SocialLink::firstOrCreate(
            ['platform' => 'LinkedIn'],
            ['url' => 'https://linkedin.com/in/penofahmi', 'is_active' => true, 'order_number' => 2]
        );

        // 3. Categories
        $catWeb = Category::firstOrCreate(['slug' => 'web-development'], ['name' => 'Web Development']);
        Category::firstOrCreate(['slug' => 'experiments'], ['name' => 'Experiments']);

        // 4. Skills
        $skillLaravel = Skill::firstOrCreate(
            ['name' => 'Laravel 13'],
            ['category' => 'Backend', 'percentage' => 90, 'order_number' => 1]
        );
        $skillReact = Skill::firstOrCreate(
            ['name' => 'React 19'],
            ['category' => 'Frontend', 'percentage' => 85, 'order_number' => 2]
        );
        $skillTailwind = Skill::firstOrCreate(
            ['name' => 'Tailwind CSS v4'],
            ['category' => 'Frontend', 'percentage' => 95, 'order_number' => 3]
        );

        // 5. Experiences
        Experience::firstOrCreate(
            ['title' => 'Software Engineer', 'institution' => 'Elhalc8n Studio'],
            [
                'type' => 'work',
                'start_date' => '2023-01-01',
                'description' => 'Developing modern web applications and multi-tenant SaaS products using Laravel and React.',
                'order_number' => 1,
            ]
        );

        // 6. SaaS Products
        Product::firstOrCreate(
            ['slug' => 'hadirku-saas'],
            [
                'name' => 'Hadirku SaaS',
                'tagline' => 'Sistem Absensi & Manajemen Kehadiran Cloud untuk Tim & UMKM',
                'description' => 'Platform SaaS untuk absensi karyawan berbasis GPS/selfie, rekap shift otomatis, pengajuan izin/cuti, serta laporan kehadiran real-time.',
                'app_url' => 'https://hadirku.elhalc8n.space',
                'demo_url' => null,
                'launch_status' => 'beta',
                'pricing_label' => 'Early Access',
                'highlights' => [
                    'Absensi GPS & Validasi Lokasi',
                    'Manajemen Shift & Cuti Otomatis',
                    'Export Rekap Kehadiran Instan',
                ],
                'is_featured' => true,
                'status' => 'published',
                'order_number' => 1,
            ]
        );

        Product::firstOrCreate(
            ['slug' => 'erp-repair-saas'],
            [
                'name' => 'ERP Repair SaaS',
                'tagline' => 'ERP & Point of Sale Khusus Bisnis Jasa Servis & Bengkel Gadget',
                'description' => 'Kelola tiket perbaikan, pelacakan status servis untuk pelanggan, stok sparepart, komisi teknisi, hingga laporan keuangan dalam satu dashboard.',
                'app_url' => 'https://repair.elhalc8n.space',
                'demo_url' => null,
                'launch_status' => 'coming_soon',
                'pricing_label' => 'Coming Soon',
                'highlights' => [
                    'Tiket & Tracking Status Servis',
                    'Stok Sparepart & Multi-Cabang',
                    'Kasir POS & Komisi Teknisi',
                ],
                'is_featured' => true,
                'status' => 'published',
                'order_number' => 2,
            ]
        );

        // 7. Projects
        $project1 = Project::firstOrCreate(
            ['slug' => 'elhalc8n'],
            [
                'category_id' => $catWeb->id,
                'title' => 'Elhalc8n',
                'content' => 'Personal portfolio and SaaS product hub built with Laravel 13, Inertia.js, and React 19.',
                'status' => 'published',
                'published_at' => now(),
            ]
        );
        $project1->skills()->syncWithoutDetaching([$skillLaravel->id, $skillReact->id, $skillTailwind->id]);
    }
}
