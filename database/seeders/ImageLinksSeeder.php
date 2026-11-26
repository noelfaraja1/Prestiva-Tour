<?php

namespace Database\Seeders;

use App\Models\Destination;
use App\Models\Event;
use App\Models\Package;
use App\Models\Property;
use App\Models\Tour;
use App\Models\Vehicle;
use Illuminate\Database\Seeder;

/**
 * Copies the picture sources written in database/image-links.php onto the matching records.
 *
 *   php artisan db:seed --class=ImageLinksSeeder
 *
 * Only rows that have a picture filled in are applied, so it is safe to run repeatedly
 * and never erases pictures that were set in the admin area.
 */
class ImageLinksSeeder extends Seeder
{
    /** Section in image-links.php => model that owns the slugs. */
    private const SECTIONS = [
        'events' => Event::class,
        'stays' => Property::class,
        'transport' => Vehicle::class,
        'tours' => Tour::class,
        'packages' => Package::class,
        'destinations' => Destination::class,
    ];

    public function run(): void
    {
        $links = require database_path('image-links.php');
        $applied = 0;

        foreach (self::SECTIONS as $section => $model) {
            foreach ($links[$section] ?? [] as $slug => $row) {
                $image = trim((string) ($row['image'] ?? ''));

                // A path inside /public whose file is not there yet would show a broken picture.
                // Skip it (the illustration stays) and say so; run this again once the file is copied in.
                if ($image !== '' && ! preg_match('#^(https?:)?//#i', $image) && ! is_file(public_path(ltrim($image, '/')))) {
                    $this->command?->warn("Skipped {$section}/{$slug}: file public/".ltrim($image, '/').' not found.');
                    $image = '';
                }
                $gallery = array_values(array_filter(
                    array_map('trim', $row['gallery'] ?? []),
                    fn ($source) => $source !== ''
                ));

                if ($image === '' && $gallery === []) {
                    continue;
                }

                $changes = [];
                if ($image !== '') {
                    $changes['image_url'] = $image;
                    $changes['image_alt'] = $row['alt'] ?? null;
                }
                if ($gallery !== [] && $model === Event::class) {
                    $changes['gallery'] = $gallery;
                }

                $applied += $model::query()->where('slug', $slug)->update(
                    $model === Event::class && isset($changes['gallery'])
                        ? array_merge($changes, ['gallery' => json_encode($gallery)])
                        : $changes
                );
            }
        }

        $this->command?->info("Image sources applied to {$applied} record(s).");
    }
}
