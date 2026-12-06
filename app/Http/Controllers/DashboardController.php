<?php

namespace App\Http\Controllers;

use App\Http\Requests\Admin\ServiceRequest;
use App\Models\Service;
use App\Models\User;
use App\Support\GitakarsaCatalog;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $services = Service::query()->orderBy('id')->get();
        $portfolio = GitakarsaCatalog::portfolio();
        $contact = GitakarsaCatalog::contact();

        /** @var array<string, string> $socials */
        $socials = is_array($contact['socials'] ?? null) ? $contact['socials'] : [];
        $activeChannels = count(array_filter([
            $contact['whatsapp'] ?? null,
            $contact['email'] ?? null,
            ...array_values($socials),
        ]));

        return Inertia::render('dashboard', [
            'services' => $services,
            'portfolio' => $portfolio,
            'stats' => [
                'servicesCount' => $services->count(),
                'portfolioCount' => count($portfolio),
                'usersCount' => User::query()->count(),
                'verifiedUsersCount' => User::query()->whereNotNull('email_verified_at')->count(),
                'activeChannelsCount' => $activeChannels,
            ],
        ]);
    }

    public function storeService(ServiceRequest $request): RedirectResponse
    {
        $data = $request->validated();
        $slug = $this->resolveUniqueSlug($data['slug'] ?? null, $data['name']);

        Service::query()->create([
            'slug' => $slug,
            'name' => $data['name'],
            'short' => $data['short'],
            'description' => $data['description'] ?? null,
            'tone' => $data['tone'],
            'points' => array_values(array_filter($data['points'] ?? [], fn (string $point): bool => trim($point) !== '')),
        ]);

        return back();
    }

    public function updateService(ServiceRequest $request, Service $service): RedirectResponse
    {
        $data = $request->validated();
        $slug = $this->resolveUniqueSlug($data['slug'] ?? null, $data['name'], $service->id);

        $service->update([
            'slug' => $slug,
            'name' => $data['name'],
            'short' => $data['short'],
            'description' => $data['description'] ?? null,
            'tone' => $data['tone'],
            'points' => array_values(array_filter($data['points'] ?? [], fn (string $point): bool => trim($point) !== '')),
        ]);

        return back();
    }

    public function destroyService(Service $service): RedirectResponse
    {
        $service->delete();

        return back();
    }

    private function resolveUniqueSlug(?string $requestedSlug, string $name, ?int $ignoreId = null): string
    {
        $base = Str::slug($requestedSlug ?: $name);
        if ($base === '') {
            $base = 'layanan';
        }

        $candidate = $base;
        $counter = 2;

        while (
            Service::query()
                ->where('slug', $candidate)
                ->when($ignoreId !== null, fn ($query) => $query->where('id', '!=', $ignoreId))
                ->exists()
        ) {
            $candidate = "{$base}-{$counter}";
            $counter++;
        }

        return $candidate;
    }
}
