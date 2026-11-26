<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call(RolesSeeder::class);

        // Demo users, partners and listings never go to production.
        if (! app()->environment('production')) {
            $this->call(DemoDataSeeder::class);
        }

        // Applies picture links filled in at database/image-links.php (does nothing while it is empty).
        $this->call(ImageLinksSeeder::class);
    }
}
