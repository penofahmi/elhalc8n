<?php

use App\Http\Controllers\Admin\ExperienceController;
use App\Http\Controllers\Admin\GithubSyncController;
use App\Http\Controllers\Admin\MessageController;
use App\Http\Controllers\Admin\ProductController;
use App\Http\Controllers\Admin\ProjectController;
use App\Http\Controllers\Admin\SiteSettingController;
use App\Http\Controllers\Admin\SkillController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\DashboardController;
use App\Models\Experience;
use App\Models\Product;
use App\Models\Project;
use App\Models\Setting;
use App\Models\Skill;
use App\Models\SocialLink;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    $settings = Setting::first() ?? new Setting([
        'site_title' => 'Elhalc8n Space',
        'hero_title' => 'Peno Fahmi — Builder & Engineer.',
        'about_text' => 'Software engineer & indie SaaS builder crafting practical web applications and cloud products.',
        'meta_title' => 'Elhalc8n Space | Portfolio & SaaS Hub',
        'meta_description' => 'Personal portfolio and SaaS product hub.',
    ]);

    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
        'settings' => $settings,
        'products' => Product::published()
            ->orderByDesc('is_featured')
            ->orderBy('order_number', 'asc')
            ->orderBy('id', 'asc')
            ->get(),
        'projects' => Project::with(['skills', 'category'])
            ->where('status', 'published')
            ->orderByDesc('published_at')
            ->orderByDesc('updated_at')
            ->get(),
        'skills' => Skill::orderBy('order_number', 'asc')->get(),
        'experiences' => Experience::orderBy('order_number', 'asc')->orderByDesc('start_date')->get(),
        'socialLinks' => SocialLink::where('is_active', true)->orderBy('order_number', 'asc')->get(),
    ]);
})->name('home');

Route::post('/contact', [ContactController::class, 'store'])
    ->middleware('throttle:10,1')
    ->name('contact.store');

Route::get('dashboard', [DashboardController::class, 'index'])
    ->middleware(['auth', 'verified'])
    ->name('dashboard');

Route::middleware(['auth', 'verified'])->prefix('admin')->name('admin.')->group(function () {
    Route::resource('products', ProductController::class);
    Route::resource('projects', ProjectController::class);
    Route::resource('skills', SkillController::class);
    Route::resource('experiences', ExperienceController::class);
    Route::resource('messages', MessageController::class)->only(['index', 'show', 'destroy']);
    Route::post('github-sync', [GithubSyncController::class, 'sync'])->name('github.sync');
    Route::post('skills/github-sync', [GithubSyncController::class, 'syncSkills'])->name('skills.github-sync');

    Route::get('site-settings', [SiteSettingController::class, 'edit'])->name('site-settings.edit');
    Route::post('site-settings', [SiteSettingController::class, 'update'])->name('site-settings.update');
    Route::post('social-links', [SiteSettingController::class, 'storeSocialLink'])->name('social-links.store');
    Route::put('social-links/{socialLink}', [SiteSettingController::class, 'updateSocialLink'])->name('social-links.update');
    Route::delete('social-links/{socialLink}', [SiteSettingController::class, 'destroySocialLink'])->name('social-links.destroy');
});

require __DIR__.'/settings.php';
