# Destination Tanzania: front end

**Explore East Africa. Experience World-Class Events.** Powered by Prestiva Limited.

A static front end: plain HTML, CSS and JavaScript. No build step and no framework.

| File | What it is |
|---|---|
| `index.html` | Homepage: hero carousel, trip planner, Explore, Destinations, Events, Accommodation, Transport, Experiences & Tours, booking types and the instalment calculator, Investment, About, Contact |
| `brand.html` | Brand guidelines: logo concepts and versions, colours, typography, UI components, photography, mobile app, social media, tone of voice, page structure |
| `assets/css/style.css` | Design tokens and every component |
| `assets/js/main.js` | Behaviour. Sample events, stays, packages and exchange rates are in the `DATA` block at the top. |
| `assets/logo/` | `mark.svg` (full colour), `mark-mono.svg` (one colour), `lockup-light.svg`, `lockup-dark.svg`, `app-icon.svg` |
| `assets/img/` | Photography (Unsplash License, free for commercial use) |

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
php -S localhost:8080 -t destination-tanzania
# or: npx serve destination-tanzania
```

## Adding content

Add an object to `DATA.events`, `DATA.stays` or `DATA.packages` in `assets/js/main.js`. Cards, filters, the booking form and the calculator pick it up automatically. To connect the Laravel API, replace those arrays with `fetch()` calls that return the same fields.

## Before going live

- The events, stays and packages are **sample listings**. Prices, exchange rates and the transfer estimates are indicative only.
- Booking, sign-in and the contact form are front-end only: nothing is sent or charged yet.
- The lockup SVGs use live Montserrat text. Convert the text to outlines in a vector editor for print and merchandise.
- Replace placeholder contact details and social links. Do not use CAF/AFCON or other event logos, mascots or promotional material without written authorisation.
