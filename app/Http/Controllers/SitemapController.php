<?php

namespace App\Http\Controllers;

use App\Models\Asset;
use App\Models\JobOffer;
use App\Models\MarketWatchArticle;
use App\Models\Product;
use App\Models\Project;
use Illuminate\Http\Response;

/**
 * sitemap.xml: static pages plus every public detail page (products,
 * projects, Market Watch articles, job offers, rentable assets), so Google
 * discovers them without relying on JavaScript links alone.
 */
class SitemapController extends Controller
{
    private const STATIC_PAGES = [
        ['home', 'weekly', '1.0'],
        ['about', 'monthly', '0.8'],
        ['trading', 'weekly', '0.9'],
        ['logistics', 'weekly', '0.9'],
        ['distribution', 'weekly', '0.9'],
        ['resources', 'weekly', '0.7'],
        ['products.index', 'daily', '0.9'],
        ['commodities', 'daily', '0.8'],
        ['assets.index', 'daily', '0.8'],
        ['partners.index', 'weekly', '0.7'],
        ['market-watch.index', 'daily', '0.7'],
        ['projects.index', 'weekly', '0.7'],
        ['careers.index', 'weekly', '0.7'],
        ['rfq.create', 'monthly', '0.6'],
        ['contact', 'monthly', '0.6'],
    ];

    public function __invoke(): Response
    {
        $urls = collect(self::STATIC_PAGES)->map(fn (array $page) => [
            'loc' => $this->url(route($page[0], [], false)),
            'changefreq' => $page[1],
            'priority' => $page[2],
        ]);

        $urls = $urls
            ->merge(Product::query()->latest('updated_at')->get(['slug', 'updated_at'])
                ->map(fn ($p) => $this->entry(route('products.show', $p->slug, false), $p->updated_at, 'weekly', '0.8')))
            ->merge(Project::where('status', 'publie')->latest('updated_at')->get(['slug', 'updated_at'])
                ->map(fn ($p) => $this->entry(route('projects.show', $p->slug, false), $p->updated_at, 'monthly', '0.6')))
            ->merge(MarketWatchArticle::where('status', 'publie')->latest('updated_at')->get(['slug', 'updated_at'])
                ->map(fn ($a) => $this->entry(route('market-watch.show', $a->slug, false), $a->updated_at, 'monthly', '0.6')))
            ->merge(JobOffer::where('is_published', true)->latest('updated_at')->get(['slug', 'updated_at'])
                ->map(fn ($o) => $this->entry(route('careers.show', $o->slug, false), $o->updated_at, 'weekly', '0.6')))
            ->merge(Asset::where('listing_type', 'propose')->where('status', 'publie')->latest('updated_at')->get(['id', 'updated_at'])
                ->map(fn ($a) => $this->entry(route('assets.show', $a->id, false), $a->updated_at, 'weekly', '0.6')));

        return response()
            ->view('sitemap', ['urls' => $urls])
            ->header('Content-Type', 'application/xml; charset=utf-8');
    }

    private function entry(string $path, $updatedAt, string $changefreq, string $priority): array
    {
        return [
            'loc' => $this->url($path),
            'lastmod' => $updatedAt?->toAtomString(),
            'changefreq' => $changefreq,
            'priority' => $priority,
        ];
    }

    /** Always on APP_URL, whatever host the request came through. */
    private function url(string $path): string
    {
        $base = rtrim(config('app.url'), '/');

        return $path === '/' ? $base.'/' : $base.$path;
    }
}
