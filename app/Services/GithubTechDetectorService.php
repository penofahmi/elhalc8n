<?php

namespace App\Services;

use App\Models\Skill;
use Illuminate\Http\Client\PendingRequest;
use Illuminate\Support\Facades\Http;

class GithubTechDetectorService
{
    /**
     * Canonical mapping from GitHub Languages API names.
     *
     * @var array<string, array{name: string, category: string}>
     */
    private const LANGUAGE_MAP = [
        'PHP' => ['name' => 'PHP', 'category' => 'Backend'],
        'TypeScript' => ['name' => 'TypeScript', 'category' => 'Language'],
        'JavaScript' => ['name' => 'JavaScript', 'category' => 'Language'],
        'Python' => ['name' => 'Python', 'category' => 'Backend'],
        'Go' => ['name' => 'Go', 'category' => 'Backend'],
        'Dart' => ['name' => 'Dart', 'category' => 'Mobile'],
        'Java' => ['name' => 'Java', 'category' => 'Backend'],
        'Kotlin' => ['name' => 'Kotlin', 'category' => 'Mobile'],
        'Swift' => ['name' => 'Swift', 'category' => 'Mobile'],
        'Rust' => ['name' => 'Rust', 'category' => 'Language'],
        'C#' => ['name' => 'C#', 'category' => 'Backend'],
        'Ruby' => ['name' => 'Ruby', 'category' => 'Backend'],
        'HTML' => ['name' => 'HTML5', 'category' => 'Frontend'],
        'CSS' => ['name' => 'CSS', 'category' => 'Frontend'],
        'SCSS' => ['name' => 'CSS', 'category' => 'Frontend'],
        'Shell' => ['name' => 'Shell / Bash', 'category' => 'DevOps'],
        'Blade' => ['name' => 'Laravel', 'category' => 'Backend'],
        'Vue' => ['name' => 'Vue.js', 'category' => 'Frontend'],
        'Svelte' => ['name' => 'Svelte', 'category' => 'Frontend'],
        'SQL' => ['name' => 'SQL', 'category' => 'Database'],
        'PLpgSQL' => ['name' => 'PostgreSQL', 'category' => 'Database'],
    ];

    /**
     * Composer packages -> canonical skill.
     *
     * @var array<string, array{name: string, category: string}>
     */
    private const COMPOSER_MAP = [
        'laravel/framework' => ['name' => 'Laravel', 'category' => 'Backend'],
        'inertiajs/inertia-laravel' => ['name' => 'Inertia.js', 'category' => 'Frontend'],
        'livewire/livewire' => ['name' => 'Livewire', 'category' => 'Frontend'],
        'filament/filament' => ['name' => 'Filament', 'category' => 'Backend'],
        'pestphp/pest' => ['name' => 'Pest', 'category' => 'Testing'],
        'laravel/reverb' => ['name' => 'Laravel Reverb', 'category' => 'Backend'],
        'laravel/octane' => ['name' => 'Laravel Octane', 'category' => 'Backend'],
    ];

    /**
     * npm packages -> canonical skill.
     *
     * @var array<string, array{name: string, category: string}>
     */
    private const NPM_MAP = [
        'react' => ['name' => 'React', 'category' => 'Frontend'],
        'next' => ['name' => 'Next.js', 'category' => 'Frontend'],
        'vue' => ['name' => 'Vue.js', 'category' => 'Frontend'],
        'nuxt' => ['name' => 'Nuxt', 'category' => 'Frontend'],
        'svelte' => ['name' => 'Svelte', 'category' => 'Frontend'],
        'tailwindcss' => ['name' => 'Tailwind CSS', 'category' => 'Frontend'],
        'typescript' => ['name' => 'TypeScript', 'category' => 'Language'],
        'vite' => ['name' => 'Vite', 'category' => 'Tools'],
        'express' => ['name' => 'Express.js', 'category' => 'Backend'],
        '@nestjs/core' => ['name' => 'NestJS', 'category' => 'Backend'],
        'fastify' => ['name' => 'Fastify', 'category' => 'Backend'],
        'hono' => ['name' => 'Hono', 'category' => 'Backend'],
        'prisma' => ['name' => 'Prisma', 'category' => 'Database'],
        'drizzle-orm' => ['name' => 'Drizzle ORM', 'category' => 'Database'],
        'react-native' => ['name' => 'React Native', 'category' => 'Mobile'],
        'expo' => ['name' => 'React Native', 'category' => 'Mobile'],
        'alpinejs' => ['name' => 'Alpine.js', 'category' => 'Frontend'],
    ];

