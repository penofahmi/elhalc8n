<?php

use App\Models\Project;
use App\Models\Skill;
use App\Models\User;
use Illuminate\Support\Facades\Http;

test('admin can auto-detect and sync skills from github languages, manifests, and topics', function () {
    config()->set('services.github.username', 'penoFahmi');
    config()->set('services.github.token', null);

    // Existing skill with legacy 'Synced' category should be updated cleanly without duplicating
    Skill::create([
        'name' => 'Laravel',
        'category' => 'Synced',
        'percentage' => 50,
        'order_number' => 1,
    ]);

    Http::fake([
        'https://api.github.com/users/penoFahmi/repos*' => Http::response([
            [
                'name' => 'hadirku-saas',
                'full_name' => 'penoFahmi/hadirku-saas',
                'fork' => false,
                'private' => false,
                'topics' => ['mysql', 'redis'],
            ],
            [
                'name' => 'erp-repair',
                'full_name' => 'penoFahmi/erp-repair',
                'fork' => false,
                'private' => false,
                'topics' => ['mysql'],
            ],
            [
                'name' => 'some-forked-repo',
                'full_name' => 'penoFahmi/some-forked-repo',
                'fork' => true,
                'private' => false,
                'topics' => ['kubernetes'],
            ],
        ], 200),

        'https://api.github.com/repos/penoFahmi/hadirku-saas/languages' => Http::response([
            'PHP' => 120000,
            'TypeScript' => 80000,
        ], 200),
        'https://api.github.com/repos/penoFahmi/hadirku-saas/contents' => Http::response([
            ['name' => 'composer.json'],
            ['name' => 'package.json'],
            ['name' => 'Dockerfile'],
        ], 200),
        'https://api.github.com/repos/penoFahmi/hadirku-saas/contents/composer.json' => Http::response(json_encode([
            'require' => [
                'laravel/framework' => '^13.0',
                'inertiajs/inertia-laravel' => '^2.0',
            ],
            'require-dev' => [
                'pestphp/pest' => '^4.0',
            ],
        ]), 200),
        'https://api.github.com/repos/penoFahmi/hadirku-saas/contents/package.json' => Http::response(json_encode([
            'dependencies' => [
                'react' => '^19.0',
                'tailwindcss' => '^4.0',
            ],
        ]), 200),

        'https://api.github.com/repos/penoFahmi/erp-repair/languages' => Http::response([
            'PHP' => 95000,
            'Dart' => 40000,
        ], 200),
        'https://api.github.com/repos/penoFahmi/erp-repair/contents' => Http::response([
            ['name' => 'composer.json'],
            ['name' => 'pubspec.yaml'],
        ], 200),
        'https://api.github.com/repos/penoFahmi/erp-repair/contents/composer.json' => Http::response(json_encode([
            'require' => [
                'laravel/framework' => '^12.0',
            ],
        ]), 200),
    ]);

    $user = User::factory()->create();

    $this->actingAs($user)
        ->post('/admin/skills/github-sync')
        ->assertRedirect()
        ->assertSessionHas('success');

    // Forked repo's Kubernetes topic must NOT be imported
    expect(Skill::where('name', 'Kubernetes')->exists())->toBeFalse();

    // Laravel updated from legacy 'Synced' -> 'Backend' and higher percentage
    $laravel = Skill::where('name', 'Laravel')->firstOrFail();
    expect($laravel->category)->toBe('Backend');
    expect($laravel->percentage)->toBeGreaterThanOrEqual(85);
    expect(Skill::where('name', 'Laravel')->count())->toBe(1);

    // Core languages, frameworks, database, devops, and mobile detected with categories
    expect(Skill::where('name', 'PHP')->first()?->category)->toBe('Backend');
    expect(Skill::where('name', 'React')->first()?->category)->toBe('Frontend');
    expect(Skill::where('name', 'Tailwind CSS')->first()?->category)->toBe('Frontend');
    expect(Skill::where('name', 'Inertia.js')->first()?->category)->toBe('Frontend');
    expect(Skill::where('name', 'MySQL')->first()?->category)->toBe('Database');
    expect(Skill::where('name', 'Redis')->first()?->category)->toBe('Database');
    expect(Skill::where('name', 'Docker')->first()?->category)->toBe('DevOps');
    expect(Skill::where('name', 'Flutter')->first()?->category)->toBe('Mobile');
});

test('github project sync works without groq api key and attaches detected skills', function () {
    config()->set('services.github.username', 'penoFahmi');
    config()->set('services.github.token', null);
    config()->set('services.groq.api_key', null);

    Http::fake([
        'https://api.github.com/users/penoFahmi/repos*' => Http::response([
            [
                'name' => 'elhalc8n-hub',
                'full_name' => 'penoFahmi/elhalc8n-hub',
                'html_url' => 'https://github.com/penoFahmi/elhalc8n-hub',
                'homepage' => 'https://elhalc8n.space',
                'description' => 'Personal portfolio and SaaS hub',
                'fork' => false,
                'private' => false,
                'topics' => ['laravel', 'tailwindcss'],
            ],
        ], 200),
        'https://api.github.com/repos/penoFahmi/elhalc8n-hub/languages' => Http::response([
            'PHP' => 50000,
            'TypeScript' => 30000,
        ], 200),
        'https://api.github.com/repos/penoFahmi/elhalc8n-hub/contents' => Http::response([
            ['name' => 'package.json'],
        ], 200),
        'https://api.github.com/repos/penoFahmi/elhalc8n-hub/contents/package.json' => Http::response(json_encode([
            'dependencies' => ['react' => '^19.0'],
        ]), 200),
    ]);

    $user = User::factory()->create();

    $this->actingAs($user)
        ->post('/admin/github-sync')
        ->assertRedirect()
        ->assertSessionHas('success');

    $project = Project::where('repo_url', 'https://github.com/penoFahmi/elhalc8n-hub')->firstOrFail();
    expect($project->content)->toBe('Personal portfolio and SaaS hub');
    expect($project->skills->pluck('name')->all())->toContain('PHP', 'TypeScript', 'React', 'Laravel', 'Tailwind CSS');
});

test('skill sync uses authenticated user repos endpoint when github token is configured', function () {
    config()->set('services.github.username', 'penoFahmi');
    config()->set('services.github.token', 'ghp_test_token_123');
    config()->set('services.github.include_private_for_skills', true);

    Http::fake([
        'https://api.github.com/user/repos*' => Http::response([
            [
                'name' => 'private-hadirku',
                'full_name' => 'penoFahmi/private-hadirku',
                'fork' => false,
                'private' => true,
                'topics' => ['postgresql'],
            ],
        ], 200),
        'https://api.github.com/repos/penoFahmi/private-hadirku/languages' => Http::response([
            'PHP' => 70000,
        ], 200),
        'https://api.github.com/repos/penoFahmi/private-hadirku/contents' => Http::response([
            ['name' => 'composer.json'],
        ], 200),
        'https://api.github.com/repos/penoFahmi/private-hadirku/contents/composer.json' => Http::response(json_encode([
            'require' => ['laravel/framework' => '^13.0'],
        ]), 200),
    ]);

    $user = User::factory()->create();

    $this->actingAs($user)
        ->post('/admin/skills/github-sync')
        ->assertRedirect()
        ->assertSessionHas('success');

    expect(Skill::where('name', 'PostgreSQL')->exists())->toBeTrue();
    expect(Skill::where('name', 'Laravel')->exists())->toBeTrue();
    // Private repo is NOT created as a project
    expect(Project::count())->toBe(0);
});
