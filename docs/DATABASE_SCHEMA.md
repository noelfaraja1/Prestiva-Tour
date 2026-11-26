# Database schema

MySQL (utf8mb4). Money columns end in `_minor` and hold integer minor units (TZS has no decimals, so 180000 means TZS 180,000). Status columns are plain strings; the allowed values are in the comments. Listings, partners, events and packages use soft deletes. `is_demo` marks seeded rows.

Polymorphic links (`itemable`, `serviceable`, `bookable`) use short type keys: `event`, `property`, `vehicle`, `tour`, `package` (the morph map in `AppServiceProvider`).

Relationships in short: partner has many properties / vehicles / tours; event has many ticket links and many linked services (event_services); package has many items (package_items); trip has many items; booking has many items, status history and payments; payment has many transactions and refunds; each paid booking item has one commission.

## `roles`

- `id()`
- `string('name')->unique() ` — admin | customer | partner | organizer | corporate
- `string('label')`
- `timestamps()`

## `role_user`

- `foreignId('role_id')->constrained()->cascadeOnDelete()`
- `foreignId('user_id')->constrained()->cascadeOnDelete()`
- `primary(['role_id', 'user_id'])`

The same migration adds `phone` (string 30) and `country` (string 60), both nullable, to the stock `users` table.

## `partners`

- `id()`
- `foreignId('user_id')->constrained()->cascadeOnDelete()`
- `string('type', 20) ` — stay | transport | tour
- `string('business_name', 160)`
- `text('description')->nullable()`
- `string('email')->nullable()`
- `string('phone', 30)->nullable()`
- `string('city', 80)->nullable()`
- `string('status', 20)->default('pending') ` — pending | approved | rejected | suspended
- `unsignedSmallInteger('commission_bps')->default(1000)`
- `boolean('is_demo')->default(false)`
- `timestamps()`
- `softDeletes()`
- `index(['type', 'status'])`

## `destinations`

- `id()`
- `string('name', 120)`
- `string('slug', 150)->unique()`
- `string('region', 80)->nullable()`
- `text('description')->nullable()`
- `boolean('is_demo')->default(false)`
- `timestamps()`

## `properties`

- `id()`
- `foreignId('partner_id')->constrained()->cascadeOnDelete()`
- `foreignId('destination_id')->nullable()->constrained()->nullOnDelete()`
- `string('name', 160)`
- `string('slug', 190)->unique()`
- `string('type', 30) ` — hotel | resort | lodge | apartment | villa | guest_house
- `text('description')->nullable()`
- `string('city', 80)->nullable()`
- `unsignedBigInteger('price_minor')->nullable()`
- `string('price_unit', 40)->default('per night')`
- `char('currency', 3)->default('TZS')`
- `string('status', 20)->default('draft') ` — draft | pending_review | published | suspended
- `boolean('is_demo')->default(false)`
- `timestamps()`
- `softDeletes()`
- `index(['status', 'city'])`

## `room_types`

- `id()`
- `foreignId('property_id')->constrained()->cascadeOnDelete()`
- `string('name', 120)`
- `unsignedSmallInteger('capacity')->default(2)`
- `unsignedBigInteger('price_minor')`
- `timestamps()`

## `vehicles`

- `id()`
- `foreignId('partner_id')->constrained()->cascadeOnDelete()`
- `string('name', 160)`
- `string('slug', 190)->unique()`
- `string('category', 30) ` — airport_transfer | private_car | suv | shuttle | bus | safari_vehicle ...
- `unsignedSmallInteger('seats')->default(4)`
- `text('description')->nullable()`
- `string('city', 80)->nullable()`
- `unsignedBigInteger('price_minor')->nullable()`
- `string('price_unit', 40)->default('per trip')`
- `char('currency', 3)->default('TZS')`
- `string('status', 20)->default('draft')`
- `boolean('is_demo')->default(false)`
- `timestamps()`
- `softDeletes()`
- `index(['status', 'city'])`

## `tours`

- `id()`
- `foreignId('partner_id')->constrained()->cascadeOnDelete()`
- `foreignId('destination_id')->nullable()->constrained()->nullOnDelete()`
- `string('name', 160)`
- `string('slug', 190)->unique()`
- `string('type', 30) ` — safari | beach | mountain | cultural | historical | city | marine | day_trip
- `unsignedSmallInteger('duration_days')->default(1)`
- `text('description')->nullable()`
- `string('city', 80)->nullable()`
- `unsignedBigInteger('price_minor')->nullable()`
- `string('price_unit', 40)->default('per person')`
- `char('currency', 3)->default('TZS')`
- `string('status', 20)->default('draft')`
- `boolean('is_demo')->default(false)`
- `timestamps()`
- `softDeletes()`
- `index(['status', 'city'])`