    /**
     * GitHub repository topics -> canonical skill.
     *
     * @var array<string, array{name: string, category: string}>
     */
    private const TOPIC_MAP = [
        'laravel' => ['name' => 'Laravel', 'category' => 'Backend'],
        'react' => ['name' => 'React', 'category' => 'Frontend'],
        'reactjs' => ['name' => 'React', 'category' => 'Frontend'],
        'nextjs' => ['name' => 'Next.js', 'category' => 'Frontend'],
        'vue' => ['name' => 'Vue.js', 'category' => 'Frontend'],
        'vuejs' => ['name' => 'Vue.js', 'category' => 'Frontend'],
        'tailwindcss' => ['name' => 'Tailwind CSS', 'category' => 'Frontend'],
        'tailwind' => ['name' => 'Tailwind CSS', 'category' => 'Frontend'],
        'inertiajs' => ['name' => 'Inertia.js', 'category' => 'Frontend'],
        'livewire' => ['name' => 'Livewire', 'category' => 'Frontend'],
        'filament' => ['name' => 'Filament', 'category' => 'Backend'],
        'nodejs' => ['name' => 'Node.js', 'category' => 'Backend'],
        'express' => ['name' => 'Express.js', 'category' => 'Backend'],
        'golang' => ['name' => 'Go', 'category' => 'Backend'],
        'flutter' => ['name' => 'Flutter', 'category' => 'Mobile'],
        'mysql' => ['name' => 'MySQL', 'category' => 'Database'],
        'postgresql' => ['name' => 'PostgreSQL', 'category' => 'Database'],
        'postgres' => ['name' => 'PostgreSQL', 'category' => 'Database'],
        'redis' => ['name' => 'Redis', 'category' => 'Database'],
        'mongodb' => ['name' => 'MongoDB', 'category' => 'Database'],
        'supabase' => ['name' => 'Supabase', 'category' => 'Database'],
        'firebase' => ['name' => 'Firebase', 'category' => 'Database'],
        'docker' => ['name' => 'Docker', 'category' => 'DevOps'],
        'kubernetes' => ['name' => 'Kubernetes', 'category' => 'DevOps'],
        'nginx' => ['name' => 'Nginx', 'category' => 'DevOps'],
        'linux' => ['name' => 'Linux', 'category' => 'DevOps'],
        'aws' => ['name' => 'AWS', 'category' => 'DevOps'],
        'graphql' => ['name' => 'GraphQL', 'category' => 'Backend'],
    ];

    public function username(): string
    {
        return (string) config('services.github.username', 'penoFahmi');
    }

    public function hasToken(): bool
    {
        return ! empty(config('services.github.token'));
    }

    public function client(): PendingRequest
    {
        $request = Http::withHeaders([
            'User-Agent' => 'Elhalc8n-OS',
            'Accept' => 'application/vnd.github+json',
        ])->timeout(15);

        $token = config('services.github.token');
        if (! empty($token)) {
            $request = $request->withToken($token);
        }

        return $request;
    }

    /**
     * Fetch repositories owned by the configured user (excluding forks).
     *
     * @return array<int, array<string, mixed>>
     */
    public function fetchRepositories(int $perPage = 30, bool $includePrivate = false): array
    {
        $useAuthenticatedEndpoint = $includePrivate && $this->hasToken();

        $url = $useAuthenticatedEndpoint
            ? "https://api.github.com/user/repos?affiliation=owner&sort=updated&per_page={$perPage}"
            : "https://api.github.com/users/{$this->username()}/repos?sort=updated&per_page={$perPage}";

        $response = $this->client()->get($url);

        if (! $response->successful()) {
            throw new \RuntimeException('Failed to fetch GitHub repositories (HTTP '.$response->status().').');
        }

        $repos = $response->json();

        if (! is_array($repos)) {
            return [];
        }

        return array_values(array_filter($repos, fn ($repo) => is_array($repo) && empty($repo['fork'])));
    }

