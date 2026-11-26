# Prestiva (Laravel: website + API + MySQL)

Prestiva Limited MVP, an event-first travel and hospitality platform for Tanzania. **One Laravel project** holds the website (Blade pages) and the JSON API, so everything links together without a separate front-end app.

## Status (read this first)

- All **98 PHP files** pass `php -l`, all **31 Blade templates** pass a syntax check, the Tailwind stylesheet builds, and the pure rules (money, commission maths, booking state machine) were checked with a standalone script.
- **The migrations, the feature tests and the running site have not been executed.** The workspace this was built in cannot reach Packagist, so Laravel could not be installed there. Expect to fix a few small things on first run. `php artisan test` is the fastest way to find them.
- Payments use a **mock provider**. Nothing real is charged.
- The seeded events, hotels and prices are **sample data** (flagged `is_demo`). Event dates are left empty on purpose and show "Dates to be confirmed".

## Quick start

Requirements: PHP 8.2+, Composer, MySQL (XAMPP, Laragon, any local MySQL). SQLite also works.

```bash
php setup.php                  # MySQL, creates ./prestiva-api
php setup.php --db=sqlite      # no MySQL needed
php setup.php --db-user=root --db-pass=secret --db-name=prestiva
cd prestiva-api
php artisan serve              # website: http://127.0.0.1:8000
php artisan test
```

`setup.php` creates a fresh Laravel project, installs Sanctum, copies `overlay/` on top, writes `.env`, creates the database, migrates and seeds. To add the code to a Laravel project you already have: `php setup.php --files-only --target=path`, then `php artisan install:api && php artisan migrate --seed`.

## Pages

| Address | What it is |
|---|---|
| `/` | Landing page: hero, event types, events, why Prestiva, destinations, stays, tours, premium packages, investor panel, FAQ |
| `/events` | All events, with filter chips (Football, Motorsport, Pageants, Marathons, Music, Business) |
| **`/events/{slug}`** | **The page every "View event" button opens**: details, verification note, tickets (external sellers only), gallery, linked stays, transport, tours and packages |
| `/stays` `/transport` `/tours` `/packages` | Lists, with detail pages at `/stays/{slug}` and so on |
| `/search?q=` | Search across everything |
| `/trip` | My Trip planner (works for guests, kept after sign-in) |
| `/group-request`, `/contact` | Quotation request and enquiry forms (contact, partner, sponsor, investor) |
| `/login`, `/register`, `/account/bookings` | Customer accounts, bookings, mock payment |
| `/admin` | Admin: overview, edit events/stays/transport/tours/packages (including **picture sources**), inbox |
| `/sitemap.xml`, `/robots.txt` | Generated from the live catalogue |
| `/api/...` | JSON API (see `docs/API.md`) |

Every event card on the site calls `$event->pageUrl()`, which resolves to `/events/{slug}`. Add an event and its page exists automatically.

## Adding your pictures (image source links)

Wherever a real photo belongs there is an **image source**. A source is either a **full link** (`https://...`) or a **path inside `public/`** (`images/events/afcon.jpg`). While a source is empty, a built-in illustration is shown, so nothing looks broken. There are four places to put them:

1. **`database/image-links.php`**: one list for every event, stay, vehicle, tour, package and destination (plus 3 gallery pictures per event). Fill it in, then run:
   ```bash
   php artisan db:seed --class=ImageLinksSeeder
   ```
   It only applies filled-in rows, and it is safe to run again.
2. **Admin screen** (`/admin`, sign in as `admin@prestiva.test`): open any item, paste into **Image source**, add a description, save. Takes effect at once.
3. **`.env`** for the fixed page pictures: `IMAGE_HERO` (home banner), `IMAGE_WHY`, `IMAGE_PROMO` (investor banner), and `IMAGE_OG_COVER` (link-preview picture, 1200x630).
4. **Your own files**: copy pictures into `public/images/events/`, `stays/`, `tours/` and so on, then use `images/events/your-file.jpg` as the source.

Tips: JPG or WebP, about 1600 px wide, under 300 KB. Fill in the picture description: it helps search engines and screen readers. Only use pictures you have the right to use.

## Search engine optimisation

