<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('payments', function (Blueprint $t) {
            $t->id();
            $t->foreignId('booking_id')->constrained()->cascadeOnDelete();
            $t->unsignedBigInteger('amount_minor');
            $t->char('currency', 3)->default('TZS');
            $t->string('status', 30)->default('pending');
            $t->string('provider', 30)->default('mock');
            $t->timestamps();
        });

        Schema::create('payment_transactions', function (Blueprint $t) {
            $t->id();
            $t->foreignId('payment_id')->constrained()->cascadeOnDelete();
            $t->string('provider', 30);
            $t->string('reference', 60)->unique();
            $t->string('status', 20)->default('pending'); // pending | paid | failed
            $t->json('payload')->nullable();
            $t->dateTime('verified_at')->nullable();
            $t->timestamps();
        });

        Schema::create('refunds', function (Blueprint $t) {
            $t->id();
            $t->foreignId('payment_id')->constrained()->cascadeOnDelete();
            $t->foreignId('admin_id')->nullable()->constrained('users')->nullOnDelete();
            $t->unsignedBigInteger('amount_minor');
            $t->string('reason', 400);
            $t->timestamps();
        });

        Schema::create('commissions', function (Blueprint $t) {
            $t->id();
            $t->foreignId('booking_item_id')->constrained()->cascadeOnDelete();
            $t->foreignId('partner_id')->constrained()->cascadeOnDelete();
            $t->unsignedSmallInteger('rate_bps');
            $t->unsignedBigInteger('amount_minor');
            $t->string('status', 20)->default('accrued'); // accrued | settled | reversed
            $t->timestamps();
        });

        Schema::create('inquiries', function (Blueprint $t) {
            $t->id();
            $t->string('type', 20); // contact | partner | investor | sponsor | advertiser | corporate
            $t->string('name', 120);
            $t->string('email');
            $t->string('phone', 30)->nullable();
            $t->string('organization', 160)->nullable();
            $t->text('message');
            $t->json('payload')->nullable();
            $t->string('status', 20)->default('new'); // new | in_progress | closed
            $t->timestamps();
            $t->index(['type', 'status']);
        });
    }

    public function down(): void
    {
        foreach (['inquiries', 'commissions', 'refunds', 'payment_transactions', 'payments'] as $table) {
            Schema::dropIfExists($table);
        }
    }
};
