<?php

namespace App\Support;

use Illuminate\Http\Request;
use Illuminate\Support\Str;

/**
 * SEO meta rendered server-side in resources/views/app.blade.php.
 *
 * The site has no Inertia SSR: without this, every URL served the same
 * <title>, no description and no canonical in its raw HTML, which is what
 * Google sees first (and all it sees when rendering fails or times out).
 * The client-side <Head> in SiteLayout still takes over after hydration.
 */
class Seo
{
    public const SITE_NAME = 'Keynis Trading & Logistics Group';

    public const DEFAULT_DESCRIPTION = "Keynis Trading & Logistics Group : sourcing, négoce, commodities, logistique, location d'actifs et distribution en Côte d'Ivoire et à l'international.";

    /**
     * Static pages, keyed by route name. Keep in sync with the
     * title/description props passed to <SiteLayout> in resources/js/Pages.
     */
    private const PAGES = [
        'home' => ['Sourcing, Négoce, Commodities, Logistics & Distribution', "Keynis Trading & Logistics Group identifie les opportunités, approvisionne les marchés et organise les flux : trading, commodities, logistique, location d'actifs et distribution en Côte d'Ivoire."],
        'about' => ['À propos', "Keynis Trading & Logistics Group connecte rapidement l'offre disponible aux besoins du marché : sourcing, négoce, logistique et distribution en Côte d'Ivoire."],
        'trading' => ['Trading & Négoce', "Keynis identifie et mobilise les produits adaptés aux besoins des acheteurs, en Côte d'Ivoire comme à l'international : achat-revente, sourcing, importation, exportation."],
        'logistics' => ['Logistics & Supply Chain', 'Keynis mobilise son réseau de partenaires logistiques pour organiser vos flux de bout en bout : transport routier, maritime, aérien, transit, dédouanement et stockage.'],
        'distribution' => ['Distribution multicanale', "Keynis combine circuits physiques et digitaux pour connecter l'offre à la demande : distribution B2B, professionnelle et digitale en Côte d'Ivoire."],
        'resources' => ['Ressources', 'Retrouvez ici les catalogues, guides, fiches techniques et documents Keynis utiles à vos démarches de sourcing, négoce et logistique.'],
        'products.index' => ['Produits & Marchés', 'Catalogue produits Keynis : agriculture, BTP, industrie, équipements, eau & énergie, froid, matériaux et produits professionnels.'],
        'commodities' => ['Commodities & Agribusiness', 'Keynis connecte producteurs, coopératives et transformateurs aux marchés internationaux : cacao, café, anacarde, céréales et produits agricoles.'],
        'assets.index' => ["Location & Mobilisation d'actifs", "Keynis connecte propriétaires d'actifs et entreprises ayant des besoins de mobilisation : véhicules, engins BTP, machines agricoles et infrastructures."],
        'partners.index' => ['Partenaires', 'Le réseau structuré de partenaires Keynis : producteurs, coopératives, fabricants, fournisseurs, transporteurs et distributeurs.'],
        'market-watch.index' => ['Market Watch', 'Veille et intelligence commerciale Keynis : prix, tendances, opportunités et analyses sur les marchés suivis.'],
        'projects.index' => ['Projets & Réalisations', 'Un aperçu des opérations de sourcing, mobilisations logistiques et distributions réalisées par Keynis Trading & Logistics Group.'],
        'careers.index' => ['Recrutement', "Rejoignez Keynis Trading & Logistics Group : offres d'emploi, stages et candidatures spontanées en trading, logistique et distribution."],
        'rfq.create' => ['Faire une demande RFQ', 'Envoyez votre demande, offre ou proposition de partenariat à Keynis Trading & Logistics Group.'],
        'contact' => ['Contact', 'Contactez Keynis Trading & Logistics Group à Abidjan pour vos demandes de négoce, transport et logistique.'],
    ];

    /**
     * Pages that must never be indexed: transactional steps, account and
     * back-office screens. Sent as an X-Robots-Tag header and a robots meta.
     */
    private const NOINDEX_ROUTES = [
        '*.confirmation',
        'assets.request',
        'login', 'register', 'password.*', 'verification.*',
        'dashboard', 'profile.*', 'admin.*',
    ];

    /** Query parameters that produce a genuinely different page. */
    private const CANONICAL_QUERY_KEYS = ['page'];

    public static function isNoindex(Request $request): bool
    {
        return $request->route()?->named(...self::NOINDEX_ROUTES) ?? false;
    }

    /**
     * Canonical URL: always on APP_URL's host, never with a trailing slash,
     * and stripped of filter/search/tracking parameters.
     */
    public static function canonical(Request $request): string
    {
        $base = rtrim(config('app.url'), '/');
        $path = trim($request->path(), '/');
        $url = $path === '' ? $base.'/' : $base.'/'.$path;

        $query = array_filter(
            $request->only(self::CANONICAL_QUERY_KEYS),
            fn ($value, $key) => ! ($key === 'page' && (int) $value <= 1),
            ARRAY_FILTER_USE_BOTH,
        );

        return $query ? $url.'?'.http_build_query($query) : $url;
    }

    /**
     * Meta for the current request. Static pages come from self::PAGES;
     * detail pages pass $title / $description from their controller.
     *
     * @return array{title: string, fullTitle: string, description: string, canonical: string, robots: string, image: string}
     */
    public static function for(Request $request, ?string $title = null, ?string $description = null, ?string $image = null): array
    {
        [$defaultTitle, $defaultDescription] = self::PAGES[$request->route()?->getName()] ?? [null, null];

        $title = $title ?? $defaultTitle;
        $description = Str::limit(
            trim(preg_replace('/\s+/', ' ', strip_tags($description ?? $defaultDescription ?? self::DEFAULT_DESCRIPTION))),
            160,
        );

        return [
            'title' => $title ?? self::SITE_NAME,
            'fullTitle' => $title ? $title.' - '.self::SITE_NAME : self::SITE_NAME,
            'description' => $description,
            'canonical' => self::canonical($request),
            'robots' => self::isNoindex($request) ? 'noindex, nofollow' : 'index, follow',
            'image' => self::absoluteUrl($image ?? '/images/logo-keynis.png'),
        ];
    }

    private static function absoluteUrl(string $url): string
    {
        return Str::startsWith($url, ['http://', 'https://'])
            ? $url
            : rtrim(config('app.url'), '/').'/'.ltrim($url, '/');
    }
}