Built in: page titles and descriptions per page, canonical links, Open Graph and X cards, JSON-LD (company, FAQ, and a schema.org `Event` on each event page), a generated `sitemap.xml` and `robots.txt`, server-rendered pages, descriptive alt text and mobile-first layout.

- Edit the company text and the keyword list in `config/prestiva.php` (`site`). Google ignores the keywords meta tag; the keywords matter in your headings, descriptions and page copy.
- Set `APP_URL` in `.env` to your real domain so canonical links and the sitemap are right.
- Event dates are published to search engines only when they are set, so unconfirmed events are never presented as scheduled.
- The keyword list is ideas, not measured search volumes. Check them in Google Search Console and Keyword Planner once the site is live.

## Light and dark mode, loader

Light mode is the default. A visitor can switch to dark mode with the header button; the choice is remembered in the browser. The Prestiva logo loader runs for 5 seconds, once per browser session (`LOADER_MS` in `public/js/prestiva.js`).

## Changing the design

The design uses Tailwind. A built stylesheet is included (`public/css/prestiva.css`). After changing classes in the Blade files:

```bash
npm install -D tailwindcss@3.4.17
npx tailwindcss -c tailwind.prestiva.config.js -i resources/css/prestiva.css -o public/css/prestiva.css --minify   # add --watch while editing
```

Colours live in one place (`resources/css/prestiva.css`, the `:root` and `.dark` blocks).

## Demo accounts (password: `password`)

| Email | Role |
|---|---|
| admin@prestiva.test | Admin |
| customer@prestiva.test | Customer |
| corporate@prestiva.test | Corporate customer |
| organizer@prestiva.test | Event organizer (API) |
| hotel@prestiva.test, transport@prestiva.test, tours@prestiva.test | Approved partners (API) |
| pending@prestiva.test | Partner awaiting approval |

Partner and organizer dashboards are in the API only for now; the website covers customers and admins.

## How it fits together

- **Catalogue**: events, stays, transport, tours, packages. Links between them live in `event_services`, `package_items` and `RelatedService`, so each page points to the next useful thing.
- **My Trip**: collects items, then `Send trip request` creates one booking in partner review.
- **Booking flow**: requested, partner review, partner accepts, awaiting payment, paid, confirmed, in progress, completed (plus rejected, expired, cancelled, refunded). An admin cannot mark a booking paid by hand.
- **Money**: integer minor units, TZS has no decimals. Commission in basis points (1000 = 10%). Gross booking value, cash collected, supplier payable and Prestiva revenue are four separate numbers.
- **Rules built in**: Prestiva never sells event tickets (external authorized links only); events show verified or unverified with a note; supplier costs never reach public pages; organizers see aggregate demand only; partners and listings need admin approval before they appear.

## Layout

```
setup.php                    installer
overlay/                     copied onto a fresh Laravel project
  app/Http/Controllers/Web   website controllers (Home, EventPage, ListingPage, Trip, Account, Admin ...)
  app/Http/Controllers/Api   JSON API controllers
  app/Models, Services, Support (Image, Seo, Money, Catalogue)
  config/prestiva.php        site text, keywords, FAQ, event groups, image keys
  database/image-links.php   <- your picture sources
  database/migrations        schema (incl. 2026_11_04_100001_add_images_and_featured_flags)
  database/seeders           demo data (7 events) and ImageLinksSeeder
  resources/views            layouts, partials, components, pages (Blade)
  resources/css, public/css  Tailwind source and built stylesheet
  public/js/prestiva.js      theme, loader, menu
  public/images              placeholder illustrations and folders for your pictures
  routes/web.php, api.php
  tests                      feature and unit tests
docs/API.md, docs/DATABASE_SCHEMA.md
```

## Before going live

- Set `APP_ENV=production`, `APP_DEBUG=false`, a real `APP_KEY`, `APP_URL`, and restrict CORS.
- Replace the mock payment provider; confirm commission terms with each partner.
- Add email/SMS notifications and queues, and file uploads for listing images (this MVP uses image links instead).
- Confirm event dates and ticket links with each organizer before marking an event verified.
- Replace the placeholder contact details (`SITE_EMAIL`, `SITE_PHONE`, `SITE_ADDRESS` in `.env`).
