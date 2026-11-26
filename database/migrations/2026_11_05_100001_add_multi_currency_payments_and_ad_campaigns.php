<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // A payment can now be charged in another currency. The value in the booking's own
        // currency is kept beside it, so finance totals never add different currencies together.
        Schema::table('payments', function (Blueprint $t) {
            $t->unsignedBigInteger('base_amount_minor')->nullable()->after('currency');
            $t->unsignedInteger('exchange_rate')->nullable()->after('base_amount_minor');
        });
        DB::table('payments')->update(['base_amount_minor' => DB::raw('amount_minor')]);

        Schema::table('refunds', function (Blueprint $t) {
            $t->char('currency', 3)->default('TZS')->after('amount_minor');
            $t->unsignedBigInteger('base_amount_minor')->nullable()->after('currency');
        });
        DB::table('refunds')->update(['base_amount_minor' => DB::raw('amount_minor')]);

        Schema::create('ad_campaigns', function (Blueprint $t) {
            $t->id();
            $t->string('kind', 20)->default('ad'); // ad | sponsorship
            $t->string('advertiser', 120);
            $t->string('placement', 30); // see AdCampaign::PLACEMENTS
            $t->foreignId('event_id')->nullable()->constrained()->nullOnDelete();
            $t->string('headline', 120);
            $t->string('body', 240);
            $t->string('action_label', 40)->default('Learn more');
            $t->string('url');
            $t->dateTime('starts_at')->nullable();
            $t->dateTime('ends_at')->nullable();
            $t->string('status', 20)->default('active'); // active | paused
            $t->unsignedBigInteger('price_minor')->default(0);
            $t->char('currency', 3)->default('TZS');
            $t->string('payment_status', 20)->default('unpaid'); // unpaid | paid
            $t->unsignedBigInteger('impressions')->default(0);
            $t->unsignedBigInteger('clicks')->default(0);
            $t->timestamps();
            $t->index(['placement', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('ad_campaigns');

        Schema::table('refunds', function (Blueprint $t) {
            $t->dropColumn(['currency', 'base_amount_minor']);
        });
        Schema::table('payments', function (Blueprint $t) {
            $t->dropColumn(['base_amount_minor', 'exchange_rate']);
        });
    }
};
