<?php

namespace App\Support;

/**
 * Builds the title, description, share picture and structured data for one page.
 * The layout reads the result, so each controller only says what is special about its page.
 */
class Seo
{
    /**
     * @param  array<int, array<string, mixed>>  $jsonLd  Extra structured-data blocks for this page.
     * @return array<string, mixed>
     */
    public static function page(
        string $title,
        ?string $description = null,
        ?string $image = null,
        string $type = 'website',
        array $jsonLd = [],
        bool $index = true,
    ): array {
        $site = config('prestiva.site');

        return [
            'title' => $title === $site['name'] ? $site['name'].' | '.$site['tagline'] : $title.' | '.$site['name'],
            'description' => str($description ?: $site['description'])->squish()->limit(158)->toString(),
            'image' => $image ?: Image::configured('og_cover', 'hero'),
            'type' => $type,
            'jsonLd' => $jsonLd,
            'index' => $index,
        ];
    }

    /** Organization + website data, included on every page. */
    public static function organization(): array
    {
        $site = config('prestiva.site');

        return [
            '@context' => 'https://schema.org',
            '@type' => 'TravelAgency',
            'name' => $site['legal_name'],
            'url' => url('/'),
            'logo' => asset('icon-512.png'),
            'description' => $site['description'],
            'email' => $site['email'],
            'address' => ['@type' => 'PostalAddress', 'addressLocality' => 'Dar es Salaam', 'addressCountry' => 'TZ'],
            'areaServed' => 'Tanzania',
            'sameAs' => array_values(array_filter($site['social'])),
        ];
    }
}
