<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Image sources and "featured" flags.
 *
 *  image_url  full link (https://...) or a path inside /public (images/events/afcon.jpg). Empty = illustration.
 *  image_alt  short description for screen readers and search engines.
 *  scene      which built-in illustration to show while there is no photo (see App\Support\Image::SCENES).
 */
return new class extends Migration
{
    /** Tables that get a cover picture. */
    private const IMAGE_TABLES = ['events', 'properties', 'vehicles', 'tours', 'packages', 'destinations'];

    /** Tables whose records can be pinned to the home page. */
    private const FEATURED_TABLES = ['events', 'tours', 'packages'];

    public function up(): void
    {
        foreach (self::IMAGE_TABLES as $table) {
            Schema::table($table, function (Blueprint $t) {
                $t->string('image_url', 600)->nullable();
                $t->string('image_alt', 190)->nullable();
                $t->string('scene', 20)->nullable();
            });
        }

        foreach (self::FEATURED_TABLES as $table) {
            Schema::table($table, function (Blueprint $t) {
                $t->boolean('is_featured')->default(false);
            });
        }

        Schema::table('events', function (Blueprint $t) {
            $t->json('highlights')->nullable(); // list of short bullet points for the event page
            $t->json('gallery')->nullable();    // list of extra picture sources for the event page
        });
    }

    public function down(): void
    {
        Schema::table('events', function (Blueprint $t) {
            $t->dropColumn(['highlights', 'gallery']);
        });

        foreach (self::FEATURED_TABLES as $table) {
            Schema::table($table, function (Blueprint $t) {
                $t->dropColumn('is_featured');
            });
        }

        foreach (self::IMAGE_TABLES as $table) {
            Schema::table($table, function (Blueprint $t) {
                $t->dropColumn(['image_url', 'image_alt', 'scene']);
            });
        }
    }
};
