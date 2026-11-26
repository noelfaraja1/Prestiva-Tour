<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('partners', function (Blueprint $t) {
            $t->id();
            $t->foreignId('user_id')->constrained()->cascadeOnDelete();
            $t->string('type', 20); // stay | transport | tour
            $t->string('business_name', 160);
            $t->text('description')->nullable();
            $t->string('email')->nullable();
            $t->string('phone', 30)->nullable();
            $t->string('city', 80)->nullable();
            $t->string('status', 20)->default('pending'); // pending | approved | rejected | suspended
            $t->unsignedSmallInteger('commission_bps')->default(1000);
            $t->boolean('is_demo')->default(false);
            $t->timestamps();
            $t->softDeletes();
            $t->index(['type', 'status']);
        });

        Schema::create('destinations', function (Blueprint $t) {
            $t->id();
            $t->string('name', 120);
            $t->string('slug', 150)->unique();
            $t->string('region', 80)->nullable();
            $t->text('description')->nullable();
            $t->boolean('is_demo')->default(false);
            $t->timestamps();
        });

        Schema::create('properties', function (Blueprint $t) {
            $t->id();
            $t->foreignId('partner_id')->constrained()->cascadeOnDelete();
            $t->foreignId('destination_id')->nullable()->constrained()->nullOnDelete();
            $t->string('name', 160);
            $t->string('slug', 190)->unique();
            $t->string('type', 30); // hotel | resort | lodge | apartment | villa | guest_house
            $t->text('description')->nullable();
            $t->string('city', 80)->nullable();
            $t->unsignedBigInteger('price_minor')->nullable();
            $t->string('price_unit', 40)->default('per night');
            $t->char('currency', 3)->default('TZS');
            $t->string('status', 20)->default('draft'); // draft | pending_review | published | suspended
            $t->boolean('is_demo')->default(false);
            $t->timestamps();
            $t->softDeletes();
            $t->index(['status', 'city']);
        });

        Schema::create('room_types', function (Blueprint $t) {
            $t->id();
            $t->foreignId('property_id')->constrained()->cascadeOnDelete();
            $t->string('name', 120);
            $t->unsignedSmallInteger('capacity')->default(2);
            $t->unsignedBigInteger('price_minor');
            $t->timestamps();
        });

        Schema::create('vehicles', function (Blueprint $t) {
            $t->id();
            $t->foreignId('partner_id')->constrained()->cascadeOnDelete();
            $t->string('name', 160);
            $t->string('slug', 190)->unique();
            $t->string('category', 30); // airport_transfer | private_car | suv | shuttle | bus | safari_vehicle ...
            $t->unsignedSmallInteger('seats')->default(4);
            $t->text('description')->nullable();
            $t->string('city', 80)->nullable();
            $t->unsignedBigInteger('price_minor')->nullable();
            $t->string('price_unit', 40)->default('per trip');
            $t->char('currency', 3)->default('TZS');
            $t->string('status', 20)->default('draft');
            $t->boolean('is_demo')->default(false);
            $t->timestamps();
            $t->softDeletes();
            $t->index(['status', 'city']);
        });

        Schema::create('tours', function (Blueprint $t) {
            $t->id();
            $t->foreignId('partner_id')->constrained()->cascadeOnDelete();
            $t->foreignId('destination_id')->nullable()->constrained()->nullOnDelete();
            $t->string('name', 160);
            $t->string('slug', 190)->unique();
            $t->string('type', 30); // safari | beach | mountain | cultural | historical | city | marine | day_trip
            $t->unsignedSmallInteger('duration_days')->default(1);
            $t->text('description')->nullable();
            $t->string('city', 80)->nullable();
            $t->unsignedBigInteger('price_minor')->nullable();
            $t->string('price_unit', 40)->default('per person');
            $t->char('currency', 3)->default('TZS');
            $t->string('status', 20)->default('draft');
            $t->boolean('is_demo')->default(false);
            $t->timestamps();
            $t->softDeletes();
            $t->index(['status', 'city']);
        });
    }

    public function down(): void
    {
        foreach (['tours', 'vehicles', 'room_types', 'properties', 'destinations', 'partners'] as $table) {
            Schema::dropIfExists($table);
        }
    }
};
