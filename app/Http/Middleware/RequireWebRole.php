<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Role check for website pages (the API has RequireRole, which answers in JSON).
 * Use after "auth":  ['auth', RequireWebRole::class.':admin']
 */
class RequireWebRole
{
    public function handle(Request $request, Closure $next, string ...$roles): Response
    {
        abort_unless($request->user()?->hasRole(...$roles), 403, 'You do not have access to this area.');

        return $next($request);
    }
}