## `events`

- `id()`
- `foreignId('organizer_id')->nullable()->constrained('users')->nullOnDelete()`
- `string('name', 190)`
- `string('slug', 210)->unique()`
- `string('category', 30)`
- `string('city', 80)->nullable()`
- `string('venue', 160)->nullable()`
- `dateTime('starts_at')->nullable()`
- `dateTime('ends_at')->nullable()`
- `text('description')->nullable()`
- `string('status', 20)->default('draft')`
- `string('verification_status', 20)->default('unverified')`
- `string('verification_note', 400)->nullable()`
- `boolean('is_demo')->default(false)`
- `timestamps()`
- `softDeletes()`
- `index(['status', 'category'])`

## `event_ticket_links`

- `id()`
- `foreignId('event_id')->constrained()->cascadeOnDelete()`
- `string('seller_name', 160)`
- `string('url', 500)`
- `timestamps()`

## `packages`

- `id()`
- `string('name', 190)`
- `string('slug', 210)->unique()`
- `string('type', 30) ` — event | safari_stay | beach | weekend | corporate | vip
- `string('city', 80)->nullable()`
- `text('description')->nullable()`
- `unsignedBigInteger('price_minor')->nullable() ` — null = custom quote
- `string('price_unit', 40)->default('per person')`
- `char('currency', 3)->default('TZS')`
- `unsignedBigInteger('supplier_cost_minor')->nullable() ` — admin only, never in public API
- `unsignedInteger('capacity')->nullable()`
- `date('booking_deadline')->nullable()`
- `string('status', 20)->default('draft')`
- `boolean('is_demo')->default(false)`
- `timestamps()`
- `softDeletes()`
- `index(['status', 'type'])`

## `package_items`

- `id()`
- `foreignId('package_id')->constrained()->cascadeOnDelete()`
- `string('itemable_type', 30)`
- `unsignedBigInteger('itemable_id')`
- `unsignedSmallInteger('quantity')->default(1)`
- `timestamps()`
- `unique(['package_id', 'itemable_type', 'itemable_id'])`
- `index(['itemable_type', 'itemable_id'])`

## `event_services`

- `id()`
- `foreignId('event_id')->constrained()->cascadeOnDelete()`
- `string('serviceable_type', 30)`
- `unsignedBigInteger('serviceable_id')`
- `timestamps()`
- `unique(['event_id', 'serviceable_type', 'serviceable_id'], 'event_services_unique')`
- `index(['serviceable_type', 'serviceable_id'])`

## `trips`

- `id()`
- `foreignId('user_id')->nullable()->constrained()->cascadeOnDelete()`
- `uuid('token')->unique()`
- `string('name', 120)->nullable()`
- `timestamps()`

## `trip_items`

- `id()`
- `foreignId('trip_id')->constrained()->cascadeOnDelete()`
- `string('itemable_type', 30)`
- `unsignedBigInteger('itemable_id')`
- `unsignedSmallInteger('quantity')->default(1)`
- `timestamps()`
- `unique(['trip_id', 'itemable_type', 'itemable_id'])`

## `bookings`

- `id()`
- `string('reference', 20)->unique()`
- `foreignId('user_id')->constrained()->cascadeOnDelete()`
- `foreignId('event_id')->nullable()->constrained()->nullOnDelete()`
- `string('status', 30)->default('requested')`
- `string('payment_status', 30)->default('pending')`
- `char('currency', 3)->default('TZS')`
- `unsignedBigInteger('total_minor')->default(0)`
- `unsignedSmallInteger('guests')->default(1)`
- `date('travel_start')->nullable()`
- `date('travel_end')->nullable()`
- `text('notes')->nullable()`
- `string('source', 20)->nullable() ` — trip | direct | group_request
- `dateTime('payment_deadline')->nullable()`
- `timestamps()`
- `index('status')`
- `index('payment_status')`

## `booking_items`

