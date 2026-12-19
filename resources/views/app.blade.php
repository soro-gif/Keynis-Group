<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        {{-- SEO rendu côté serveur (pas de SSR Inertia) : voir App\Support\Seo.
             Les balises « inertia » sont remplacées par le <Head> de SiteLayout après hydratation. --}}
        @php($seo = $page['props']['seo'] ?? null)
        @if ($seo)
            <title inertia>{{ $seo['fullTitle'] }}</title>
            <meta name="description" content="{{ $seo['description'] }}" inertia>
            <meta name="robots" content="{{ $seo['robots'] }}" inertia>
            <link rel="canonical" href="{{ $seo['canonical'] }}" inertia>
            <meta property="og:site_name" content="{{ \App\Support\Seo::SITE_NAME }}" inertia>
            <meta property="og:locale" content="fr_FR" inertia>
            <meta property="og:type" content="website" inertia>
            <meta property="og:title" content="{{ $seo['fullTitle'] }}" inertia>
            <meta property="og:description" content="{{ $seo['description'] }}" inertia>
            <meta property="og:url" content="{{ $seo['canonical'] }}" inertia>
            <meta property="og:image" content="{{ $seo['image'] }}" inertia>
        @else
            <title inertia>{{ config('app.name', 'Laravel') }}</title>
        @endif
        <link rel="icon" type="image/png" href="/images/logo-keynis.png">

        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=barlow:400,500,600,700|barlow-semi-condensed:500,600,700&display=swap" rel="stylesheet" />

        <script>
            window.mediaBaseUrl = @json(rtrim(config('filesystems.disks.public.url') ?? '/storage', '/'));
        </script>

        <!-- Scripts -->
        @routes
        @viteReactRefresh
        @vite(['resources/js/app.jsx', "resources/js/Pages/{$page['component']}.jsx"])
        @inertiaHead
    </head>
    <body class="font-sans antialiased">
        @inertia
    </body>
</html>
