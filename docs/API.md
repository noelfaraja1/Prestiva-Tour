# API reference

Base URL: `/api`. All responses are JSON (the `ForceJson` middleware sets `Accept`). Rate limits: 120 requests/min in general, 10/min on login, register and public forms.

**Auth**: Laravel Sanctum bearer tokens. `POST /auth/login` returns `{ user, token }`; send `Authorization: Bearer <token>`.
**Guests**: `POST /trip/items` returns a `token`; send it as `X-Trip-Token` on later trip calls, and call `POST /trip/merge` after signing in.
**Money** objects look like `{ "amount": 180000, "currency": "TZS", "display": "TZS 180,000", "unit": "per night" }`. A `null` price means "quote only".
**Errors**: 401 not signed in, 403 not allowed, 404 not found (including unpublished listings), 422 validation or rule breach (for example an illegal booking status change).

## Public

| Method | Path | Notes |
|---|---|---|
| GET | `/health` | `{status:"ok"}` |
| POST | `/auth/register` | `name, email, password, password_confirmation`, optional `role` (`customer`, `corporate`, `organizer`, `partner`); partners also send `business_name, partner_type` (`stay`, `transport`, `tour`) and start as `pending` |
| POST | `/auth/login` | `email, password` |
| GET | `/events` `/stays` `/transport` `/tours` `/packages` | Lists, with filters such as `city`, `category` / `type`, `q`, `page` |
| GET | `/events/{slug}` (and the same for the other four) | Detail plus `related` (cross-linked items). Events include `ticket_links` (external sellers only) and `verification_status` |
| GET | `/related/{kind}/{id}` | `kind` is `event`, `property`, `vehicle`, `tour` or `package` |
| GET | `/destinations`, `/destinations/{slug}` | |
| GET | `/search?q=` | Grouped by type; `q` needs 2+ characters |
| POST | `/inquiries` | `type` (`contact`, `partner`, `investor`, `sponsor`, `advertiser`, `corporate`), `name, email, message` |
| POST | `/group-requests` | Guests allowed: contact details, `party_size`, `arrival_date`, `departure_date`, optional `event_id`, `requirements`, `budget_minor` |

## My Trip (guest token or signed in)

| Method | Path | Notes |
|---|---|---|
| GET | `/trip` | Items, `estimated_total`, suggested add-ons |
| POST | `/trip/items` | `kind, id, quantity` |
| PATCH / DELETE | `/trip/items/{item}` | Change quantity / remove |
| DELETE | `/trip` | Empty the trip |

## Customer (signed in)

Public adverts: `GET /ads` lists live campaigns (active, paid and inside their dates). `POST /ads/{id}/track` counts a view or tap, with `event: impression` or `click`. Campaigns are managed at `/admin/ads` on the website.

| Method | Path | Notes |
|---|---|---|
| POST | `/trip/merge` | Moves the guest trip (by `X-Trip-Token`) into the account |
| POST | `/trip/checkout` | Creates one booking in `partner_review`. Fails (422) if the trip is empty or holds a quote-only item |
| GET / POST | `/bookings` | List mine / create a single-item booking (`kind, id, quantity, guests`) |
| GET | `/bookings/{id}` | Owner or admin; includes lines and status history |
| POST | `/bookings/{id}/cancel` | Only before payment |
| POST | `/bookings/{id}/pay` | Only in `awaiting_payment`. Optional `currency`, one of the booking's `payment_options` (TZS by default; USD when `USD_TZS_RATE` is set). The rate is fixed when the payment starts. Returns a payment `reference` |
| GET | `/payments/{reference}` | |
| POST | `/payments/{reference}/mock-outcome` | `outcome: success` or `failure`. Mock provider only; the server verifies and applies the result |
| GET | `/group-requests`, `/group-requests/{id}` | Mine, with quotations |
| POST | `/group-requests/{id}/accept`, `/decline` | Accepting a quotation creates a booking |
| GET | `/auth/me`; POST `/auth/logout` | |

## Partner (`partner` role)

| Method | Path | Notes |
|---|---|---|
| GET / POST | `/partner/listings` | Create goes to `pending_review`. Pending or suspended partners get 403 |
| PUT / DELETE | `/partner/listings/{id}` | Own listings only |
| GET | `/partner/bookings` | Bookings that contain my items |
| POST | `/partner/bookings/{id}/respond` | `decision: accept` or `reject`. The booking moves to `awaiting_payment` only when every partner line is accepted |
| GET | `/partner/earnings` | Gross, commission and net for my lines |

## Organizer (`organizer` role)

| Method | Path | Notes |
|---|---|---|
| GET / POST | `/organizer/events` | Create as draft |
| PUT | `/organizer/events/{id}` | |
| POST | `/organizer/events/{id}/submit` | Sends for admin review |
| GET | `/organizer/events/{id}/demand` | Aggregate counts only, no customer details |

## Admin (`admin` role)

| Method | Path | Notes |
|---|---|---|
| GET | `/admin/overview`, `/admin/finance` | Finance returns `gross_booking_value`, `cash_collected`, `supplier_payable`, `prestiva_revenue`, `unallocated` and refunds |
| GET | `/admin/partners` | |
| POST | `/admin/partners/{id}/approve`, `/reject`, `/suspend` | |
| PATCH | `/admin/partners/{id}/commission` | `commission_bps` |
| GET | `/admin/listings/pending` | |
| POST | `/admin/listings/{kind}/{id}/publish`, `/reject` | `kind` is `property`, `vehicle`, `tour`, `event` or `package` |
| POST | `/admin/events/{id}/verify` | Sets verification status and note |
| POST / DELETE | `/admin/events/{id}/services`, `/admin/events/{id}/services/{kind}/{id}` | Link or unlink a stay, vehicle, tour or package |
| GET POST PUT DELETE | `/admin/packages` | Includes supplier cost (admin only) |
| GET | `/admin/bookings`, `/admin/bookings/{id}` | |
| POST | `/admin/bookings/{id}/transition` | `to`. Legal moves only; `paid` can never be set by hand |
| POST | `/admin/bookings/{id}/open-payment` | Opens payment for a partner-confirmed booking |
| POST | `/admin/bookings/{id}/refund` | `reason`. Reverses commissions |
| GET | `/admin/group-requests`; POST `/admin/group-requests/{id}/quotation` | Quotation: `lines[{description, amount_minor}]`, `valid_until` |
| GET | `/admin/inquiries`; PATCH `/admin/inquiries/{id}` | Update status |

Field names above are summarised from the controllers' validation rules; check the controller for the exact optional fields.

## Booking statuses

`requested → partner_review → confirmed_by_partner → awaiting_payment → paid → confirmed → in_progress → completed`

Side exits: `rejected`, `expired`, `cancelled` (before payment) and `refunded` (after payment). Closed states have no next step. Payment status is separate: `pending`, `paid`, `failed`, `refunded`, `partially_refunded`.
