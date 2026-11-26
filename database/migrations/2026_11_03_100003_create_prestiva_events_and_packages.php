<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('events', function (Blueprint $t) {
            $t->id();
            $t->foreignId('organizer_id')->nullable()->constrained('users')->nullOnDelete();
            $t->string('name', 190);
            $t->string('slug', 210)->unique();
            $t->string('category', 30);
            $t->string('city', 80)->nullable();
            $t->string('venue', 160)->nullable();
            $t->dateTime('starts_at')->nullable();
            $t->dateTime('ends_at')->nullable();
            $t->text('description')->nullable();
            // draft | pending_review | published | ongoing | completed | cancelled
            $t->string('status', 20)->default('draft');
            // Prestiva never claims an event is official without a source.
            $t->string('verification_status', 20)->default('unverified');
            $t->string('verification_note', 400)->nullable();
            $t->boolean('is_demo')->default(false);
            $t->timestamps();
            $t->softDeletes();
            $t->index(['status', 'category']);
        });

        // Tickets are never sold by Prestiva. These are links to authorized sellers only.
        Schema::create('event_ticket_links', function (Blueprint $t) {
            $t->id();
            $t->foreignId('event_id')->constrained()->cascadeOnDelete();
            $t->string('seller_name', 160);
            $t->string('url', 500);
            $t->timestamps();
        });

        Schema::create('packages', function (Blueprint $t) {
            $t->id();
            $t->string('name', 190);
            $t->string('slug', 210)->unique();
            $t->string('type', 30); // event | safari_stay | beach | weekend | corporate | vip
            $t->string('city', 80)->nullable();
            $t->text('description')->nullable();
            $t->unsignedBigInteger('price_minor')->nullable(); // null = custom quote
            $t->string('price_unit', 40)->default('per person');
            $t->char('currency', 3)->default('TZS');
            $t->unsignedBigInteger('supplier_cost_minor')->nullable(); // admin only, never in public API
            $t->unsignedInteger('capacity')->nullable();
            $t->date('booking_deadline')->nullable();
            $t->string('status', 20)->default('draft');
            $t->boolean('is_demo')->default(false);
            $t->timestamps();
            $t->softDeletes();
            $t->index(['status', 'type']);
        });

        Schema::create('package_items', function (Blueprint $t) {
            $t->id();
            $t->foreignId('package_id')->constrained()->cascadeOnDelete();
            $t->string('itemable_type', 30);
            $t->unsignedBigInteger('itemable_id');
            $t->unsignedSmallInteger('quantity')->default(1);
            $t->timestamps();
            $t->unique(['package_id', 'itemable_type', 'itemable_id']);
            $t->index(['itemable_type', 'itemable_id']);
        });

        // Links an event to the stays, transport, tours and packages around it.
        Schema::create('event_services', function (Blueprint $t) {
            $t->id();
            $t->foreignId('event_id')->constrained()->cascadeOnDelete();
            $t->string('serviceable_type', 30);
            $t->unsignedBigInteger('serviceable_id');
            $t->timestamps();
            $t->unique(['event_id', 'serviceable_type', 'serviceable_id'], 'event_services_unique');
            $t->index(['serviceable_type', 'serviceable_id']);
        });
    }

    public function down(): void
    {
        foreach (['event_services', 'package_items', 'packages', 'event_ticket_links', 'events'] as $table) {
            Schema::dropIfExists($table);
        }
    }
};