- `id()`
- `foreignId('booking_id')->constrained()->cascadeOnDelete()`
- `foreignId('partner_id')->nullable()->constrained()->nullOnDelete()`
- `string('bookable_type', 30)->nullable()`
- `unsignedBigInteger('bookable_id')->nullable()`
- `string('name', 190) ` — snapshot, so later edits never change past bookings
- `unsignedBigInteger('unit_price_minor')`
- `unsignedSmallInteger('quantity')->default(1)`
- `unsignedBigInteger('line_total_minor')`
- `unsignedBigInteger('supplier_cost_minor')->nullable() ` — per-unit snapshot for package lines
- `string('partner_status', 20)->default('pending') ` — pending | accepted | rejected
- `timestamps()`

## `booking_status_history`

- `id()`
- `foreignId('booking_id')->constrained()->cascadeOnDelete()`
- `string('from_status', 30)->nullable()`
- `string('to_status', 30)`
- `foreignId('actor_id')->nullable()->constrained('users')->nullOnDelete()`
- `string('actor_role', 30)->nullable()`
- `string('reason', 400)->nullable()`
- `timestamps()`

## `group_requests`

- `id()`
- `foreignId('user_id')->nullable()->constrained()->nullOnDelete()`
- `foreignId('event_id')->nullable()->constrained()->nullOnDelete()`
- `string('contact_name', 120)`
- `string('contact_email')`
- `string('contact_phone', 30)->nullable()`
- `string('organization', 160)->nullable()`
- `unsignedInteger('party_size')`
- `date('arrival_date')`
- `date('departure_date')`
- `json('requirements')->nullable()`
- `unsignedBigInteger('budget_minor')->nullable()`
- `char('currency', 3)->default('TZS')`
- `text('notes')->nullable()`
- `string('status', 20)->default('submitted')`
- `timestamps()`

## `quotations`

- `id()`
- `foreignId('group_request_id')->constrained()->cascadeOnDelete()`
- `foreignId('booking_id')->nullable()->constrained()->nullOnDelete()`
- `json('lines') ` — [{description, amount_minor}]
- `unsignedBigInteger('total_minor')`
- `char('currency', 3)->default('TZS')`
- `date('valid_until')->nullable()`
- `string('status', 20)->default('sent') ` — sent | accepted | declined | superseded
- `text('notes')->nullable()`
- `timestamps()`

## `payments`

- `id()`
- `foreignId('booking_id')->constrained()->cascadeOnDelete()`
- `unsignedBigInteger('amount_minor')`
- `char('currency', 3)->default('TZS')`
- `string('status', 30)->default('pending')`
- `string('provider', 30)->default('mock')`
- `timestamps()`

## `payment_transactions`

- `id()`
- `foreignId('payment_id')->constrained()->cascadeOnDelete()`
- `string('provider', 30)`
- `string('reference', 60)->unique()`
- `string('status', 20)->default('pending') ` — pending | paid | failed
- `json('payload')->nullable()`
- `dateTime('verified_at')->nullable()`
- `timestamps()`

## `refunds`

- `id()`
- `foreignId('payment_id')->constrained()->cascadeOnDelete()`
- `foreignId('admin_id')->nullable()->constrained('users')->nullOnDelete()`
- `unsignedBigInteger('amount_minor')`
- `string('reason', 400)`
- `timestamps()`

## `commissions`

- `id()`
- `foreignId('booking_item_id')->constrained()->cascadeOnDelete()`
- `foreignId('partner_id')->constrained()->cascadeOnDelete()`
- `unsignedSmallInteger('rate_bps')`
- `unsignedBigInteger('amount_minor')`
- `string('status', 20)->default('accrued') ` — accrued | settled | reversed
- `timestamps()`

## `inquiries`

- `id()`
- `string('type', 20) ` — contact | partner | investor | sponsor | advertiser | corporate
- `string('name', 120)`
- `string('email')`
- `string('phone', 30)->nullable()`
- `string('organization', 160)->nullable()`
- `text('message')`
- `json('payload')->nullable()`
- `string('status', 20)->default('new') ` — new | in_progress | closed
- `timestamps()`
- `index(['type', 'status'])`

## Added for the website (migration `2026_11_04_100001_add_images_and_featured_flags`)

| Table | New columns |
|---|---|
| events, properties, vehicles, tours, packages, destinations | `image_url` (link or path inside /public), `image_alt`, `scene` (built-in illustration name) |
| events, tours, packages | `is_featured` (shown first on the home page) |
| events | `highlights` (JSON list), `gallery` (JSON list of picture sources) |
