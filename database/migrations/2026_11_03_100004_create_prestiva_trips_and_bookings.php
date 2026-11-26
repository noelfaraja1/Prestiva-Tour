<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // "My Trip": works for guests (token) and signed-in users.
        Schema::create('trips', function (Blueprint $t) {
            $t->id();
            $t->foreignId('user_id')->nullable()->constrained()->cascadeOnDelete();
            $t->uuid('token')->unique();
            $t->string('name', 120)->nullable();
            $t->timestamps();
        });

        Schema::create('trip_items', function (Blueprint $t) {
            $t->id();
            $t->foreignId('trip_id')->constrained()->cascadeOnDelete();
            $t->string('itemable_type', 30);
            $t->unsignedBigInteger('itemable_id');
            $t->unsignedSmallInteger('quantity')->default(1);
            $t->timestamps();
            $t->unique(['trip_id', 'itemable_type', 'itemable_id']);
        });

        Schema::create('bookings', function (Blueprint $t) {
            $t->id();
            $t->string('reference', 20)->unique();
            $t->foreignId('user_id')->constrained()->cascadeOnDelete();
            $t->foreignId('event_id')->nullable()->constrained()->nullOnDelete();
            $t->string('status', 30)->default('requested');
            $t->string('payment_status', 30)->default('pending');
            $t->char('currency', 3)->default('TZS');
            $t->unsignedBigInteger('total_minor')->default(0);
            $t->unsignedSmallInteger('guests')->default(1);
            $t->date('travel_start')->nullable();
            $t->date('travel_end')->nullable();
            $t->text('notes')->nullable();
            $t->string('source', 20)->nullable(); // trip | direct | group_request
            $t->dateTime('payment_deadline')->nullable();
            $t->timestamps();
            $t->index('status');
            $t->index('payment_status');
        });

        Schema::create('booking_items', function (Blueprint $t) {
            $t->id();
            $t->foreignId('booking_id')->constrained()->cascadeOnDelete();
            $t->foreignId('partner_id')->nullable()->constrained()->nullOnDelete();
            $t->string('bookable_type', 30)->nullable();
            $t->unsignedBigInteger('bookable_id')->nullable();
            $t->string('name', 190); // snapshot, so later edits never change past bookings
            $t->unsignedBigInteger('unit_price_minor');
            $t->unsignedSmallInteger('quantity')->default(1);
            $t->unsignedBigInteger('line_total_minor');
            $t->unsignedBigInteger('supplier_cost_minor')->nullable(); // per-unit snapshot for package lines
            $t->string('partner_status', 20)->default('pending'); // pending | accepted | rejected
            $t->timestamps();
        });

        Schema::create('booking_status_history', function (Blueprint $t) {
            $t->id();
            $t->foreignId('booking_id')->constrained()->cascadeOnDelete();
            $t->string('from_status', 30)->nullable();
            $t->string('to_status', 30);
            $t->foreignId('actor_id')->nullable()->constrained('users')->nullOnDelete();
            $t->string('actor_role', 30)->nullable();
            $t->string('reason', 400)->nullable();
            $t->timestamps();
        });

        Schema::create('group_requests', function (Blueprint $t) {
            $t->id();
            $t->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $t->foreignId('event_id')->nullable()->constrained()->nullOnDelete();
            $t->string('contact_name', 120);
            $t->string('contact_email');
            $t->string('contact_phone', 30)->nullable();
            $t->string('organization', 160)->nullable();
            $t->unsignedInteger('party_size');
            $t->date('arrival_date');
            $t->date('departure_date');
            $t->json('requirements')->nullable();
            $t->unsignedBigInteger('budget_minor')->nullable();
            $t->char('currency', 3)->default('TZS');
            $t->text('notes')->nullable();
            // submitted | under_review | quoted | accepted | paid | fulfilled | cancelled
            $t->string('status', 20)->default('submitted');
            $t->timestamps();
        });

        Schema::create('quotations', function (Blueprint $t) {
            $t->id();
            $t->foreignId('group_request_id')->constrained()->cascadeOnDelete();
            $t->foreignId('booking_id')->nullable()->constrained()->nullOnDelete();
            $t->json('lines'); // [{description, amount_minor}]
            $t->unsignedBigInteger('total_minor');
            $t->char('currency', 3)->default('TZS');
            $t->date('valid_until')->nullable();
            $t->string('status', 20)->default('sent'); // sent | accepted | declined | superseded
            $t->text('notes')->nullable();
            $t->timestamps();
        });
    }

    public function down(): void
    {
        foreach (['quotations', 'group_requests', 'booking_status_history', 'booking_items', 'bookings', 'trip_items', 'trips'] as $table) {
            Schema::dropIfExists($table);
        }
    }
};
