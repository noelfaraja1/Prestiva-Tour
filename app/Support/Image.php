<?php

namespace App\Support;

/**
 * Turns an "image source" into a URL the browser can load.
 *
 * An image source is whatever you type into an `image_url` field. It can be:
 *   - a full link          https://images.example.com/serengeti.jpg
 *   - a file under /public images/events/afcon.jpg   (served from public/images/events/afcon.jpg)
 *   - empty                a built-in illustration is shown until you add a real photo
 */
class Image
{
    /** Illustrations shipped in public/images/placeholders/. */
    public const SCENES = [
        'hero', 'traveller', 'lake', 'island', 'beach', 'town', 'lagoon', 'mountain',
        'savanna', 'hotel', 'city', 'stadium', 'track', 'runner', 'stage', 'crown',
    ];

    /** Illustration used when a record has no `scene` of its own. */
    public const DEFAULT_SCENES = [
        'Event' => 'stadium',
        'Property' => 'hotel',
        'Vehicle' => 'city',
        'Tour' => 'savanna',
        'Package' => 'island',
        'Destination' => 'town',
    ];

    /** Resolve an image source (or a placeholder scene when empty) to a loadable URL. */
    public static function url(?string $source, ?string $scene = null): string
    {
        $source = trim((string) $source);

        if ($source === '') {
            return self::placeholder($scene);
        }

        // Absolute links and protocol-relative links are used as they are.
        if (preg_match('#^(https?:)?//#i', $source) || str_starts_with($source, 'data:image/')) {
            return $source;
        }

        // Anything else is a path inside the /public folder.
        return asset(ltrim($source, '/'));
    }

    /** URL of a built-in illustration. Unknown names fall back to the hero scene. */
    public static function placeholder(?string $scene = null): string
    {
        $scene = in_array($scene, self::SCENES, true) ? $scene : 'hero';

        return asset("images/placeholders/{$scene}.svg");
    }

    /** True when a real photo has been supplied (not just the built-in illustration). */
    public static function isReal(?string $source): bool
    {
        return trim((string) $source) !== '';
    }

    /**
     * Resolve a fixed page image (hero, promo...) from config/prestiva.php,
     * which reads the IMAGE_* keys in .env.
     */
    public static function configured(string $key, string $scene = 'hero'): string
    {
        return self::url(config("prestiva.images.{$key}"), $scene);
    }
}
