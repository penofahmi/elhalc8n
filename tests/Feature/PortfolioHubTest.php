<?php

use App\Models\Category;
use App\Models\Message;
use App\Models\Product;
use App\Models\Project;
use App\Models\Setting;
use App\Models\SocialLink;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('homepage shows only published products, published projects, and active social links', function () {
    Setting::create([
        'site_title' => 'Elhalc8n Space',
        'hero_title' => 'Peno Fahmi',
        'about_text' => 'Indie SaaS Builder',
    ]);

    $category = Category::create(['name' => 'Web', 'slug' => 'web']);

    Product::create([
        'name' => 'Hadirku SaaS',
        'slug' => 'hadirku-saas',
        'tagline' => 'Cloud Attendance',
        'description' => 'Attendance SaaS',
        'launch_status' => 'live',
        'status' => 'published',
        'order_number' => 1,
    ]);

    Product::create([
        'name' => 'Hidden Draft SaaS',
        'slug' => 'hidden-draft-saas',
        'description' => 'Not visible',
        'launch_status' => 'coming_soon',
        'status' => 'draft',
        'order_number' => 2,
    ]);

    Project::create([
        'category_id' => $category->id,
        'title' => 'Published Project',
        'slug' => 'published-project',
        'content' => 'Public content',
        'status' => 'published',
    ]);

    Project::create([
        'category_id' => $category->id,
        'title' => 'Draft Project',
        'slug' => 'draft-project',
        'content' => 'Private content',
        'status' => 'draft',
    ]);

    SocialLink::create([
        'platform' => 'GitHub',
        'url' => 'https://github.com/penoFahmi',
        'is_active' => true,
        'order_number' => 1,
    ]);

    SocialLink::create([
        'platform' => 'Hidden Link',
        'url' => 'https://example.com',
        'is_active' => false,
        'order_number' => 2,
    ]);

    $this->get('/')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('welcome')
            ->has('products', 1)
            ->where('products.0.name', 'Hadirku SaaS')
            ->has('projects', 1)
            ->where('projects.0.title', 'Published Project')
            ->has('socialLinks', 1)
            ->where('socialLinks.0.platform', 'GitHub')
        );
});

test('public contact form stores message in database', function () {
    $response = $this->post('/contact', [
        'name' => 'Budi Santoso',
        'email' => 'budi@example.com',
        'subject' => 'Inquiry: Hadirku SaaS',
        'message' => 'Halo, saya tertarik mencoba demo Hadirku SaaS untuk 20 karyawan.',
    ]);

    $response->assertRedirect();
    $response->assertSessionHas('success');

    $this->assertDatabaseHas('messages', [
        'name' => 'Budi Santoso',
        'email' => 'budi@example.com',
        'subject' => 'Inquiry: Hadirku SaaS',
        'is_read' => false,
    ]);
});

test('admin can manage saas products', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->post('/admin/products', [
            'name' => 'ERP Repair SaaS',
            'tagline' => 'ERP untuk bengkel & servis gadget',
            'description' => 'Kelola tiket perbaikan dan sparepart.',
            'app_url' => 'https://repair.elhalc8n.space',
            'launch_status' => 'beta',
            'pricing_label' => 'Early Access',
            'highlights' => "Tiket Servis\nStok Sparepart",
            'is_featured' => true,
            'status' => 'published',
        ])
        ->assertRedirect('/admin/products');

    $product = Product::where('slug', 'erp-repair-saas')->firstOrFail();
    expect($product->highlights)->toBe(['Tiket Servis', 'Stok Sparepart']);
    expect($product->launch_status)->toBe('beta');

    $this->actingAs($user)
        ->put("/admin/products/{$product->id}", [
            'name' => 'ERP Repair Pro',
            'slug' => $product->slug,
            'tagline' => 'Updated tagline',
            'description' => 'Updated description',
            'app_url' => 'https://repair.elhalc8n.space',
            'launch_status' => 'live',
            'pricing_label' => 'Rp 149rb/bln',
            'highlights' => "Tiket Servis\nPOS Kasir",
            'is_featured' => true,
            'status' => 'published',
        ])
        ->assertRedirect('/admin/products');

    expect($product->fresh()->launch_status)->toBe('live');
    expect($product->fresh()->name)->toBe('ERP Repair Pro');

    $this->actingAs($user)
        ->delete("/admin/products/{$product->id}")
        ->assertRedirect('/admin/products');

    $this->assertSoftDeleted('products', ['id' => $product->id]);
});

test('admin can update site settings and manage social links', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->get('/admin/site-settings')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('admin/site-settings/Index'));

    $this->actingAs($user)
        ->post('/admin/site-settings', [
            'site_title' => 'Elhalc8n Studio',
            'hero_title' => 'Peno Fahmi — SaaS Builder',
            'about_text' => 'Building Hadirku & ERP Repair.',
            'meta_title' => 'Elhalc8n Studio',
            'meta_description' => 'SaaS & Portfolio Hub',
        ])
        ->assertRedirect('/admin/site-settings');

    $this->assertDatabaseHas('settings', [
        'site_title' => 'Elhalc8n Studio',
        'hero_title' => 'Peno Fahmi — SaaS Builder',
    ]);

    $this->actingAs($user)
        ->post('/admin/social-links', [
            'platform' => 'LinkedIn',
            'url' => 'https://linkedin.com/in/penofahmi',
            'is_active' => true,
            'order_number' => 1,
        ])
        ->assertRedirect('/admin/site-settings');

    $link = SocialLink::where('platform', 'LinkedIn')->firstOrFail();

    $this->actingAs($user)
        ->put("/admin/social-links/{$link->id}", [
            'platform' => 'LinkedIn Official',
            'url' => 'https://linkedin.com/in/penofahmi',
            'is_active' => false,
            'order_number' => 2,
        ])
        ->assertRedirect('/admin/site-settings');

    expect($link->fresh()->platform)->toBe('LinkedIn Official');
    expect($link->fresh()->is_active)->toBeFalse();

    $this->actingAs($user)
        ->delete("/admin/social-links/{$link->id}")
        ->assertRedirect('/admin/site-settings');

    $this->assertDatabaseMissing('social_links', ['id' => $link->id]);
});

test('guests are redirected from admin products and site settings', function () {
    $this->get('/admin/products')->assertRedirect('/login');
    $this->get('/admin/site-settings')->assertRedirect('/login');
});