    /**
     * Detect technologies used in a single repository using Languages API, manifest files, and topics.
     *
     * @param  array<string, mixed>  $repo
     * @return array<string, array{name: string, category: string, bytes: int}>
     */
    public function detectRepoTechnologies(array $repo): array
    {
        $fullName = $repo['full_name'] ?? ($this->username().'/'.($repo['name'] ?? ''));
        $detected = [];

        $addTech = function (string $name, string $category, int $bytes = 0) use (&$detected): void {
            $key = strtolower($name);
            if (! isset($detected[$key])) {
                $detected[$key] = [
                    'name' => $name,
                    'category' => $category,
                    'bytes' => $bytes,
                ];
            } else {
                $detected[$key]['bytes'] += $bytes;
            }
        };

        // Layer 1: Languages API
        $languagesResponse = $this->client()->get("https://api.github.com/repos/{$fullName}/languages");
        if ($languagesResponse->successful() && is_array($languagesResponse->json())) {
            $languages = $languagesResponse->json();
            $totalBytes = array_sum(array_map('intval', $languages));

            foreach ($languages as $lang => $bytes) {
                $byteCount = (int) $bytes;
                // Ignore negligible snippets (< 1.5% of repo and < 1KB)
                if ($totalBytes > 0 && ($byteCount / $totalBytes) < 0.015 && $byteCount < 1024) {
                    continue;
                }
                if (isset(self::LANGUAGE_MAP[$lang])) {
                    $meta = self::LANGUAGE_MAP[$lang];
                    $addTech($meta['name'], $meta['category'], $byteCount);
                }
            }
        } elseif (! empty($repo['language']) && isset(self::LANGUAGE_MAP[$repo['language']])) {
            $meta = self::LANGUAGE_MAP[$repo['language']];
            $addTech($meta['name'], $meta['category'], 1000);
        }

        // Layer 2: Root Manifest Files
        $contentsResponse = $this->client()->get("https://api.github.com/repos/{$fullName}/contents");
        if ($contentsResponse->successful() && is_array($contentsResponse->json())) {
            $rootFiles = [];
            foreach ($contentsResponse->json() as $entry) {
                if (is_array($entry) && isset($entry['name'])) {
                    $rootFiles[strtolower($entry['name'])] = $entry['name'];
                }
            }

            if (isset($rootFiles['composer.json'])) {
                $composer = $this->fetchJsonFile($fullName, $rootFiles['composer.json']);
                $packages = array_merge(
                    array_keys($composer['require'] ?? []),
                    array_keys($composer['require-dev'] ?? [])
                );
                foreach ($packages as $pkg) {
                    if (isset(self::COMPOSER_MAP[$pkg])) {
                        $meta = self::COMPOSER_MAP[$pkg];
                        $addTech($meta['name'], $meta['category']);
                    }
                }
            }

            if (isset($rootFiles['package.json'])) {
                $pkgJson = $this->fetchJsonFile($fullName, $rootFiles['package.json']);
                $packages = array_merge(
                    array_keys($pkgJson['dependencies'] ?? []),
                    array_keys($pkgJson['devDependencies'] ?? [])
                );
                foreach ($packages as $pkg) {
                    if (isset(self::NPM_MAP[$pkg])) {
                        $meta = self::NPM_MAP[$pkg];
                        $addTech($meta['name'], $meta['category']);
                    }
                }
            }

            if (
                isset($rootFiles['dockerfile'])
                || isset($rootFiles['docker-compose.yml'])
                || isset($rootFiles['docker-compose.yaml'])
                || isset($rootFiles['compose.yml'])
                || isset($rootFiles['compose.yaml'])
            ) {
                $addTech('Docker', 'DevOps');
            }

            if (isset($rootFiles['pubspec.yaml'])) {
                $addTech('Flutter', 'Mobile');
            }

            if (isset($rootFiles['go.mod'])) {
                $addTech('Go', 'Backend');
            }

            if (isset($rootFiles['requirements.txt']) || isset($rootFiles['pyproject.toml'])) {
                $pyFile = $rootFiles['requirements.txt'] ?? $rootFiles['pyproject.toml'];
                $pyContent = strtolower($this->fetchRawFile($fullName, $pyFile));
                if (str_contains($pyContent, 'django')) {
                    $addTech('Django', 'Backend');
                }
                if (str_contains($pyContent, 'fastapi')) {
                    $addTech('FastAPI', 'Backend');
                }
                if (str_contains($pyContent, 'flask')) {
                    $addTech('Flask', 'Backend');
                }
            }
        }

        // Layer 3: Repository Topics
        if (! empty($repo['topics']) && is_array($repo['topics'])) {
            foreach ($repo['topics'] as $topic) {
                $key = strtolower(trim((string) $topic));
                if (isset(self::TOPIC_MAP[$key])) {
                    $meta = self::TOPIC_MAP[$key];
                    $addTech($meta['name'], $meta['category']);
                }
            }
        }

        return $detected;
    }

