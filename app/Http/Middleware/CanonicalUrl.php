<?php

namespace App\Http\Middleware;

use App\Support\Seo;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Symfony\Component\HttpFoundation\Response;

/**
 * Keeps Google on one URL per page.
 *
 * - The Render origin (keynis-group-xxxx.onrender.com) serves the same site
 *   as www.keynisgroup.ci: it is 301-redirected to APP_URL (except /up, which
 *   the health check and keep-alive pings hit directly).
 * - "/trading/" and "/trading" were two 200 pages: the trailing slash is
 *   301-redirected away (`php artisan serve` ignores public/.htaccess).
 * - Non-public pages get an X-Robots-Tag: noindex header.
 */
class CanonicalUrl
{
    public function handle(Request $request, Closure $next): Response
    {
        if ($request->isMethod('GET') || $request->isMethod('HEAD')) {
            if ($redirect = $this->redirectTarget($request)) {
                return redirect()->away($redirect, 301);
            }
        }

        $response = $next($request);

        if (Seo::isNoindex($request)) {
            $response->headers->set('X-Robots-Tag', 'noindex, nofollow');
        }

        return $response;
    }

    private function redirectTarget(Request $request): ?string
    {
        $appUrl = rtrim((string) config('app.url'), '/');
        $appHost = parse_url($appUrl, PHP_URL_HOST);
        $onRenderHost = Str::endsWith($request->getHost(), '.onrender.com');
        $rawPath = parse_url($request->getRequestUri(), PHP_URL_PATH) ?? '/';
        $hasTrailingSlash = $rawPath !== '/' && Str::endsWith($rawPath, '/');

        if ($request->is('up') || ! $appHost) {
            return null;
        }

        if (! $onRenderHost && ! $hasTrailingSlash) {
            return null;
        }

        $path = rtrim($rawPath, '/');
        $query = $request->getQueryString();

        return $appUrl.($path === '' ? '/' : $path).($query ? '?'.$query : '');
    }
}
