<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Project;
use App\Services\GithubTechDetectorService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;

class GithubSyncController extends Controller
{
    public function __construct(
        private readonly GithubTechDetectorService $detector
    ) {}

    public function sync(Request $request)
    {
        try {
            // Only sync public repositories into portfolio projects
            $repos = $this->detector->fetchRepositories(perPage: 10, includePrivate: false);
        } catch (\Throwable $e) {
            return redirect()->back()->with('error', 'Gagal mengambil repositori GitHub: '.$e->getMessage());
        }

        $groqApiKey = config('services.groq.api_key');
        $groqModel = config('services.groq.model', 'llama-3.1-8b-instant');
        $syncedCount = 0;

        $category = Category::firstOrCreate(['slug' => 'open-source'], ['name' => 'Open Source']);

        foreach ($repos as $repo) {
            if (! empty($repo['private'])) {
                continue;
            }

            $exists = Project::where('repo_url', $repo['html_url'])->exists();
            if ($exists) {
                continue;
            }

            $fullName = $repo['full_name'] ?? ($this->detector->username().'/'.$repo['name']);
            $description = $repo['description'] ?? 'No description provided.';

            // Optional AI README summarization via Groq
            if (! empty($groqApiKey)) {
                $readmeResponse = $this->detector->client()
                    ->withHeaders(['Accept' => 'application/vnd.github.v3.raw'])
                    ->get("https://api.github.com/repos/{$fullName}/readme");

                if ($readmeResponse->successful() && trim($readmeResponse->body()) !== '') {
                    $prompt = "Berikut adalah file README dari repositori GitHub '{$repo['name']}'.\n"
                        ."Buatkan rangkuman deskripsi proyek (2-3 kalimat) yang ringkas dan profesional dalam bahasa Indonesia.\n"
                        ."Balas hanya teks deskripsinya saja tanpa awalan.\n\n"
                        ."README:\n".substr($readmeResponse->body(), 0, 3000);

                    $aiResponse = Http::withToken($groqApiKey)
                        ->timeout(15)
                        ->post('https://api.groq.com/openai/v1/chat/completions', [
                            'model' => $groqModel,
                            'messages' => [
                                ['role' => 'system', 'content' => 'Kamu adalah asisten pengembang ahli yang merangkum repositori GitHub secara ringkas.'],
                                ['role' => 'user', 'content' => $prompt],
                            ],
                            'temperature' => 0.3,
                        ]);

                    if ($aiResponse->successful()) {
                        $aiText = trim((string) $aiResponse->json('choices.0.message.content', ''));
                        if ($aiText !== '') {
                            $description = $aiText;
                        }
                    }
                }
            }

            // Deterministic tech detection (Languages API + Manifest files + Topics)
            $detectedTech = $this->detector->detectRepoTechnologies($repo);
            $skillIds = $this->detector->resolveSkillIds($detectedTech);

            $project = Project::create([
                'category_id' => $category->id,
                'title' => str_replace(['-', '_'], ' ', Str::title($repo['name'])),
                'slug' => Str::slug($repo['name']).'-'.uniqid(),
                'content' => $description,
                'repo_url' => $repo['html_url'],
                'demo_url' => ! empty($repo['homepage']) ? $repo['homepage'] : null,
                'status' => 'draft',
            ]);

            if (! empty($skillIds)) {
                $project->skills()->sync($skillIds);
            }

            $syncedCount++;
        }

        return redirect()->back()->with('success', "Berhasil sinkronisasi {$syncedCount} proyek baru dari GitHub dengan deteksi tech stack otomatis!");
    }

    public function syncSkills(Request $request)
    {
        try {
            $summary = $this->detector->syncSkillsFromGithub(perPage: 30);
        } catch (\Throwable $e) {
            return redirect()->back()->with('error', 'Gagal mendeteksi skill dari GitHub: '.$e->getMessage());
        }

        return redirect()->back()->with(
            'success',
            "Berhasil scan {$summary['repos_scanned']} repo GitHub: {$summary['created']} skill baru ditambahkan, {$summary['updated']} skill diperbarui!"
        );
    }
}