    /**
     * Scan owned GitHub repositories and upsert aggregated skills with categories and calculated percentages.
     *
     * @return array{repos_scanned: int, created: int, updated: int, total_detected: int}
     */
    public function syncSkillsFromGithub(int $perPage = 30): array
    {
        $includePrivate = (bool) config('services.github.include_private_for_skills', true);
        $repos = $this->fetchRepositories($perPage, $includePrivate);

        $aggregated = [];

        foreach ($repos as $repo) {
            $detected = $this->detectRepoTechnologies($repo);

            foreach ($detected as $key => $tech) {
                if (! isset($aggregated[$key])) {
                    $aggregated[$key] = [
                        'name' => $tech['name'],
                        'category' => $tech['category'],
                        'repo_count' => 0,
                        'bytes' => 0,
                    ];
                }

                $aggregated[$key]['repo_count']++;
                $aggregated[$key]['bytes'] += $tech['bytes'];
            }
        }

        if (empty($aggregated)) {
            return [
                'repos_scanned' => count($repos),
                'created' => 0,
                'updated' => 0,
                'total_detected' => 0,
            ];
        }

        $maxRepoCount = max(1, max(array_column($aggregated, 'repo_count')));
        $maxLogBytes = max(1.0, max(array_map(fn ($item) => log1p($item['bytes']), $aggregated)));

        // Calculate realistic proficiency percentages (55% - 95%)
        foreach ($aggregated as &$item) {
            $repoRatio = $item['repo_count'] / $maxRepoCount;

            if ($item['bytes'] > 0) {
                $byteRatio = log1p($item['bytes']) / $maxLogBytes;
                $score = ($repoRatio * 0.75) + ($byteRatio * 0.25);
            } else {
                $score = min(1.0, ($repoRatio * 0.9) + 0.1);
            }

            $item['percentage'] = (int) round(55 + ($score * 40));
        }
        unset($item);

        // Sort highest proficiency first so new skills get clean display ordering
        uasort($aggregated, fn ($a, $b) => $b['percentage'] <=> $a['percentage']);

        $created = 0;
        $updated = 0;
        $nextOrder = (int) Skill::max('order_number') + 1;

        foreach ($aggregated as $item) {
            $existing = Skill::whereRaw('LOWER(name) = ?', [strtolower($item['name'])])->first();

            if ($existing) {
                $updates = [
                    'percentage' => $item['percentage'],
                ];

                if (empty($existing->category) || strtolower($existing->category) === 'synced') {
                    $updates['category'] = $item['category'];
                }

                $existing->update($updates);
                $updated++;
            } else {
                Skill::create([
                    'name' => $item['name'],
                    'category' => $item['category'],
                    'percentage' => $item['percentage'],
                    'order_number' => $nextOrder++,
                ]);
                $created++;
            }
        }

        return [
            'repos_scanned' => count($repos),
            'created' => $created,
            'updated' => $updated,
            'total_detected' => count($aggregated),
        ];
    }

    /**
     * Find or create Skill models from a detected repo tech array and return their IDs.
     *
     * @param  array<string, array{name: string, category: string, bytes: int}>  $detected
     * @return array<int, int>
     */
    public function resolveSkillIds(array $detected): array
    {
        $skillIds = [];
        $nextOrder = (int) Skill::max('order_number') + 1;

        foreach ($detected as $tech) {
            $skill = Skill::whereRaw('LOWER(name) = ?', [strtolower($tech['name'])])->first();

            if (! $skill) {
                $skill = Skill::create([
                    'name' => $tech['name'],
                    'category' => $tech['category'],
                    'percentage' => 70,
                    'order_number' => $nextOrder++,
                ]);
            } elseif (empty($skill->category) || strtolower($skill->category) === 'synced') {
                $skill->update(['category' => $tech['category']]);
            }

            $skillIds[] = $skill->id;
        }

        return array_values(array_unique($skillIds));
    }

    /**
     * @return array<string, mixed>
     */
    private function fetchJsonFile(string $fullName, string $path): array
    {
        $raw = $this->fetchRawFile($fullName, $path);
        if ($raw === '') {
            return [];
        }

        $decoded = json_decode($raw, true);

        return is_array($decoded) ? $decoded : [];
    }

    private function fetchRawFile(string $fullName, string $path): string
    {
        $response = $this->client()
            ->withHeaders(['Accept' => 'application/vnd.github.v3.raw'])
            ->get("https://api.github.com/repos/{$fullName}/contents/{$path}");

        return $response->successful() ? $response->body() : '';
    }
}
