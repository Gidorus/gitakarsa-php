<?php

namespace App\Http\Controllers;

use App\Support\GitakarsaCatalog;
use Inertia\Inertia;
use Inertia\Response;

class SiteController extends Controller
{
    public function home(): Response
    {
        return Inertia::render('welcome', $this->pageData());
    }

    public function about(): Response
    {
        return Inertia::render('about', $this->pageData());
    }

    public function services(): Response
    {
        return Inertia::render('services/index', $this->pageData());
    }

    public function service(string $slug): Response
    {
        $service = GitakarsaCatalog::service($slug);

        abort_if($service === null, 404);

        return Inertia::render('services/show', [
            ...$this->pageData(),
            'service' => $service,
        ]);
    }

    public function portfolio(): Response
    {
        return Inertia::render('portfolio', $this->pageData());
    }

    public function contact(): Response
    {
        return Inertia::render('contact', $this->pageData());
    }

    /**
     * @return array<string, mixed>
     */
    private function pageData(): array
    {
        return [
            'services' => GitakarsaCatalog::services(),
            'portfolio' => GitakarsaCatalog::portfolio(),
        ];
    }
}
