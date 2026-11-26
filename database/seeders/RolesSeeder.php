<?php

namespace Database\Seeders;

use App\Models\Role;
use Illuminate\Database\Seeder;

class RolesSeeder extends Seeder
{
    public function run(): void
    {
        $roles = [
            'admin' => 'Administrator',
            'customer' => 'Customer',
            'partner' => 'Partner (stay, transport or tour business)',
            'organizer' => 'Event organizer',
            'corporate' => 'Corporate or delegation client',
        ];

        foreach ($roles as $name => $label) {
            Role::updateOrCreate(['name' => $name], ['label' => $label]);
        }
    }
}
