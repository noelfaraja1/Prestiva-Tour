/**
 * PRESTIVA: front-end behaviour
 * Explore East Africa. Experience World-Class Events.
 *
 * Content lives in the DATA section below. Add an item to any array and its cards, filters,
 * search, favourites and booking options update automatically. When the Laravel API is ready,
 * replace these arrays with fetch() calls returning the same fields.
 *
 * Listings, prices, ratings and figures are illustrative for the website preview.
 */
(function () {
  'use strict';

  /* ======================================================================= DATA */
  var IMG = 'images/prestiva/';

  var DESTINATIONS = [
    { id: 'serengeti', name: 'Serengeti National Park', region: 'Northern Circuit', cat: 'Wildlife', img: 'hero-safari', from: 1299, text: 'Endless plains, the Great Migration and some of the finest predator viewing on Earth.', best: 'Jun – Oct (river crossings Jul – Sep)', highlights: ['Great Migration', 'Big Five', 'Hot-air balloon safaris', 'Seronera Valley'] },
    { id: 'zanzibar', name: 'Zanzibar', region: 'Indian Ocean', cat: 'Beaches', img: 'hero-zanzibar', from: 899, text: 'White-sand beaches, turquoise lagoons, spice farms and historic Stone Town.', best: 'Jun – Oct, Dec – Feb', highlights: ['Stone Town (UNESCO)', 'Nungwi & Kendwa', 'Spice tours', 'Dhow sunset cruises'] },
    { id: 'kilimanjaro', name: 'Mount Kilimanjaro', region: 'Kilimanjaro', cat: 'Mountains', img: 'hero-kilimanjaro', from: 1899, text: 'Africa’s highest peak at 5,895 m, a non-technical climb through five climate zones.', best: 'Jan – Mar, Jun – Oct', highlights: ['Machame & Lemosho routes', 'Uhuru Peak', 'Coffee farms', 'Moshi town'] },
    { id: 'ngorongoro', name: 'Ngorongoro Crater', region: 'Arusha Region', cat: 'Wildlife', img: 'giraffe', from: 699, text: 'A collapsed volcanic caldera with one of Africa’s densest concentrations of wildlife.', best: 'Year-round', highlights: ['Crater floor game drive', 'Black rhino', 'Maasai culture', 'Olduvai Gorge'] },
    { id: 'tarangire', name: 'Tarangire National Park', region: 'Manyara', cat: 'Wildlife', img: 'tarangire-elephants', from: 640, text: 'Ancient baobabs and some of the largest elephant herds in northern Tanzania.', best: 'Jun – Oct', highlights: ['Elephant herds', 'Baobab landscapes', 'Tarangire River', 'Night drives'] },
    { id: 'dar', name: 'Dar es Salaam', region: 'Coast', cat: 'Cities', img: 'dar-aerial', from: 499, text: 'Tanzania’s commercial capital, harbour city and gateway to the Swahili coast.', best: 'Jun – Oct', highlights: ['Kariakoo Market', 'National Museum', 'Coco Beach', 'Bongoyo Island'] },
    { id: 'arusha', name: 'Arusha', region: 'Safari capital', cat: 'Cities', img: 'safari-road', from: 599, text: 'Launch point for the Northern Circuit at the foot of Mount Meru.', best: 'Jun – Mar', highlights: ['Mount Meru', 'Arusha National Park', 'Cultural centre', 'Coffee estates'] },
    { id: 'manyara', name: 'Lake Manyara', region: 'Rift Valley', cat: 'Wildlife', img: 'manyara', from: 560, text: 'Groundwater forest, Rift Valley escarpment and a soda lake rich in birdlife.', best: 'Jun – Oct, Dec – Feb', highlights: ['Rift Valley views', 'Birdlife', 'Treetop walkway', 'Tree-climbing lions'] },
  ];

  var PACKAGES = [
    { id: 'serengeti-safari', name: 'Serengeti Safari', img: 'hero-safari', days: 6, price: 1299, rating: 4.9, badge: 'Bestseller', popular: 1, includes: ['Lodge accommodation', '4x4 safari vehicle & guide', 'Park fees', 'Airport transfers'] },
    { id: 'zanzibar-beach', name: 'Zanzibar Beach Holiday', img: 'palm-beach', days: 5, price: 899, rating: 4.8, badge: 'Beach', popular: 2, includes: ['Beachfront resort', 'Stone Town tour', 'Sunset dhow cruise', 'Return transfers'] },
    { id: 'ngorongoro-adventure', name: 'Ngorongoro Adventure', img: 'giraffe', days: 3, price: 699, rating: 4.8, badge: 'Wildlife', popular: 4, includes: ['Crater rim lodge', 'Crater floor game drive', 'Picnic lunch', 'Conservation fees'] },
    { id: 'kilimanjaro-trek', name: 'Kilimanjaro Trek', img: 'trek', days: 7, price: 1899, rating: 4.9, badge: 'Adventure', popular: 3, includes: ['Machame route, 7 days', 'Guides, porters & meals', 'Park & rescue fees', 'Summit certificate'] },
    { id: 'tarangire-explorer', name: 'Tarangire & Manyara Explorer', img: 'tarangire-elephants', days: 4, price: 1150, rating: 4.7, badge: 'New', popular: 5, includes: ['Tented camp', 'Two parks, 3 game drives', 'Park fees', 'Sundowner experience'] },
    { id: 'stone-town-culture', name: 'Stone Town Culture Escape', img: 'alley', days: 3, price: 540, rating: 4.7, badge: 'Culture', popular: 6, includes: ['Heritage guest house', 'Historian-led walk', 'Spice farm visit', 'Swahili cooking class'] },
  ];

  var MATCHES = [
    { id: 'tz-ke', home: 'Tanzania', away: 'Kenya', cat: 'Regional', title: 'Tanzania vs Kenya', img: 'dar-aerial', date: 'Regional fixture · date TBC', venue: 'Dar es Salaam', price: 599, includes: ['3 nights hotel', 'Match-day shuttle', 'Fan-zone access', 'City tour'] },
    { id: 'ug-rw', home: 'Uganda', away: 'Rwanda', cat: 'Regional', title: 'Uganda vs Rwanda', img: 'hero-stadium', date: 'Regional fixture · date TBC', venue: 'Kampala', price: 549, includes: ['3 nights hotel', 'Airport & stadium transfers', 'Fan-zone access', 'Local guide'] },
    { id: 'afcon-open', home: 'AFCON', away: '2027', cat: 'AFCON 2027', title: 'AFCON 2027 Opening Match', img: 'hero-stadium', date: 'June 2027 (TBC)', venue: 'Host city TBC', price: 1299, includes: ['5 nights hotel', 'Match-day transport', 'Ticket where authorised', 'Safari or beach add-on'] },
    { id: 'afcon-final', home: 'AFCON', away: 'Final', cat: 'AFCON 2027', title: 'AFCON 2027 Final Match', img: 'hero-stadium', date: 'July 2027 (TBC)', venue: 'Host city TBC', price: 1999, includes: ['5 nights premium hotel', 'VIP transfers', 'Ticket where authorised', 'Celebration dinner'] },
  ];
  var TIERS = [{ id: 'standard', label: 'Standard', f: 1 }, { id: 'premium', label: 'Premium', f: 1.45 }, { id: 'vip', label: 'VIP', f: 2.2 }];

  var MW_TIERS = [
    { id: 'vvip', name: 'VVIP Elite Table', icon: 'fa-crown', price: 1299, unit: 'per guest', seats: 18, featured: true, perks: ['Front-row table for 10', 'Champagne reception', 'Meet & greet (subject to organiser)', 'Luxury hotel & chauffeur'] },
    { id: 'vip-corporate', name: 'VIP Corporate Table', icon: 'fa-briefcase', price: 899, unit: 'per guest', seats: 42, perks: ['Branded corporate table', 'Gala dinner & drinks', 'Networking lounge', 'Group transfers'] },
    { id: 'premium-seat', name: 'Premium VIP Single Seat', icon: 'fa-star', price: 699, unit: 'per guest', seats: 63, perks: ['Premium-section seat', 'VIP lounge access', 'Welcome gift', 'Hotel transfer'] },
    { id: 'general', name: 'General Admission Seat', icon: 'fa-ticket', price: 499, unit: 'per guest', seats: 81, perks: ['General admission', 'Hotel stay (2 nights)', 'Shuttle to venue', 'City tour'] },
  ];

  var HOTELS = [
    { id: 'serengeti-lodge', name: 'Serengeti Safari Lodge', type: 'Lodges', loc: 'Central Serengeti', img: 'baobab', price: 450, rating: 4.9, amenities: ['Full board', 'Game drives', 'Infinity pool'] },
    { id: 'zanzibar-resort', name: 'Zanzibar Beach Resort', type: 'Resorts', loc: 'Nungwi, Zanzibar', img: 'resort-deck', price: 350, rating: 4.8, amenities: ['Beachfront', 'Spa', 'Water sports'] },
    { id: 'harbour-view', name: 'Harbour View City Hotel', type: 'City hotels', loc: 'Dar es Salaam', img: 'dar-aerial', price: 300, rating: 4.7, amenities: ['Business centre', 'Rooftop bar', 'Gym'] },
    { id: 'crater-rim', name: 'Crater Rim Lodge', type: 'Lodges', loc: 'Ngorongoro', img: 'giraffe', price: 420, rating: 4.9, amenities: ['Crater views', 'Fireplace suites', 'Guided walks'] },
    { id: 'lagoon-palms', name: 'Lagoon Palms Resort & Spa', type: 'Resorts', loc: 'Paje, Zanzibar', img: 'resort-pool', price: 285, rating: 4.8, amenities: ['Pool', 'Kite-surf school', 'Spa'] },
    { id: 'kibo-view', name: 'Kibo View Mountain Lodge', type: 'Lodges', loc: 'Moshi', img: 'hero-kilimanjaro', price: 200, rating: 4.7, amenities: ['Mountain views', 'Climb briefings', 'Garden pool'] },
    { id: 'msasani', name: 'Msasani Serviced Apartments', type: 'Apartments', loc: 'Msasani, Dar es Salaam', img: 'hotel-room', price: 180, rating: 4.6, amenities: ['Kitchen', 'Long stays', 'Pool'] },
    { id: 'spice-lane', name: 'Spice Lane Heritage House', type: 'Guest houses', loc: 'Stone Town, Zanzibar', img: 'alley', price: 140, rating: 4.7, amenities: ['Rooftop terrace', 'Breakfast', 'Heritage building'] },
  ];

  var TRANSPORT = [
    { id: 'airport', name: 'Airport Transfer', icon: 'fa-plane-arrival', img: 'plane-wing', from: 35, text: 'Meet-and-greet at DAR, JRO, ZNZ and ARK with flight tracking.', features: ['24/7', 'Flight tracking', 'Fixed price'] },
    { id: 'car-rental', name: 'Car Rental', icon: 'fa-car', img: 'dar-city', from: 55, text: 'Self-drive saloons, SUVs and 4x4s with insurance.', features: ['Insurance', 'Unlimited km', 'Roadside help'] },
    { id: 'shuttle', name: 'Shuttle Bus', icon: 'fa-bus', img: 'conference', from: 15, text: 'Match-day and event shuttles between hotels, fan zones and venues.', features: ['Event days', 'Groups', 'Scheduled'] },
    { id: 'chauffeur', name: 'Private Chauffeur', icon: 'fa-user-tie', img: 'dar-aerial', from: 80, text: 'Professional drivers by the hour or day for business and VIP travel.', features: ['Executive cars', 'Hourly/daily', 'Multilingual'] },
    { id: 'safari-vehicle', name: 'Safari Vehicles', icon: 'fa-binoculars', img: 'safari-road', from: 220, text: 'Pop-roof Land Cruisers with certified driver-guides.', features: ['Pop-roof', 'Guide included', 'Fridge & Wi-Fi'] },
    { id: 'marine', name: 'Marine & Rail', icon: 'fa-ship', img: 'shore', from: 35, text: 'Ferries and private boats to the islands, plus standard-gauge rail.', features: ['Zanzibar ferries', 'Private boats', 'SGR rail'] },
  ];
  var AIRPORTS = [{ code: 'DAR', name: 'Julius Nyerere Intl. (DAR)', base: 35 }, { code: 'JRO', name: 'Kilimanjaro Intl. (JRO)', base: 50 }, { code: 'ZNZ', name: 'Zanzibar Intl. (ZNZ)', base: 30 }, { code: 'ARK', name: 'Arusha Airport (ARK)', base: 25 }];
  var VEHICLES = [{ id: 'saloon', name: 'Saloon', seats: 3, f: 1 }, { id: 'suv', name: 'SUV', seats: 5, f: 1.5 }, { id: 'van', name: 'Executive van', seats: 8, f: 2.2 }, { id: 'coach', name: 'Coach', seats: 29, f: 4.5 }];

  var INVESTMENTS = [
    { id: 'znz-resort', name: 'Zanzibar Luxury Resort Development', cat: 'Hospitality', img: 'resort-pool', min: '$250,000', roi: '14–18%', funded: 62, stage: 'Site secured (illustrative)', text: '40-key boutique resort targeting premium European and Gulf travellers.', points: ['Year-round demand', 'Branded management option', 'Water-sports concession'] },
    { id: 'eco-lodge', name: 'Serengeti Eco-Safari Lodge', cat: 'Tourism', img: 'baobab', min: '$150,000', roi: '12–16%', funded: 48, stage: 'Feasibility (illustrative)', text: '24 luxury tents with solar power and community conservancy revenue-sharing.', points: ['Northern-circuit demand', 'Low-impact design', 'Community partnership'] },
    { id: 'stadium', name: 'Regional Sports Stadium Complex', cat: 'Sports', img: 'hero-stadium', min: '$500,000', roi: '9–13%', funded: 35, stage: 'Concept (illustrative)', text: 'Multi-use stadium and training complex for football, athletics and concerts.', points: ['Event hosting revenue', 'Naming rights', 'Community sport'] },
    { id: 'academy', name: 'East Africa Football Academy', cat: 'Sports', img: 'savanna', min: '$100,000', roi: '10–14%', funded: 27, stage: 'Concept (illustrative)', text: 'Residential academy developing young talent with education and coaching.', points: ['Player development', 'Sponsorship model', 'Regional scouting'] },
    { id: 'conference', name: 'International Conference & Exhibition Center', cat: 'Infrastructure', img: 'conference', min: '$750,000', roi: '11–15%', funded: 41, stage: 'Feasibility (illustrative)', text: '1,500-seat flexible venue for conferences, expos and entertainment.', points: ['MICE tourism growth', 'Regional hub', 'Multi-use revenue'] },
    { id: 'fleet', name: 'Tourism Transportation Fleet', cat: 'Transport', img: 'safari-road', min: '$80,000', roi: '15–20%', funded: 70, stage: 'Pilot (illustrative)', text: 'Modern safari vehicles and event shuttles, including electric conversions.', points: ['High utilisation', 'Event contracts', 'Fuel savings'] },
  ];

  var ACTIVITIES = [
    { id: 'kili-marathon', name: 'Kilimanjaro Marathon Challenge', cat: 'Marathons', img: 'trek', date: 'Late Feb 2027 (TBC)', loc: 'Moshi, Tanzania', cap: 2500, reg: 1640, fee: 150, distances: ['5 KM', '10 KM', '21 KM', '42 KM'], text: 'Half and full marathon at the foot of Africa’s highest peak.' },
    { id: 'znz-marathon', name: 'Zanzibar International Marathon', cat: 'Marathons', img: 'shore', date: 'July 2027 (TBC)', loc: 'Zanzibar', cap: 1800, reg: 720, fee: 120, distances: ['5 KM', '10 KM', '21 KM'], text: 'Run along pristine beaches with ocean views and a tropical atmosphere.' },
    { id: 'cycling', name: 'East Africa Cycling Tour', cat: 'Cycling', img: 'safari-road', date: 'Aug 2027 (TBC)', loc: 'Kenya & Tanzania', cap: 500, reg: 310, fee: 890, distances: ['7 stages', '780 KM'], text: 'Supported multi-stage ride through savanna and highland scenery.' },
    { id: 'kili-climb', name: 'Kilimanjaro Summit Expedition', cat: 'Hiking', img: 'hero-kilimanjaro', date: 'Monthly departures', loc: 'Kilimanjaro', cap: 120, reg: 74, fee: 1899, distances: ['7 days', 'Machame'], text: 'Group climbs with expert guides, proper acclimatisation and summit night support.' },
    { id: 'fan-festival', name: 'East Africa Football Fan Festival', cat: 'Football', img: 'hero-stadium', date: 'June 2027 (TBC)', loc: 'Dar es Salaam', cap: 10000, reg: 4300, fee: 45, distances: ['3 days', 'Fan zone'], text: 'Big screens, live music and food courts during the tournament window.' },
    { id: 'cultural-expo', name: 'East Africa Cultural Expo', cat: 'Culture', img: 'market', date: 'Feb 2027 (TBC)', loc: 'Stone Town, Zanzibar', cap: 3000, reg: 980, fee: 35, distances: ['2 days', 'Music & crafts'], text: 'Swahili music, crafts, food and fashion in historic Stone Town.' },
    { id: 'photo', name: 'Wildlife Photography Masterclass', cat: 'Photography', img: 'elephant', date: 'Sep 2027 (TBC)', loc: 'Serengeti', cap: 16, reg: 9, fee: 2450, distances: ['5 days', 'Small group'], text: 'Field workshops with a professional wildlife photographer.' },
    { id: 'beach-sports', name: 'Zanzibar Beach Sports Championship', cat: 'Beach', img: 'palm-beach', date: 'Dec 2027 (TBC)', loc: 'Paje, Zanzibar', cap: 400, reg: 150, fee: 60, distances: ['Volleyball', 'Football', 'Kite'], text: 'Beach volleyball, football and kite-surf competitions with sunset parties.' },
    { id: 'summit', name: 'Tourism & Investment Summit', cat: 'Conferences', img: 'keynote', date: 'May 2027 (proposed)', loc: 'Arusha', cap: 800, reg: 260, fee: 450, distances: ['2 days', 'Delegates'], text: 'Operators, investors and policymakers on the future of regional tourism.' },
  ];

  var DASH = [
    { icon: 'fa-user-tie', label: 'Active investors (goal)', target: 1250, progress: 38 },
    { icon: 'fa-diagram-project', label: 'Investment projects (goal)', target: 42, progress: 45 },
    { icon: 'fa-person-running', label: 'Marathon participants (goal)', target: 15000, progress: 29 },
    { icon: 'fa-calendar-check', label: 'Events listed (goal)', target: 85, progress: 52 },
    { icon: 'fa-users', label: 'Active users (goal)', target: 35000, progress: 21 },
    { icon: 'fa-sack-dollar', label: 'Investment value, $M (goal)', target: 125, progress: 18 },
  ];
  var CAPACITY = [1.2, 1.4, 2.8, 1.6, 1.9, 6.5, 7.2, 3.1, 2.4, 2.2, 2.0, 3.0];
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  var BUILDER = {
    dest: [{ id: 'zanzibar', name: 'Zanzibar', price: 899, img: 'hero-zanzibar' }, { id: 'serengeti', name: 'Serengeti', price: 1299, img: 'hero-safari' }, { id: 'ngorongoro', name: 'Ngorongoro', price: 699, img: 'giraffe' }, { id: 'kilimanjaro', name: 'Kilimanjaro', price: 1899, img: 'trek' }, { id: 'dar', name: 'Dar es Salaam', price: 499, img: 'dar-aerial' }, { id: 'arusha', name: 'Arusha', price: 599, img: 'safari-road' }],
    match: [{ id: 'none', name: 'No match', price: 0 }].concat(MATCHES.map(function (m) { return { id: m.id, name: m.title, price: m.price }; })),
    hotel: [{ id: 'basic', name: 'Comfort hotel', price: 90 }].concat(HOTELS.slice(0, 5).map(function (h) { return { id: h.id, name: h.name, price: h.price }; })),
    extras: [{ id: 'transfer', name: 'Airport transfers', price: 60 }, { id: 'insurance', name: 'Travel insurance', price: 65 }, { id: 'balloon', name: 'Balloon safari', price: 599 }, { id: 'spice', name: 'Spice & culture tour', price: 45 }, { id: 'lounge', name: 'VIP airport lounge', price: 120 }, { id: 'concierge', name: '24/7 concierge', price: 90 }],
  };

  var GALLERY = [
    { img: 'hero-safari', cap: 'Sunset game drive, Serengeti', cat: 'Wildlife' }, { img: 'hero-zanzibar', cap: 'Sandbank, Zanzibar', cat: 'Beaches' },
    { img: 'market', cap: 'Market street, Stone Town', cat: 'Culture' }, { img: 'tarangire-buffalo', cap: 'Buffalo at dusk, Tarangire', cat: 'Wildlife' },
    { img: 'hero-stadium', cap: 'Match night', cat: 'Events' }, { img: 'dar-aerial', cap: 'Dar es Salaam harbour', cat: 'Cities' },
    { img: 'manyara', cap: 'Giraffe in the forest, Lake Manyara', cat: 'Wildlife' }, { img: 'palm-beach', cap: 'Palm-lined beach, Zanzibar', cat: 'Beaches' },
    { img: 'keynote', cap: 'Conference keynote', cat: 'Events' }, { img: 'alley', cap: 'Old-town lanes, Stone Town', cat: 'Culture' },
    { img: 'hero-kilimanjaro', cap: 'Kilimanjaro above the plains', cat: 'Wildlife' }, { img: 'resort-deck', cap: 'Resort deck at golden hour', cat: 'Beaches' },
  ];

  var TESTIMONIALS = [
    { name: 'Sarah J.', from: 'United States', trip: 'Serengeti Safari', text: 'The wildlife encounters and professional guides made the Serengeti unforgettable. Everything from the airport pickup to the lodge was seamless.' },
    { name: 'James S.', from: 'United Kingdom', trip: 'Football travel planning', text: 'Planning our group trip around the tournament was simple: hotel, shuttles and a safari extension all in one request.' },
    { name: 'Maria G.', from: 'Spain', trip: 'Zanzibar Beach Holiday', text: 'Beautiful beaches, a wonderful resort and genuinely warm service. The Stone Town walk was a highlight.' },
    { name: 'Ahmed H.', from: 'Egypt', trip: 'Kilimanjaro Trek', text: 'Expert guides, careful acclimatisation and incredible views from the summit. The adventure of a lifetime.' },
  ];

  var PARTNERS = [['fa-hotel', 'Hotels & resorts'], ['fa-compass', 'Tour operators'], ['fa-bus', 'Transport companies'], ['fa-plane', 'Airlines'], ['fa-building-columns', 'Financial institutions'], ['fa-ticket', 'Event organisers'], ['fa-shield-halved', 'Insurance providers'], ['fa-landmark', 'Tourism institutions']];

  var WHY = [
    ['fa-layer-group', 'Integrated ecosystem', 'Tours, events, hotels and transport in one itinerary.'],
    ['fa-handshake', 'Trusted partners', 'Every partner is reviewed before listing.'],
    ['fa-wallet', 'Flexible payments', 'Deposits and monthly instalments on eligible trips.'],
    ['fa-location-dot', 'Local expertise', 'A Tanzanian team that knows every park and island.'],
    ['fa-headset', '24/7 support', 'Multilingual help before and during travel.'],
    ['fa-microchip', 'Technology-driven', 'Live pricing, instant requests and tracking.'],
  ];

  var FAQ = [
    ['How does booking work?', 'Choose a package or build your trip, then send a request. Each partner confirms availability, and only then do we ask for payment.'],
    ['Can I pay in instalments?', 'Yes. Eligible packages can be reserved with a 25% deposit and the balance paid monthly. Your trip is confirmed in full once the final instalment is paid.'],
    ['Do you sell AFCON or Miss World tickets?', 'Prestiva arranges travel and hospitality around events. Tickets are included only where we are an authorised partner; otherwise we direct you to the official seller.'],
    ['Which currencies can I pay in?', 'Prices can be viewed in USD, TZS, EUR, GBP and KES. Supported payment methods include cards, mobile money and bank transfer, subject to provider availability.'],
    ['Can you organise group or corporate travel?', 'Yes. Choose “Group” or “Corporate” when booking and our team prepares a tailored quote with a dedicated coordinator.'],
    ['How do I invest or become a partner?', 'Use “Become an investor” in the Investment hub or the partner link, and our team will contact you within two business days.'],
  ];

  var RATES = { USD: 1, TZS: 2550, EUR: 0.92, GBP: 0.79, KES: 129 };

  var I18N = {
    en: { tagline: ['Explore', 'East', 'Africa.', '|Experience', '|World-Class', '|Events', '|&', '|Destination', '|Tanzania.'], heroText: 'Discover destinations, book unforgettable experiences, access world-class events and explore business opportunities across Tanzania and East Africa.', cta1: 'Explore Destinations', cta2: 'Football Packages', cta3: 'Plan Your Trip', bookNow: 'Book Now',
      nav: { home: 'Home', destinations: 'Destinations', packages: 'Packages', football: 'Football', missworld: 'Miss World', hotels: 'Hotels', transport: 'Transport', invest: 'Invest', sports: 'Sports', contact: 'Contact' } },
    sw: { tagline: ['Gundua', 'Afrika', 'Mashariki.', '|Jionee', '|Matukio', '|ya', '|Kimataifa', '|&', '|Destination', '|Tanzania.'], heroText: 'Gundua vivutio, weka nafasi ya uzoefu usiosahaulika, fikia matukio ya kimataifa na chunguza fursa za biashara Tanzania na Afrika Mashariki.', cta1: 'Gundua Vivutio', cta2: 'Vifurushi vya Mpira', cta3: 'Panga Safari Yako', bookNow: 'Weka Nafasi',
      nav: { home: 'Nyumbani', destinations: 'Vivutio', packages: 'Vifurushi', football: 'Mpira', missworld: 'Miss World', hotels: 'Hoteli', transport: 'Usafiri', invest: 'Uwekezaji', sports: 'Michezo', contact: 'Wasiliana' } },
    fr: { tagline: ['Explorez', "l'Afrique", 'de', "l'Est.", '|Vivez', '|des', '|événements', '|mondiaux', '|&', '|Destination', '|Tanzania.'], heroText: "Découvrez des destinations, réservez des expériences inoubliables, accédez à des événements de classe mondiale et explorez des opportunités d'affaires en Tanzanie et en Afrique de l'Est.", cta1: 'Explorer les destinations', cta2: 'Forfaits football', cta3: 'Planifier votre voyage', bookNow: 'Réserver',
      nav: { home: 'Accueil', destinations: 'Destinations', packages: 'Forfaits', football: 'Football', missworld: 'Miss World', hotels: 'Hôtels', transport: 'Transport', invest: 'Investir', sports: 'Sports', contact: 'Contact' } },
  };

  /* ==================================================================== HELPERS */
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var state = { currency: 'USD', lang: 'en', favorites: [] };

  function store(key, value) {
    try {
      if (value === undefined) return JSON.parse(localStorage.getItem(key));
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) { return null; }
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function money(usd, cur) {
    cur = cur || state.currency;
    var v = usd * RATES[cur];
    if (cur === 'TZS' || cur === 'KES') v = Math.round(v / 100) * 100;
    try { return new Intl.NumberFormat('en-US', { style: 'currency', currency: cur, minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v); }
    catch (e) { return cur + ' ' + Math.round(v).toLocaleString(); }
  }
  function img(name) { return IMG + name + '.jpg'; }
  function ref(prefix) { return (prefix || 'PRV') + '-' + Math.random().toString(36).slice(2, 8).toUpperCase(); }
  function todayISO() { return new Date().toISOString().slice(0, 10); }
  function scrollToId(id) { var el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }); }

  function toast(msg, type) {
    var box = $('#toasts');
    var el = document.createElement('div');
    var icon = type === 'error' ? 'fa-triangle-exclamation' : type === 'info' ? 'fa-circle-info' : 'fa-circle-check';
    el.className = 'toast' + (type ? ' is-' + type : '');
    el.innerHTML = '<i class="fas ' + icon + '"></i><span>' + esc(msg) + '</span>';
    box.appendChild(el);
    setTimeout(function () { el.classList.add('is-leaving'); setTimeout(function () { el.remove(); }, 300); }, 3800);
  }

  function favButton(key, label) {
    var on = state.favorites.indexOf(key) > -1;
    return '<button class="card__fav' + (on ? ' is-on' : '') + '" data-fav="' + key + '" aria-pressed="' + on + '" aria-label="' + (on ? 'Remove ' : 'Save ') + esc(label) + '"><i class="' + (on ? 'fas' : 'far') + ' fa-heart"></i></button>';
  }

  /* Re-render everything that shows prices when currency changes. */
  var priceRenderers = [];
  function onPrices(fn) { priceRenderers.push(fn); fn(); }
  function rerenderPrices() { priceRenderers.forEach(function (fn) { fn(); }); }

  /* ================================================================ LOADER/THEME */
  // Brief branded intro; never waits for every image to download.
  setTimeout(function () { $('#loading-screen').classList.add('is-done'); }, reduceMotion ? 0 : 700);

  var themeBtn = $('#theme-toggle');
  function applyTheme(t) {
    document.documentElement.dataset.theme = t === 'dark' ? 'dark' : '';
    if (t !== 'dark') document.documentElement.removeAttribute('data-theme');
    themeBtn.innerHTML = '<i class="fas ' + (t === 'dark' ? 'fa-sun' : 'fa-moon') + '"></i>';
    themeBtn.setAttribute('aria-pressed', String(t === 'dark'));
    themeBtn.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }
  applyTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
  function toggleTheme() {
    var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next); store('prv-theme', next);
  }
  themeBtn.addEventListener('click', toggleTheme);
  $('#m-theme').addEventListener('click', toggleTheme);

  /* ===================================================================== NAVBAR */
  var navbar = $('#navbar'), progress = $('#progress-bar'), floating = $('#floating');
  function onScroll() {
    var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
    navbar.classList.toggle('is-solid', y > 40);
    progress.style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')';
    floating.classList.toggle('is-visible', y > 800);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  $('#to-top').addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); });

  // Scroll-spy
  var navLinks = $$('#nav-links a');
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.toggle('is-current', a.getAttribute('href') === '#' + e.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    navLinks.forEach(function (a) { var t = document.getElementById(a.getAttribute('href').slice(1)); if (t) spy.observe(t); });
  }

  // Mobile menu
  var burger = $('#hamburger'), mmenu = $('#mobile-menu');
  function setMenu(open) {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mmenu.classList.toggle('is-open', open);
    mmenu.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('no-scroll', open);
    $$('li', mmenu).forEach(function (li, i) { li.style.transitionDelay = open ? (80 + i * 35) + 'ms' : '0ms'; });
  }
  burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
  mmenu.addEventListener('click', function (e) { if (e.target.closest('a, [data-close-menu], [data-book], [data-open-search]')) setMenu(false); });

  // Language & currency dropdown
  var prefs = $('#prefs'), prefsBtn = $('#prefs-btn');
  prefsBtn.addEventListener('click', function (e) { e.stopPropagation(); var o = !prefs.classList.contains('is-open'); prefs.classList.toggle('is-open', o); prefsBtn.setAttribute('aria-expanded', String(o)); });
  document.addEventListener('click', function (e) { if (!prefs.contains(e.target)) { prefs.classList.remove('is-open'); prefsBtn.setAttribute('aria-expanded', 'false'); } });
  $$('[data-lang]', prefs).forEach(function (b) { b.addEventListener('click', function () { setLang(b.dataset.lang); }); });
  $$('[data-cur]', prefs).forEach(function (b) { b.addEventListener('click', function () { setCurrency(b.dataset.cur); }); });
  $('#m-lang').addEventListener('change', function () { setLang(this.value); });
  $('#m-cur').addEventListener('change', function () { setCurrency(this.value); });

  function updatePrefsLabel() { $('#prefs-label').textContent = state.lang.toUpperCase() + ' · ' + state.currency; }
  function setCurrency(c) {
    state.currency = c; store('prv-currency', c);
    $$('[data-cur]').forEach(function (b) { b.setAttribute('aria-checked', String(b.dataset.cur === c)); });
    $('#m-cur').value = c; $('#bk-currency').value = c;
    updatePrefsLabel(); rerenderPrices();
  }
  function setLang(l) {
    var t = I18N[l] || I18N.en;
    state.lang = l; store('prv-lang', l);
    document.documentElement.lang = l;
    $$('[data-lang]').forEach(function (b) { b.setAttribute('aria-checked', String(b.dataset.lang === l)); });
    $('#m-lang').value = l;
    $('#hero-title').innerHTML = t.tagline.map(function (w, i) {
      var gold = w.charAt(0) === '|';
      return '<span class="word' + (gold ? ' accent' : '') + '" style="animation-delay:' + (0.15 + i * 0.08) + 's">' + esc(gold ? w.slice(1) : w) + '</span>';
    }).join(' ');
    $$('[data-i18n]').forEach(function (el) {
      var path = el.dataset.i18n.split('.'), v = t;
      path.forEach(function (p) { v = v && v[p]; });
      if (typeof v === 'string') el.textContent = v;
    });
    updatePrefsLabel();
  }

  /* ======================================================================= HERO */
  var SLIDES = [
    { img: 'hero-safari', cap: 'Serengeti National Park · Safari at golden hour' },
    { img: 'hero-stadium', cap: 'Football · Fan travel for continental tournaments' },
    { img: 'hero-zanzibar', cap: 'Zanzibar · Sandbanks of the Indian Ocean' },
    { img: 'hero-kilimanjaro', cap: 'Mount Kilimanjaro · 5,895 m, the Roof of Africa' },
    { img: 'keynote', cap: 'International events · Conferences and summits' },
    { img: 'resort-deck', cap: 'Luxury stays · Beach resorts and safari lodges' },
  ];
  (function hero() {
    var wrap = $('#hero-slides'), dotsWrap = $('#hero-dots'), cap = $('#hero-caption'), pauseBtn = $('#hero-pause'), heroEl = $('#home');
    wrap.innerHTML = SLIDES.map(function (s, i) { return '<div class="hero__slide' + (i === 0 ? ' is-active' : '') + '"><img src="' + img(s.img) + '" alt="" ' + (i === 0 ? 'fetchpriority="high"' : 'loading="lazy"') + '></div>'; }).join('');
    dotsWrap.innerHTML = SLIDES.map(function (s, i) { return '<button class="hero__dot' + (i === 0 ? ' is-active' : '') + '" role="tab" aria-selected="' + (i === 0) + '" aria-label="' + esc(s.cap) + '"></button>'; }).join('');
    var slides = $$('.hero__slide', wrap), dots = $$('.hero__dot', dotsWrap), current = 0, timer, paused = reduceMotion;
    function go(i) {
      current = (i + slides.length) % slides.length;
      slides.forEach(function (s, n) { s.classList.toggle('is-active', n === current); });
      dots.forEach(function (d, n) { d.classList.remove('is-active'); d.setAttribute('aria-selected', String(n === current)); });
      void dots[current].offsetWidth; dots[current].classList.add('is-active');
      cap.textContent = SLIDES[current].cap;
      var next = slides[(current + 1) % slides.length].querySelector('img'); if (next) next.loading = 'eager';
    }
    function restart() { clearInterval(timer); if (!paused) timer = setInterval(function () { go(current + 1); }, 7000); }
    dots.forEach(function (d, i) { d.addEventListener('click', function () { go(i); restart(); }); });
    pauseBtn.addEventListener('click', function () {
      paused = !paused; heroEl.classList.toggle('is-paused', paused);
      pauseBtn.innerHTML = '<i class="fas ' + (paused ? 'fa-play' : 'fa-pause') + '"></i>';
      pauseBtn.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow'); restart();
    });
    document.addEventListener('visibilitychange', function () { if (document.hidden) clearInterval(timer); else restart(); });
    cap.textContent = SLIDES[0].cap;
    if (paused) heroEl.classList.add('is-paused');
    restart();
  })();

  // Search panel
  (function searchPanel() {
    var dest = $('#s-dest');
    dest.innerHTML = '<option value="">All of Tanzania</option>' + DESTINATIONS.map(function (d) { return '<option value="' + d.id + '">' + esc(d.name) + '</option>'; }).join('');
    $('#s-from').min = todayISO(); $('#s-to').min = todayISO();
    $('#s-from').addEventListener('change', function () { $('#s-to').min = this.value; });
    var tabs = $$('.search-tab'), target = 'packages', g = { adults: 2, children: 0 };
    tabs.forEach(function (t) { t.addEventListener('click', function () { tabs.forEach(function (x) { x.setAttribute('aria-selected', String(x === t)); }); target = t.dataset.target; }); });
    var pop = $('#guests-pop'), toggle = $('#guests-toggle');
    toggle.addEventListener('click', function () { var o = !pop.classList.contains('is-open'); pop.classList.toggle('is-open', o); toggle.setAttribute('aria-expanded', String(o)); });
    $('#guests-done').addEventListener('click', function () { pop.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); });
    $$('[data-step]', pop).forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.dataset.step; g[k] = Math.max(k === 'adults' ? 1 : 0, g[k] + Number(b.dataset.d));
        $('#g-' + k).textContent = g[k];
        toggle.textContent = g.adults + ' adult' + (g.adults > 1 ? 's' : '') + (g.children ? ', ' + g.children + ' child' + (g.children > 1 ? 'ren' : '') : '');
      });
    });
    $('#search-panel').addEventListener('submit', function (e) {
      e.preventDefault();
      var from = $('#s-from').value, to = $('#s-to').value;
      if (from && to && to < from) { toast('Check-out must be after check-in', 'error'); return; }
      if (target === 'hotels' && dest.value) { var d = DESTINATIONS.filter(function (x) { return x.id === dest.value; })[0]; $('#hotel-search').value = d.name.split(' ')[0]; renderHotels(); }
      scrollToId(target);
      toast('Showing ' + ({ packages: 'tour packages', football: 'football packages', hotels: 'hotels', sports: 'sports events', transport: 'transport options' })[target] + (dest.value ? ' for ' + dest.options[dest.selectedIndex].text : ''), 'info');
    });
  })();

  /* ====================================================================== STATS */
  (function stats() {
    var items = [
      { n: PACKAGES.length + ACTIVITIES.length, l: 'Tours & experiences listed' },
      { n: HOTELS.length, l: 'Hand-picked hotels & lodges' },
      { n: MATCHES.length + MW_TIERS.length, l: 'Event travel packages' },
      { n: 5895, s: ' m', l: 'Kilimanjaro, Africa’s highest peak' },
    ];
    $('#stats-grid').innerHTML = items.map(function (s) { return '<div class="stat reveal"><div class="stat__num" data-count="' + s.n + '" data-suffix="' + (s.s || '') + '">0</div><div class="stat__label">' + s.l + '</div></div>'; }).join('');
    var names = DESTINATIONS.map(function (d) { return '<span>' + esc(d.name) + '<i class="fas fa-star"></i></span>'; }).join('');
    $('#marquee').innerHTML = names; $('#marquee-2').innerHTML = names;
  })();

  function countUp(el) {
    var target = Number(el.dataset.count), suffix = el.dataset.suffix || '', start = null, dur = 1600;
    if (reduceMotion) { el.textContent = target.toLocaleString('en-US') + suffix; return; }
    function step(t) {
      if (!start) start = t;
      var p = Math.min(1, (t - start) / dur), eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString('en-US') + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* =============================================================== DESTINATIONS */
  var destFilter = 'All';
  function renderChips(el, list, active, onPick) {
    el.innerHTML = list.map(function (c) { return '<button class="chip' + (c === active ? ' is-active' : '') + '" aria-pressed="' + (c === active) + '" data-chip="' + esc(c) + '">' + esc(c) + '</button>'; }).join('');
    el.onclick = function (e) { var b = e.target.closest('[data-chip]'); if (b) onPick(b.dataset.chip); };
  }
  function renderDestinations() {
    renderChips($('#dest-filters'), ['All', 'Wildlife', 'Beaches', 'Mountains', 'Cities'], destFilter, function (c) { destFilter = c; renderDestinations(); });
    var list = DESTINATIONS.filter(function (d) { return destFilter === 'All' || d.cat === destFilter; });
    $('#dest-grid').innerHTML = list.map(function (d) {
      return '<article class="dest reveal is-in" data-detail="dest:' + d.id + '" tabindex="0" role="button" aria-label="' + esc(d.name) + ' details">' +
        '<img src="' + img(d.img) + '" alt="" loading="lazy"><span class="badge badge--glass">' + d.cat + '</span>' + favButton('dest:' + d.id, d.name) +
        '<span class="dest__region">' + esc(d.region) + '</span><h3>' + esc(d.name) + '</h3><p>' + esc(d.text) + '</p>' +
        '<div class="dest__bottom"><span>Trips from <b>' + money(d.from) + '</b></span><span class="dest__go"><i class="fas fa-arrow-right"></i></span></div></article>';
    }).join('') || '<p class="empty"><i class="fas fa-map"></i>No destinations in this category yet.</p>';
  }
  onPrices(renderDestinations);

  /* =================================================================== PACKAGES */
  function renderPackages() {
    var sort = $('#pkg-sort').value, list = PACKAGES.slice();
    if (sort === 'price-asc') list.sort(function (a, b) { return a.price - b.price; });
    else if (sort === 'price-desc') list.sort(function (a, b) { return b.price - a.price; });
    else if (sort === 'days') list.sort(function (a, b) { return a.days - b.days; });
    else list.sort(function (a, b) { return a.popular - b.popular; });
    $('#package-grid').innerHTML = list.map(function (p) {
      return '<article class="card"><div class="card__media"><img src="' + img(p.img) + '" alt="" loading="lazy"><div class="card__tags"><span class="badge badge--brand">' + p.badge + '</span><span class="badge badge--glass"><i class="far fa-clock"></i>' + p.days + ' days</span></div>' + favButton('pkg:' + p.id, p.name) + '</div>' +
        '<div class="card__body"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><h3 class="card__title">' + esc(p.name) + '</h3><span class="rating" title="Sample rating"><i class="fas fa-star"></i>' + p.rating + '</span></div>' +
        '<ul class="card__list">' + p.includes.map(function (x) { return '<li><i class="fas fa-check"></i>' + esc(x) + '</li>'; }).join('') + '</ul>' +
        '<div class="card__foot"><div class="price">' + money(p.price) + '<small>per person, from</small><span class="price-alt"><i class="fas fa-wallet"></i> or ' + money(Math.round(p.price * 0.75 / 6)) + '/mo</span></div>' +
        '<button class="btn btn--brand btn--sm" data-book-item="pkg:' + p.id + '">Book now</button></div></div></article>';
    }).join('');
  }
  $('#pkg-sort').addEventListener('change', renderPackages);
  onPrices(renderPackages);

  /* =================================================================== FOOTBALL */
  var matchFilter = 'All', matchTier = {};
  function renderMatches() {
    renderChips($('#match-filters'), ['All', 'AFCON 2027', 'Regional'], matchFilter, function (c) { matchFilter = c; renderMatches(); });
    var list = MATCHES.filter(function (m) { return matchFilter === 'All' || m.cat === matchFilter; });
    $('#match-grid').innerHTML = list.map(function (m) {
      var tier = TIERS.filter(function (t) { return t.id === (matchTier[m.id] || 'standard'); })[0];
      return '<article class="card match-card"><div class="card__media"><img src="' + img(m.img) + '" alt="" loading="lazy"><div class="card__tags"><span class="badge badge--brand"><i class="fas fa-futbol"></i>' + m.cat + '</span></div>' + favButton('match:' + m.id, m.title) +
        '<div class="match-teams"><b>' + esc(m.home) + '</b><span class="vs">VS</span><b>' + esc(m.away) + '</b></div></div>' +
        '<div class="card__body"><h3 class="card__title">' + esc(m.title) + '</h3><div class="card__meta"><span><i class="far fa-calendar"></i>' + esc(m.date) + '</span><span><i class="fas fa-location-dot"></i>' + esc(m.venue) + '</span></div>' +
        '<ul class="card__list">' + m.includes.map(function (x) { return '<li><i class="fas fa-check"></i>' + esc(x) + '</li>'; }).join('') + '</ul>' +
        '<div class="tier-select" role="group" aria-label="Comfort level">' + TIERS.map(function (t) { return '<button class="' + (t.id === tier.id ? 'is-active' : '') + '" data-tier="' + m.id + ':' + t.id + '" aria-pressed="' + (t.id === tier.id) + '">' + t.label + '</button>'; }).join('') + '</div>' +
        '<div class="card__foot"><div class="price">' + money(Math.round(m.price * tier.f)) + '<small>per person · ' + tier.label.toLowerCase() + '</small></div>' +
        '<button class="btn btn--sm" data-book-item="match:' + m.id + '">Book package</button></div></div></article>';
    }).join('');
  }
  $('#match-grid').addEventListener('click', function (e) {
    var b = e.target.closest('[data-tier]'); if (!b) return;
    var parts = b.dataset.tier.split(':'); matchTier[parts[0]] = parts[1]; renderMatches();
  });
  onPrices(renderMatches);

  /* ================================================================= MISS WORLD */
  function renderTiers() {
    $('#tier-grid').innerHTML = MW_TIERS.map(function (t) {
      var left = Math.round((1 - t.seats / 100) * 100);
      return '<article class="tier reveal is-in' + (t.featured ? ' tier--featured' : '') + '">' + (t.featured ? '<span class="badge badge--brand" style="position:absolute;top:-12px;left:28px">Most exclusive</span>' : '') +
        '<span class="tier__icon"><i class="fas ' + t.icon + '"></i></span><h3>' + esc(t.name) + '</h3><div class="price">' + money(t.price) + '<small>' + t.unit + '</small></div>' +
        '<ul>' + t.perks.map(function (p) { return '<li><i class="fas fa-gem"></i>' + esc(p) + '</li>'; }).join('') + '</ul>' +
        '<div class="seats">Interest registered: ' + t.seats + '% (illustrative)<div class="seats-bar"><span style="width:' + t.seats + '%"></span></div></div>' +
        '<button class="btn ' + (t.featured ? 'btn--brand' : 'btn--glass') + ' btn--block" data-book-item="mw:' + t.id + '">Reserve interest</button></article>';
    }).join('');
  }
  onPrices(renderTiers);

  /* ===================================================================== HOTELS */
  var hotelType = 'All';
  function renderHotels() {
    renderChips($('#hotel-filters'), ['All', 'Lodges', 'Resorts', 'City hotels', 'Apartments', 'Guest houses'], hotelType, function (c) { hotelType = c; renderHotels(); });
    var q = $('#hotel-search').value.trim().toLowerCase(), max = Number($('#hotel-price').value);
    $('#hotel-price-label').textContent = 'Max ' + money(max);
    var list = HOTELS.filter(function (h) { return (hotelType === 'All' || h.type === hotelType) && h.price <= max && (!q || (h.name + ' ' + h.loc + ' ' + h.amenities.join(' ')).toLowerCase().indexOf(q) > -1); });
    $('#hotel-grid').innerHTML = list.map(function (h) {
      return '<article class="card"><div class="card__media" style="aspect-ratio:4/3"><img src="' + img(h.img) + '" alt="" loading="lazy"><div class="card__tags"><span class="badge badge--light">' + h.type + '</span></div>' + favButton('hotel:' + h.id, h.name) + '</div>' +
        '<div class="card__body"><div class="card__meta" style="justify-content:space-between"><span><i class="fas fa-location-dot"></i>' + esc(h.loc) + '</span><span class="rating" title="Sample rating"><i class="fas fa-star"></i>' + h.rating + '</span></div>' +
        '<h3 class="card__title">' + esc(h.name) + '</h3><div class="tags">' + h.amenities.map(function (a) { return '<span>' + esc(a) + '</span>'; }).join('') + '</div>' +
        '<div class="card__foot"><div class="price">' + money(h.price) + '<small>per night</small></div><button class="btn btn--sm" data-book-item="hotel:' + h.id + '">Reserve</button></div></div></article>';
    }).join('') || '<p class="empty"><i class="fas fa-bed"></i>No hotels match. Try a higher budget or another type.</p>';
  }
  $('#hotel-search').addEventListener('input', renderHotels);
  $('#hotel-price').addEventListener('input', renderHotels);
  onPrices(renderHotels);

  /* ================================================================== TRANSPORT */
  function renderTransport() {
    $('#transport-grid').innerHTML = TRANSPORT.map(function (t) {
      return '<article class="service reveal is-in"><img src="' + img(t.img) + '" alt="" loading="lazy"><span class="service__icon"><i class="fas ' + t.icon + '"></i></span>' +
        '<h3>' + esc(t.name) + '</h3><p>' + esc(t.text) + '</p><ul>' + t.features.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px"><b>From ' + money(t.from) + '</b><button class="btn btn--glass btn--sm" data-book-item="transport:' + t.id + '">Book</button></div></article>';
    }).join('');
  }
  onPrices(renderTransport);
  var quote = { airport: 'DAR', vehicle: 'saloon' };
  $('#q-airport').innerHTML = AIRPORTS.map(function (a) { return '<option value="' + a.code + '">' + a.name + '</option>'; }).join('');
  function quotePrice() {
    var a = AIRPORTS.filter(function (x) { return x.code === quote.airport; })[0], v = VEHICLES.filter(function (x) { return x.id === quote.vehicle; })[0];
    return Math.round(a.base * v.f * ($('#q-return').checked ? 1.85 : 1) / 5) * 5;
  }
  function renderQuote() {
    $('#q-vehicles').innerHTML = VEHICLES.map(function (v) { return '<button type="button" class="vehicle-opt' + (v.id === quote.vehicle ? ' is-active' : '') + '" data-vehicle="' + v.id + '" aria-pressed="' + (v.id === quote.vehicle) + '"><b>' + v.name + '</b>up to ' + v.seats + ' guests</button>'; }).join('');
    $('#q-price').textContent = money(quotePrice());
  }
  $('#q-vehicles').addEventListener('click', function (e) { var b = e.target.closest('[data-vehicle]'); if (b) { quote.vehicle = b.dataset.vehicle; renderQuote(); } });
  $('#q-airport').addEventListener('change', function () { quote.airport = this.value; renderQuote(); });
  $('#q-return').addEventListener('change', renderQuote);
  $('#q-book').addEventListener('click', function () {
    var v = VEHICLES.filter(function (x) { return x.id === quote.vehicle; })[0];
    openBooking({ title: 'Airport transfer: ' + quote.airport + ' (' + v.name + ($('#q-return').checked ? ', return' : '') + ')', price: quotePrice(), unit: 'trip', instalments: false });
  });
  onPrices(renderQuote);

  /* ================================================================ INVESTMENTS */
  var investCat = 'All';
  $('#invest-filter').innerHTML = ['All', 'Hospitality', 'Tourism', 'Sports', 'Infrastructure', 'Transport'].map(function (c) { return '<option style="color:#172B4D">' + c + '</option>'; }).join('');
  $('#invest-filter').addEventListener('change', function () { investCat = this.value; renderInvest(); });
  function renderInvest() {
    var list = INVESTMENTS.filter(function (p) { return investCat === 'All' || p.cat === investCat; });
    $('#invest-grid').innerHTML = list.map(function (p) {
      return '<article class="invest-card"><div class="card__media"><img src="' + img(p.img) + '" alt="" loading="lazy"><div class="card__tags"><span class="badge badge--light">' + p.cat + '</span><span class="badge badge--brand">Illustrative</span></div>' + favButton('invest:' + p.id, p.name) + '</div>' +
        '<div class="card__body"><h3>' + esc(p.name) + '</h3><p style="font-size:14px">' + esc(p.text) + '</p>' +
        '<div class="invest-stats"><div>Min. investment<b>' + p.min + '</b></div><div>Target ROI*<b>' + p.roi + '</b></div><div>Stage<b>' + esc(p.stage.split(' (')[0]) + '</b></div></div>' +
        '<div><div style="display:flex;justify-content:space-between;font-size:12px"><span>Funding interest</span><b style="color:#fff">' + p.funded + '%</b></div><div class="roi-bar" style="margin-top:6px"><span style="width:' + p.funded + '%"></span></div></div>' +
        '<div class="invest-actions"><button class="btn btn--glass btn--sm" data-detail="invest:' + p.id + '">Details</button><button class="btn btn--brand btn--sm" data-invest="' + p.id + '">Invest now</button></div></div></article>';
    }).join('') || '<p class="empty" style="color:rgb(255 255 255 / .6)"><i class="fas fa-briefcase"></i>No opportunities in this sector yet.</p>';
  }
  renderInvest();

  /* =================================================================== SPORTS */
  var actFilter = 'All';
  function renderActivities() {
    var cats = ['All'].concat(ACTIVITIES.map(function (a) { return a.cat; }).filter(function (c, i, arr) { return arr.indexOf(c) === i; }));
    renderChips($('#activity-filters'), cats, actFilter, function (c) { actFilter = c; renderActivities(); });
    var q = $('#activity-search').value.trim().toLowerCase();
    var list = ACTIVITIES.filter(function (a) { return (actFilter === 'All' || a.cat === actFilter) && (!q || (a.name + ' ' + a.loc + ' ' + a.cat).toLowerCase().indexOf(q) > -1); });
    $('#activity-grid').innerHTML = list.map(function (a) {
      var pct = Math.round(a.reg / a.cap * 100);
      return '<article class="card"><div class="card__media"><img src="' + img(a.img) + '" alt="" loading="lazy"><div class="card__tags"><span class="badge badge--brand">' + a.cat + '</span></div>' + favButton('act:' + a.id, a.name) + '</div>' +
        '<div class="card__body"><h3 class="card__title">' + esc(a.name) + '</h3><div class="card__meta"><span><i class="far fa-calendar"></i>' + esc(a.date) + '</span><span><i class="fas fa-location-dot"></i>' + esc(a.loc) + '</span></div>' +
        '<p class="card__text">' + esc(a.text) + '</p><div class="distance-chips">' + a.distances.map(function (d) { return '<span>' + d + '</span>'; }).join('') + '</div>' +
        '<div class="spots">' + a.reg.toLocaleString() + ' / ' + a.cap.toLocaleString() + ' places (illustrative)<div class="seats-bar"><span style="width:' + pct + '%"></span></div></div>' +
        '<div class="card__foot"><div class="price">' + money(a.fee) + '<small>from, per participant</small></div><button class="btn btn--brand btn--sm" data-register="' + a.id + '">Register now</button></div></div></article>';
    }).join('') || '<p class="empty"><i class="fas fa-person-running"></i>No events match your search.</p>';
  }
  $('#activity-search').addEventListener('input', renderActivities);
  onPrices(renderActivities);

  /* ================================================================== DASHBOARD */
  $('#dash-cards').innerHTML = DASH.map(function (d) {
    return '<div class="dash-card reveal"><i class="fas ' + d.icon + '"></i><div class="num" data-count="' + d.target + '">0</div><div class="lbl">' + d.label + '</div><div class="goal" title="' + d.progress + '% of goal reached"><span data-width="' + d.progress + '"></span></div></div>';
  }).join('');
  var maxCap = Math.max.apply(null, CAPACITY);
  $('#chart-bars').innerHTML = CAPACITY.map(function (v, i) { return '<div><span class="bar" data-height="' + Math.round(v / maxCap * 100) + '" data-value="' + v + 'k"></span><small>' + MONTHS[i] + '</small></div>'; }).join('');

  /* =============================================================== TRIP BUILDER */
  var trip = { dest: 'serengeti', match: 'none', hotel: 'basic', extras: ['transfer'], travelers: 2, nights: 4, plan: 'full', months: 6 };
  function optHTML(list, group, multi) {
    return list.map(function (o) {
      var on = multi ? trip[group].indexOf(o.id) > -1 : trip[group] === o.id;
      var suffix = group === 'hotel' ? '/night' : group === 'extras' || group === 'dest' || group === 'match' ? (o.price ? ' pp' : '') : '';
      return '<button type="button" class="opt' + (on ? ' is-active' : '') + '" data-opt="' + group + ':' + o.id + '" aria-pressed="' + on + '"><span class="check-dot"></span><b>' + esc(o.name) + '</b><span>' + (o.price ? money(o.price) + suffix : 'Included') + '</span></button>';
    }).join('');
  }
  function tripTotal() {
    var d = BUILDER.dest.filter(function (x) { return x.id === trip.dest; })[0];
    var m = BUILDER.match.filter(function (x) { return x.id === trip.match; })[0];
    var h = BUILDER.hotel.filter(function (x) { return x.id === trip.hotel; })[0];
    var ex = BUILDER.extras.filter(function (x) { return trip.extras.indexOf(x.id) > -1; });
    var lines = [[d.name + ' package × ' + trip.travelers, d.price * trip.travelers]];
    if (m.price) lines.push([m.name + ' × ' + trip.travelers, m.price * trip.travelers]);
    lines.push([h.name + ' × ' + trip.nights + ' nights', h.price * trip.nights * Math.ceil(trip.travelers / 2)]);
    ex.forEach(function (x) { lines.push([x.name + ' × ' + trip.travelers, x.price * trip.travelers]); });
    var total = lines.reduce(function (s, l) { return s + l[1]; }, 0);
    if (trip.travelers >= 6) { var disc = Math.round(total * 0.08); lines.push(['Group saving (6+)', -disc]); total -= disc; }
    return { d: d, lines: lines, total: total };
  }
  function renderBuilder() {
    $('#b-dest').innerHTML = optHTML(BUILDER.dest, 'dest');
    $('#b-match').innerHTML = optHTML(BUILDER.match, 'match');
    $('#b-hotel').innerHTML = optHTML(BUILDER.hotel, 'hotel');
    $('#b-extras').innerHTML = optHTML(BUILDER.extras, 'extras', true);
    $('#b-travelers').textContent = trip.travelers; $('#b-nights').textContent = trip.nights;
    var t = tripTotal();
    $('#sum-img').src = img(t.d.img); $('#sum-title').textContent = t.d.name + ' · ' + trip.nights + ' nights';
    $('#sum-lines').innerHTML = t.lines.map(function (l) { return '<div><span>' + esc(l[0]) + '</span><b style="color:#fff">' + (l[1] < 0 ? '−' + money(-l[1]) : money(l[1])) + '</b></div>'; }).join('') + ($('#b-date').value ? '<div><span>Travel date</span><b style="color:#fff">' + $('#b-date').value + '</b></div>' : '');
    $('#sum-total').textContent = money(t.total);
    var dep = Math.round(t.total * 0.25);
    $('#plan-deposit').textContent = money(dep); $('#plan-monthly').textContent = money(Math.round((t.total - dep) / trip.months)); $('#plan-months-label').textContent = trip.months;
  }
  $('.builder-form').addEventListener('click', function (e) {
    var b = e.target.closest('[data-opt]');
    if (b) {
      var p = b.dataset.opt.split(':');
      if (p[0] === 'extras') { var i = trip.extras.indexOf(p[1]); if (i > -1) trip.extras.splice(i, 1); else trip.extras.push(p[1]); }
      else trip[p[0]] = p[1];
      renderBuilder(); return;
    }
    var c = e.target.closest('[data-counter]');
    if (c) { var k = c.dataset.counter; trip[k] = Math.min(k === 'travelers' ? 60 : 30, Math.max(1, trip[k] + Number(c.dataset.d))); renderBuilder(); }
  });
  $('#b-date').min = todayISO();
  $('#b-date').addEventListener('change', renderBuilder);
  $$('.plan-toggle button').forEach(function (b) {
    b.addEventListener('click', function () {
      trip.plan = b.dataset.plan;
      $$('.plan-toggle button').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      $('#plan-box').hidden = trip.plan !== 'instalments';
    });
  });
  $('#plan-months').addEventListener('input', function () { trip.months = Number(this.value); renderBuilder(); });
  $('#b-book').addEventListener('click', function () {
    var t = tripTotal();
    openBooking({ title: 'Custom trip: ' + t.d.name + ', ' + trip.nights + ' nights', price: Math.round(t.total / trip.travelers), unit: 'person', instalments: true, image: img(t.d.img), adults: trip.travelers, from: $('#b-date').value, plan: trip.plan });
  });
  onPrices(renderBuilder);

  /* ============================================================ WHY / PARTNERS */
  $('#why-grid').innerHTML = WHY.map(function (w) { return '<div class="why reveal"><span class="why__icon"><i class="fas ' + w[0] + '"></i></span><h3>' + w[1] + '</h3><p>' + w[2] + '</p></div>'; }).join('');
  $('#partners-grid').innerHTML = PARTNERS.map(function (p) { return '<div class="partner reveal"><i class="fas ' + p[0] + '"></i>' + p[1] + '</div>'; }).join('');
  $('#faq').innerHTML = FAQ.map(function (f, i) { return '<details class="reveal"' + (i === 0 ? ' open' : '') + '><summary>' + f[0] + '<i class="fas fa-plus"></i></summary><p>' + f[1] + '</p></details>'; }).join('');

  /* ==================================================================== GALLERY */
  var galFilter = 'All', galIndex = 0, galVisible = [];
  function renderGallery() {
    renderChips($('#gallery-filters'), ['All', 'Wildlife', 'Beaches', 'Culture', 'Events', 'Cities'], galFilter, function (c) { galFilter = c; renderGallery(); });
    galVisible = GALLERY.filter(function (g) { return galFilter === 'All' || g.cat === galFilter; });
    $('#gallery-grid').innerHTML = galVisible.map(function (g, i) { return '<figure tabindex="0" role="button" data-gal="' + i + '" aria-label="View ' + esc(g.cap) + '"><img src="' + img(g.img) + '" alt="' + esc(g.cap) + '" loading="lazy"><figcaption>' + esc(g.cap) + '</figcaption></figure>'; }).join('');
  }
  renderGallery();
  var lb = $('#lightbox');
  function showLb(i) { galIndex = (i + galVisible.length) % galVisible.length; var g = galVisible[galIndex]; $('#lb-img').src = img(g.img); $('#lb-img').alt = g.cap; $('#lb-cap').textContent = g.cap + ' · ' + (galIndex + 1) + ' / ' + galVisible.length; }
  function openLb(i) { showLb(i); lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false'); document.body.classList.add('no-scroll'); $('.lb-close', lb).focus(); }
  function closeLb() { lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true'); document.body.classList.remove('no-scroll'); }
  $('#gallery-grid').addEventListener('click', function (e) { var f = e.target.closest('[data-gal]'); if (f) openLb(Number(f.dataset.gal)); });
  $('#gallery-grid').addEventListener('keydown', function (e) { var f = e.target.closest('[data-gal]'); if (f && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openLb(Number(f.dataset.gal)); } });
  $('.lb-close', lb).addEventListener('click', closeLb);
  $('.lb-prev', lb).addEventListener('click', function () { showLb(galIndex - 1); });
  $('.lb-next', lb).addEventListener('click', function () { showLb(galIndex + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });

  /* =============================================================== TESTIMONIALS */
  (function testimonials() {
    var track = $('#t-track'), dots = $('#t-dots'), i = 0, timer;
    track.innerHTML = TESTIMONIALS.map(function (t) {
      var initials = t.name.split(' ').map(function (w) { return w[0]; }).join('');
      return '<div class="t-slide"><div class="t-card"><i class="fas fa-quote-left quote-icon"></i><blockquote>“' + esc(t.text) + '”</blockquote>' +
        '<div class="rating" style="justify-content:center;margin-top:14px"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div>' +
        '<div class="t-person"><span class="t-avatar">' + initials + '</span><span><b>' + esc(t.name) + '</b><span>' + esc(t.from) + ' · ' + esc(t.trip) + ' · sample</span></span></div></div></div>';
    }).join('');
    dots.innerHTML = TESTIMONIALS.map(function (_, n) { return '<button aria-label="Testimonial ' + (n + 1) + '"></button>'; }).join('');
    function go(n) {
      i = (n + TESTIMONIALS.length) % TESTIMONIALS.length;
      track.style.transform = 'translateX(-' + i * 100 + '%)';
      $$('button', dots).forEach(function (d, k) { d.classList.toggle('is-active', k === i); d.setAttribute('aria-current', String(k === i)); });
    }
    function auto() { clearInterval(timer); if (!reduceMotion) timer = setInterval(function () { go(i + 1); }, 6500); }
    $('#t-prev').addEventListener('click', function () { go(i - 1); auto(); });
    $('#t-next').addEventListener('click', function () { go(i + 1); auto(); });
    dots.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { go($$('button', dots).indexOf(b)); auto(); } });
    var startX = null;
    track.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', function (e) { if (startX === null) return; var dx = e.changedTouches[0].clientX - startX; if (Math.abs(dx) > 40) { go(i + (dx < 0 ? 1 : -1)); auto(); } startX = null; });
    go(0); auto();
  })();

  /* ================================================================ FAVOURITES */
  function lookup(key) {
    var p = key.split(':'), type = p[0], id = p[1], x;
    var map = {
      dest: [DESTINATIONS, 'destinations', function (o) { return o.region; }],
      pkg: [PACKAGES, 'packages', function (o) { return o.days + ' days · ' + money(o.price); }],
      match: [MATCHES, 'football', function (o) { return o.date; }],
      hotel: [HOTELS, 'hotels', function (o) { return o.loc + ' · ' + money(o.price) + '/night'; }],
      invest: [INVESTMENTS, 'investments', function (o) { return o.cat + ' · min ' + o.min; }],
      act: [ACTIVITIES, 'sports', function (o) { return o.date; }],
    }[type];
    if (!map) return null;
    x = map[0].filter(function (o) { return o.id === id; })[0];
    return x ? { name: x.name || x.title, img: img(x.img), section: map[1], sub: map[2](x) } : null;
  }
  function renderFavs() {
    $('#favorites-count').textContent = state.favorites.length;
    var items = state.favorites.map(function (k) { var o = lookup(k); return o ? '<div class="fav-item"><img src="' + o.img + '" alt=""><div><b>' + esc(o.name) + '</b><small>' + esc(o.sub) + '</small></div><a class="btn btn--sm btn--outline" href="#' + o.section + '" data-close-drawer>View</a><button data-fav="' + k + '" aria-label="Remove ' + esc(o.name) + '"><i class="fas fa-trash"></i></button></div>' : ''; }).join('');
    $('#fav-list').innerHTML = items || '<p class="empty"><i class="far fa-heart"></i>Nothing saved yet. Tap the heart on any destination, package, match, hotel or event.</p>';
  }
  function toggleFav(key) {
    var i = state.favorites.indexOf(key), o = lookup(key);
    if (i > -1) state.favorites.splice(i, 1); else state.favorites.push(key);
    store('prv-favorites', state.favorites);
    $$('[data-fav="' + key + '"].card__fav').forEach(function (b) {
      var on = i === -1;
      b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on));
      b.innerHTML = '<i class="' + (on ? 'fas' : 'far') + ' fa-heart"></i>';
    });
    renderFavs();
    if (o) toast(i > -1 ? 'Removed ' + o.name + ' from favourites' : 'Saved ' + o.name + ' to favourites', 'info');
  }
  var drawer = $('#fav-drawer');
  function setDrawer(open) { drawer.classList.toggle('is-open', open); drawer.setAttribute('aria-hidden', String(!open)); document.body.classList.toggle('no-scroll', open); if (open) $('.modal__close', drawer).focus(); }
  $('#favorites-btn').addEventListener('click', function () { renderFavs(); setDrawer(true); });
  drawer.addEventListener('click', function (e) { if (e.target.closest('[data-close-drawer]')) setDrawer(false); });

  /* ============================================================ SEARCH PALETTE */
  var palette = $('#palette'), pInput = $('#palette-input'), pResults = $('#palette-results'), pActive = 0, pList = [];
  var INDEX = [].concat(
    DESTINATIONS.map(function (d) { return { t: 'Destination', name: d.name, sub: d.region, img: d.img, go: 'detail:dest:' + d.id, k: d.cat + ' ' + d.highlights.join(' ') }; }),
    PACKAGES.map(function (p) { return { t: 'Package', name: p.name, sub: p.days + ' days', img: p.img, go: 'packages', k: p.includes.join(' ') }; }),
    MATCHES.map(function (m) { return { t: 'Football', name: m.title, sub: m.date, img: m.img, go: 'football', k: 'afcon football match ' + m.venue }; }),
    MW_TIERS.map(function (m) { return { t: 'Miss World', name: m.name, sub: 'Miss World 2027 experience', img: 'resort-deck', go: 'miss-world', k: 'miss world pageant vip table' }; }),
    HOTELS.map(function (h) { return { t: 'Hotel', name: h.name, sub: h.loc, img: h.img, go: 'hotels', k: h.type + ' ' + h.amenities.join(' ') }; }),
    TRANSPORT.map(function (t) { return { t: 'Transport', name: t.name, sub: t.text, img: t.img, go: 'transport', k: t.features.join(' ') }; }),
    INVESTMENTS.map(function (p) { return { t: 'Investment', name: p.name, sub: p.cat, img: p.img, go: 'detail:invest:' + p.id, k: p.text }; }),
    ACTIVITIES.map(function (a) { return { t: 'Sports', name: a.name, sub: a.date + ' · ' + a.loc, img: a.img, go: 'sports', k: a.cat + ' ' + a.text }; })
  );
  function setPalette(open) {
    palette.classList.toggle('is-open', open); palette.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('no-scroll', open);
    if (open) { pInput.value = ''; renderPalette(); setTimeout(function () { pInput.focus(); }, 40); }
  }
  function renderPalette() {
    var q = pInput.value.trim().toLowerCase();
    if (!q) {
      pList = [];
      pResults.innerHTML = '<div class="palette__hint">Popular searches<div class="chips">' + ['Serengeti', 'AFCON', 'Zanzibar', 'Marathon', 'Resort', 'Miss World', 'Invest'].map(function (s) { return '<button class="chip" data-suggest="' + s + '">' + s + '</button>'; }).join('') + '</div></div>';
      return;
    }
    pList = INDEX.filter(function (r) { return (r.name + ' ' + r.sub + ' ' + r.t + ' ' + r.k).toLowerCase().indexOf(q) > -1; }).slice(0, 8);
    pActive = 0;
    pResults.innerHTML = pList.length ? pList.map(function (r, i) { return '<a href="#" data-go="' + r.go + '" class="' + (i === 0 ? 'is-active' : '') + '"><img src="' + img(r.img) + '" alt=""><span style="min-width:0"><b>' + esc(r.name) + '</b><small>' + esc(r.sub) + '</small></span><span class="badge badge--outline">' + r.t + '</span></a>'; }).join('')
      : '<p class="palette__hint">No results for “' + esc(q) + '”. Try a destination or event.</p>';
  }
  function goTo(target) {
    setPalette(false);
    if (target.indexOf('detail:') === 0) openDetail(target.slice(7)); else scrollToId(target);
  }
  pInput.addEventListener('input', renderPalette);
  pInput.addEventListener('keydown', function (e) {
    var links = $$('a', pResults);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!links.length) return; pActive = (pActive + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length; links.forEach(function (a, i) { a.classList.toggle('is-active', i === pActive); }); }
    if (e.key === 'Enter' && pList[pActive]) { e.preventDefault(); goTo(pList[pActive].go); }
  });
  pResults.addEventListener('click', function (e) {
    var s = e.target.closest('[data-suggest]'); if (s) { pInput.value = s.dataset.suggest; renderPalette(); pInput.focus(); return; }
    var a = e.target.closest('[data-go]'); if (a) { e.preventDefault(); goTo(a.dataset.go); }
  });
  palette.addEventListener('click', function (e) { if (e.target.closest('[data-close-palette]')) setPalette(false); });
  $('#open-search').addEventListener('click', function () { setPalette(true); });
  document.addEventListener('click', function (e) { if (e.target.closest('[data-open-search]')) setPalette(true); });
  document.addEventListener('keydown', function (e) { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette(!palette.classList.contains('is-open')); } });

  /* ===================================================================== MODALS */
  var lastFocus = null;
  function openModal(id) {
    var m = document.getElementById(id); lastFocus = document.activeElement;
    m.classList.add('is-open'); m.setAttribute('aria-hidden', 'false'); document.body.classList.add('no-scroll');
    setTimeout(function () { var f = $('.modal__body input, .modal__body select, .modal__body button, .modal__close', m); if (f) f.focus(); }, 60);
  }
  function closeModal(m) {
    m.classList.remove('is-open'); m.setAttribute('aria-hidden', 'true');
    if (!$('.modal.is-open') && !drawer.classList.contains('is-open')) document.body.classList.remove('no-scroll');
    if (lastFocus) lastFocus.focus();
  }
  $$('.modal').forEach(function (m) { m.addEventListener('click', function (e) { if (e.target.closest('[data-close-modal]')) closeModal(m); }); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (lb.classList.contains('is-open')) return closeLb();
      if (palette.classList.contains('is-open')) return setPalette(false);
      var m = $('.modal.is-open'); if (m) return closeModal(m);
      if (drawer.classList.contains('is-open')) return setDrawer(false);
      if (mmenu.classList.contains('is-open')) { setMenu(false); burger.focus(); }
    }
    if (lb.classList.contains('is-open')) { if (e.key === 'ArrowLeft') showLb(galIndex - 1); if (e.key === 'ArrowRight') showLb(galIndex + 1); }
    var open = $('.modal.is-open');
    if (open && e.key === 'Tab') {
      var f = $$('a[href], button:not([disabled]), input, select, textarea', open).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  // Detail modal
  function openDetail(key) {
    var p = key.split(':'), body = $('#detail-body');
    if (p[0] === 'dest') {
      var d = DESTINATIONS.filter(function (x) { return x.id === p[1]; })[0]; if (!d) return;
      $('#detail-title').textContent = d.name; $('#detail-sub').textContent = d.region + ' · ' + d.cat;
      var stays = HOTELS.filter(function (h) { return h.loc.toLowerCase().indexOf(d.name.split(' ')[0].toLowerCase()) > -1; });
      body.innerHTML = '<img src="' + img(d.img) + '" alt="" style="border-radius:18px;aspect-ratio:16/9;object-fit:cover;width:100%">' +
        '<p style="margin-top:16px">' + esc(d.text) + '</p><p style="margin-top:12px"><b>Best time to visit:</b> ' + esc(d.best) + '</p>' +
        '<ul class="card__list" style="margin-top:14px">' + d.highlights.map(function (h) { return '<li><i class="fas fa-check"></i>' + esc(h) + '</li>'; }).join('') + '</ul>' +
        (stays.length ? '<p style="margin-top:16px"><b>Stay nearby:</b> ' + stays.map(function (s) { return esc(s.name); }).join(', ') + '</p>' : '') +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:22px"><button class="btn btn--brand" data-book-item="dest:' + d.id + '">Plan a trip from ' + money(d.from) + '</button><a class="btn btn--outline" href="#hotels" data-close-modal>See hotels</a></div>';
    } else if (p[0] === 'invest') {
      var v = INVESTMENTS.filter(function (x) { return x.id === p[1]; })[0]; if (!v) return;
      $('#detail-title').textContent = v.name; $('#detail-sub').textContent = v.cat + ' · ' + v.stage;
      body.innerHTML = '<img src="' + img(v.img) + '" alt="" style="border-radius:18px;aspect-ratio:16/9;object-fit:cover;width:100%">' +
        '<p style="margin-top:16px">' + esc(v.text) + '</p><div class="review" style="margin-top:16px"><div><span>Minimum investment</span><span>' + v.min + '</span></div><div><span>Target ROI (indicative)</span><span>' + v.roi + '</span></div><div><span>Funding interest</span><span>' + v.funded + '%</span></div><div><span>Stage</span><span>' + esc(v.stage) + '</span></div></div>' +
        '<ul class="card__list" style="margin-top:16px">' + v.points.map(function (h) { return '<li><i class="fas fa-check"></i>' + esc(h) + '</li>'; }).join('') + '</ul>' +
        '<p class="notice"><i class="fas fa-circle-info"></i><span>Illustrative concept. Not an offer or solicitation. Independent due diligence required.</span></p>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:18px"><button class="btn btn--brand" data-invest="' + v.id + '">Express interest</button><button class="btn btn--outline" data-download="' + v.id + '"><i class="fas fa-download"></i> Project sheet</button></div>';
    }
    openModal('detail-modal');
  }

  /* ==================================================================== BOOKING */
  var BOOKABLE = [{ key: 'custom', title: 'Custom trip (our team will plan it)', price: 0, unit: 'trip', instalments: false }]
    .concat(PACKAGES.map(function (p) { return { key: 'pkg:' + p.id, title: p.name + ' (' + p.days + ' days)', price: p.price, unit: 'person', instalments: true, image: img(p.img) }; }))
    .concat(MATCHES.map(function (m) { return { key: 'match:' + m.id, title: m.title + ' package', price: m.price, unit: 'person', instalments: true, image: img(m.img) }; }))
    .concat(MW_TIERS.map(function (m) { return { key: 'mw:' + m.id, title: 'Miss World 2027: ' + m.name, price: m.price, unit: 'person', instalments: true, image: img('resort-deck') }; }))
    .concat(HOTELS.map(function (h) { return { key: 'hotel:' + h.id, title: h.name, price: h.price, unit: 'night', instalments: false, image: img(h.img) }; }))
    .concat(TRANSPORT.map(function (t) { return { key: 'transport:' + t.id, title: t.name, price: t.from, unit: 'trip', instalments: false, image: img(t.img) }; }))
    .concat(DESTINATIONS.map(function (d) { return { key: 'dest:' + d.id, title: 'Trip to ' + d.name, price: d.from, unit: 'person', instalments: true, image: img(d.img) }; }));

  var bk = { step: 1, item: BOOKABLE[0], type: 'Individual', plan: 'full', months: 6 };
  var bkSelect = $('#bk-select');
  bkSelect.innerHTML = BOOKABLE.map(function (b, i) { return '<option value="' + i + '">' + esc(b.title) + '</option>'; }).join('');
  bkSelect.addEventListener('change', function () {
    if (this.value === 'adhoc') return;
    bk.item = BOOKABLE[Number(this.value)];
    if (!bk.item.instalments) bk.plan = 'full';
    renderBkMeta();
  });

  function bkTotal() {
    var it = bk.item; if (!it.price) return 0;
    var adults = Number($('#bk-adults').value) || 1, kids = Number($('#bk-children').value) || 0;
    var from = $('#bk-from').value, to = $('#bk-to').value;
    var nights = from && to ? Math.max(1, Math.round((new Date(to) - new Date(from)) / 864e5)) : 1;
    if (it.unit === 'night') return it.price * nights;
    if (it.unit === 'person') return Math.round(it.price * (adults + kids * 0.7));
    return it.price;
  }
  function renderBkMeta() {
    $('#bk-item').textContent = bk.item.title;
    $('#bk-type').innerHTML = [['Individual', '1 – 2 travellers'], ['Group', '3+ travellers'], ['Corporate', 'Teams & delegations'], ['Family', 'With children']].map(function (t) {
      return '<button type="button" class="opt' + (bk.type === t[0] ? ' is-active' : '') + '" data-bktype="' + t[0] + '"><span class="check-dot"></span><b>' + t[0] + '</b><span>' + t[1] + '</span></button>';
    }).join('');
    $('#bk-plan').innerHTML = [['full', 'Pay in full', 'After partners confirm'], ['instalments', 'Instalments', bk.item.instalments ? '25% deposit + monthly' : 'Not available for this item']].map(function (p) {
      var disabled = p[0] === 'instalments' && !bk.item.instalments;
      return '<button type="button" class="opt' + (bk.plan === p[0] ? ' is-active' : '') + '" data-bkplan="' + p[0] + '"' + (disabled ? ' disabled style="opacity:.5;cursor:not-allowed"' : '') + '><span class="check-dot"></span><b>' + p[1] + '</b><span>' + p[2] + '</span></button>';
    }).join('');
    $('#bk-plan-box').hidden = bk.plan !== 'instalments';
    var total = bkTotal(), cur = $('#bk-currency').value, dep = Math.round(total * 0.25);
    $('#bk-total').textContent = total ? money(total, cur) : 'Quoted on request';
    $('#bk-deposit').textContent = money(dep, cur); $('#bk-monthly').textContent = money(Math.round((total - dep) / bk.months), cur); $('#bk-months-label').textContent = bk.months;
  }
  $('#booking-form').addEventListener('click', function (e) {
    var t = e.target.closest('[data-bktype]'); if (t) { bk.type = t.dataset.bktype; renderBkMeta(); }
    var p = e.target.closest('[data-bkplan]'); if (p && !p.disabled) { bk.plan = p.dataset.bkplan; renderBkMeta(); }
  });
  ['#bk-adults', '#bk-children', '#bk-from', '#bk-to', '#bk-currency'].forEach(function (s) { $(s).addEventListener('input', renderBkMeta); });
  $('#bk-months').addEventListener('input', function () { bk.months = Number(this.value); renderBkMeta(); });
  $('#bk-from').addEventListener('change', function () { $('#bk-to').min = this.value; });

  function setError(input, msg) {
    input.classList.toggle('is-invalid', !!msg); input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    var err = input.parentElement.querySelector('.error-text'); if (err) err.textContent = msg || '';
    return !msg;
  }
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  function validateStep(n) {
    var ok = true;
    if (n === 1) {
      ok = setError($('#bk-from'), $('#bk-from').value ? '' : 'Start date is required') && ok;
      var to = $('#bk-to').value, from = $('#bk-from').value;
      ok = setError($('#bk-to'), !to ? 'End date is required' : from && to < from ? 'End date must be after start date' : '') && ok;
    }
    if (n === 3) {
      ok = setError($('#bk-name'), $('#bk-name').value.trim() ? '' : 'Full name is required') && ok;
      ok = setError($('#bk-email'), EMAIL_RE.test($('#bk-email').value) ? '' : 'Enter a valid email address') && ok;
      var ph = $('#bk-phone').value; ok = setError($('#bk-phone'), ph && !/^\+?[\d\s()-]{7,}$/.test(ph) ? 'Enter a valid phone number' : '') && ok;
    }
    if (n === 4) { var acc = $('#bk-terms').checked; $('#bk-terms-error').textContent = acc ? '' : 'Please accept the booking terms'; ok = acc; }
    if (!ok) { var bad = $('.step.is-active .is-invalid'); if (bad) bad.focus(); }
    return ok;
  }
  function showStep(n) {
    bk.step = n;
    $$('#booking-form .step').forEach(function (s) { s.classList.toggle('is-active', Number(s.dataset.step) === n); });
    $$('#bk-steps span').forEach(function (s, i) { s.classList.toggle('is-done', i < n); });
    $('#bk-back').textContent = n === 1 ? 'Cancel' : n === 5 ? 'Close' : 'Back';
    $('#bk-next').innerHTML = n === 4 ? '<i class="fas fa-check"></i> Submit request' : n === 5 ? 'Done' : 'Continue <i class="fas fa-arrow-right"></i>';
    $('#bk-next').className = 'btn' + (n === 4 ? ' btn--brand' : '');
    $('#bk-back').hidden = n === 5;
    if (n === 4) {
      var total = bkTotal(), cur = $('#bk-currency').value, dep = Math.round(total * 0.25);
      var rows = [['Booking', bk.item.title], ['Type', bk.type], ['Dates', $('#bk-from').value + ' → ' + $('#bk-to').value], ['Travellers', $('#bk-adults').value + ' adults' + (Number($('#bk-children').value) ? ', ' + $('#bk-children').value + ' children' : '')],
        ['Payment', bk.plan === 'instalments' ? '25% deposit (' + money(dep, cur) + ') + ' + bk.months + ' × ' + money(Math.round((total - dep) / bk.months), cur) : 'Pay in full after confirmation'], ['Lead traveller', $('#bk-name').value + ' · ' + $('#bk-email').value], ['Estimated total', total ? money(total, cur) : 'Quoted on request']];
      $('#bk-review').innerHTML = rows.map(function (r) { return '<div><span>' + r[0] + '</span><span>' + esc(r[1]) + '</span></div>'; }).join('');
    }
  }
  $('#bk-next').addEventListener('click', function () {
    if (bk.step === 5) return closeModal($('#booking-modal'));
    if (!validateStep(bk.step)) return;
    if (bk.step === 4) {
      var btn = this; btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';
      setTimeout(function () {
        btn.disabled = false;
        var r = ref(); $('#bk-ref').textContent = r;
        var hist = store('prv-requests') || []; hist.unshift({ ref: r, item: bk.item.title, at: new Date().toISOString() }); store('prv-requests', hist.slice(0, 20));
        showStep(5); toast('Request ' + r + ' received (preview, no payment taken)');
      }, 900);
      return;
    }
    showStep(bk.step + 1);
  });
  $('#bk-back').addEventListener('click', function () { if (bk.step === 1) closeModal($('#booking-modal')); else showStep(bk.step - 1); });

  function openBooking(opts) {
    opts = opts || {};
    $('#booking-form').reset();
    $$('#booking-form .is-invalid').forEach(function (i) { setError(i, ''); });
    $('#bk-terms-error').textContent = '';
    var idx = 0;
    if (opts.key) { BOOKABLE.forEach(function (b, i) { if (b.key === opts.key) idx = i; }); bk.item = BOOKABLE[idx]; }
    else if (opts.title) { bk.item = { key: 'adhoc', title: opts.title, price: opts.price || 0, unit: opts.unit || 'trip', instalments: !!opts.instalments }; }
    else bk.item = BOOKABLE[0];
    if (opts.title) { var o = document.createElement('option'); o.value = 'adhoc'; bkSelect.querySelector('[value="adhoc"]') && bkSelect.querySelector('[value="adhoc"]').remove(); o.textContent = opts.title; bkSelect.prepend(o); bkSelect.value = 'adhoc'; bkSelect.onchange = null; }
    else bkSelect.value = String(idx);
    bk.type = 'Individual'; bk.plan = opts.plan === 'instalments' && bk.item.instalments ? 'instalments' : 'full'; bk.months = 6; $('#bk-months').value = 6;
    $('#bk-from').min = todayISO(); $('#bk-to').min = todayISO();
    if (opts.from) $('#bk-from').value = opts.from;
    if (opts.adults) $('#bk-adults').value = opts.adults;
    $('#bk-currency').value = state.currency;
    renderBkMeta(); showStep(1); openModal('booking-modal');
  }
  bkSelect.addEventListener('change', function () {
    if (this.value === 'adhoc') return;
    var a = bkSelect.querySelector('[value="adhoc"]'); if (a) a.remove();
  });

  /* ============================================================ FORM MODAL */
  var FORMS = {
    investor: { title: 'Become an investor', sub: 'Our investment team replies within two business days.', submit: 'Register interest', prefix: 'INV', fields: [
      ['name', 'Full name', 'text', true], ['email', 'Email', 'email', true], ['phone', 'Phone', 'tel', false], ['country', 'Country', 'text', true],
      ['company', 'Company (optional)', 'text', false], ['amount', 'Investment range', ['$50k – $250k', '$250k – $1M', '$1M – $5M', '$5M+'], true], ['interest', 'Area of interest', ['Hospitality', 'Tourism', 'Sports', 'Infrastructure', 'Transport'], true], ['message', 'Message (optional)', 'textarea', false]] },
    proposal: { title: 'Submit an investment proposal', sub: 'Project owners: tell us about your opportunity.', submit: 'Submit proposal', prefix: 'PRP', fields: [
      ['name', 'Full name', 'text', true], ['email', 'Email', 'email', true], ['company', 'Organisation', 'text', true], ['sector', 'Sector', ['Hospitality', 'Tourism', 'Sports', 'Infrastructure', 'Transport', 'Other'], true],
      ['capital', 'Capital sought (USD)', 'text', true], ['location', 'Project location', 'text', true], ['summary', 'Project summary', 'textarea', true]] },
  };
  function openForm(kind, extra) {
    var cfg = kind === 'register' ? {
      title: 'Register: ' + extra.name, sub: extra.date + ' · ' + extra.loc + ' · from ' + money(extra.fee), submit: 'Complete registration', prefix: 'REG', fields: [
        ['name', 'Participant name', 'text', true], ['email', 'Email', 'email', true], ['phone', 'Phone', 'tel', true], ['category', 'Distance / category', extra.distances, true],
        ['shirt', 'T-shirt size', ['XS', 'S', 'M', 'L', 'XL', 'XXL'], true], ['country', 'Country', 'text', true], ['emergency', 'Emergency contact', 'text', true], ['travel', 'Add travel & hotel package?', ['No, registration only', 'Yes, send me options'], true]] } : FORMS[kind];
    $('#fm-title').textContent = cfg.title; $('#fm-sub').textContent = cfg.sub + (extra && extra.project ? ' · ' + extra.project : '');
    var form = $('#fm-form');
    form.innerHTML = '<div class="form-row">' + cfg.fields.map(function (f) {
      var id = 'fm-' + f[0], span = f[2] === 'textarea' ? ' style="grid-column:1/-1"' : '';
      var control = Array.isArray(f[2]) ? '<select class="input" id="' + id + '" name="' + f[0] + '">' + f[2].map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select>'
        : f[2] === 'textarea' ? '<textarea class="input" id="' + id + '" name="' + f[0] + '" rows="4"' + (f[3] ? ' required' : '') + '></textarea>'
          : '<input class="input" id="' + id + '" name="' + f[0] + '" type="' + f[2] + '"' + (f[3] ? ' required' : '') + '>';
      return '<div class="field"' + span + '><label for="' + id + '">' + esc(f[1]) + (f[3] ? ' *' : '') + '</label>' + control + '<span class="error-text"></span></div>';
    }).join('') + '</div><label class="check" style="margin-top:16px"><input type="checkbox" name="consent"> I agree to be contacted and accept the privacy policy.</label><span class="error-text" id="fm-consent-error"></span>' +
      '<button class="btn btn--brand btn--lg btn--block" style="margin-top:18px" type="submit">' + cfg.submit + '</button>';
    form.onsubmit = function (e) {
      e.preventDefault();
      var ok = true;
      $$('input[required], textarea[required]', form).forEach(function (i) { ok = setError(i, i.value.trim() ? '' : 'This field is required') && ok; });
      $$('input[type="email"]', form).forEach(function (i) { if (i.value) ok = setError(i, EMAIL_RE.test(i.value) ? '' : 'Enter a valid email address') && ok; });
      $$('input[type="tel"]', form).forEach(function (i) { if (i.value) ok = setError(i, /^\+?[\d\s()-]{7,}$/.test(i.value) ? '' : 'Enter a valid phone number') && ok; });
      var consent = form.elements.consent.checked; $('#fm-consent-error').textContent = consent ? '' : 'Please accept to continue'; ok = ok && consent;
      if (!ok) { var bad = $('.is-invalid', form); if (bad) bad.focus(); return; }
      var r = ref(cfg.prefix);
      form.innerHTML = '<div class="success"><div class="success__icon"><i class="fas fa-check"></i></div><h3 style="font-size:1.4rem">Thank you!</h3><p style="color:var(--muted);margin-top:8px">We received your submission and will be in touch shortly.</p><span class="ref">' + r + '</span><p class="notice" style="text-align:left"><i class="fas fa-circle-info"></i><span>Website preview: this form was not sent to a server.</span></p><button type="button" class="btn btn--outline" data-close-modal style="margin-top:16px">Close</button></div>';
      toast('Submitted successfully (' + r + ')');
    };
    openModal('form-modal');
  }

  function downloadSheet(id) {
    var v = INVESTMENTS.filter(function (x) { return x.id === id; })[0]; if (!v) return;
    var text = ['PRESTIVA LIMITED: PROJECT INFORMATION SHEET', 'STATUS: ILLUSTRATIVE CONCEPT (not an offer or solicitation)', '', 'Project: ' + v.name, 'Sector: ' + v.cat, 'Minimum investment: ' + v.min, 'Target ROI (indicative): ' + v.roi, 'Stage: ' + v.stage, '', v.text, '', 'Highlights:'].concat(v.points.map(function (p) { return ' - ' + p; }), ['', 'Contact: info@prestiva.com']).join('\n');
    var url = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
    var a = document.createElement('a'); a.href = url; a.download = 'prestiva-' + v.id + '.txt'; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
    toast('Project sheet downloaded');
  }

  /* ======================================================== GLOBAL DELEGATION */
  document.addEventListener('click', function (e) {
    var t;
    if ((t = e.target.closest('[data-fav]'))) { e.preventDefault(); e.stopPropagation(); return toggleFav(t.dataset.fav); }
    if ((t = e.target.closest('[data-book]'))) { e.preventDefault(); return openBooking(); }
    if ((t = e.target.closest('[data-book-item]'))) {
      e.preventDefault(); e.stopPropagation();
      var m = $('#detail-modal'); if (m.classList.contains('is-open')) closeModal(m);
      var key = t.dataset.bookItem, parts = key.split(':');
      if (parts[0] === 'match') {
        var match = MATCHES.filter(function (x) { return x.id === parts[1]; })[0], tier = TIERS.filter(function (x) { return x.id === (matchTier[match.id] || 'standard'); })[0];
        return openBooking({ title: match.title + ' (' + tier.label + ' package)', price: Math.round(match.price * tier.f), unit: 'person', instalments: true });
      }
      return openBooking({ key: key });
    }
    if ((t = e.target.closest('[data-detail]')) && !e.target.closest('.card__fav')) { e.preventDefault(); return openDetail(t.dataset.detail); }
    if ((t = e.target.closest('[data-invest]'))) {
      var inv = INVESTMENTS.filter(function (x) { return x.id === t.dataset.invest; })[0];
      var dm = $('#detail-modal'); if (dm.classList.contains('is-open')) closeModal(dm);
      return openForm('investor', { project: inv && inv.name });
    }
    if ((t = e.target.closest('[data-open-modal]'))) { return openForm(t.dataset.openModal === 'investor-modal' ? 'investor' : 'proposal'); }
    if ((t = e.target.closest('[data-register]'))) { return openForm('register', ACTIVITIES.filter(function (a) { return a.id === t.dataset.register; })[0]); }
    if ((t = e.target.closest('[data-download]'))) { return downloadSheet(t.dataset.download); }
    if ((t = e.target.closest('[data-topic]'))) { var sel = $('#c-topic'); sel.value = t.dataset.topic; }
  });
  document.addEventListener('keydown', function (e) {
    var t = e.target.closest && e.target.closest('.dest[data-detail]');
    if (t && (e.key === 'Enter' || e.key === ' ') && e.target === t) { e.preventDefault(); openDetail(t.dataset.detail); }
  });

  /* ============================================================ CONTACT / NEWS */
  $('#contact-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = this, ok = true;
    ok = setError($('#c-name'), $('#c-name').value.trim() ? '' : 'Please enter your name') && ok;
    ok = setError($('#c-email'), EMAIL_RE.test($('#c-email').value) ? '' : 'Enter a valid email address') && ok;
    var ph = $('#c-phone').value; ok = setError($('#c-phone'), ph && !/^\+?[\d\s()-]{7,}$/.test(ph) ? 'Enter a valid phone number' : '') && ok;
    ok = setError($('#c-subject'), $('#c-subject').value.trim() ? '' : 'Please add a subject') && ok;
    ok = setError($('#c-message'), $('#c-message').value.trim().length >= 10 ? '' : 'Please write at least 10 characters') && ok;
    if (!f.elements.consent.checked) { toast('Please agree to be contacted', 'error'); ok = false; }
    if (!ok) { var bad = $('.is-invalid', f); if (bad) bad.focus(); return; }
    var btn = $('button[type="submit"]', f); btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';
    setTimeout(function () { btn.disabled = false; btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send message'; f.reset(); toast('Message received (' + ref('ENQ') + '). We reply within one business day.'); }, 900);
  });
  $$('#contact-form .input').forEach(function (i) { i.addEventListener('input', function () { if (i.classList.contains('is-invalid')) setError(i, ''); }); });

  $('#topics').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) b.classList.toggle('is-active'); });
  $('#newsletter-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var email = $('#newsletter-email').value, topics = $$('#topics .is-active').map(function (b) { return b.textContent; });
    if (!EMAIL_RE.test(email)) return toast('Enter a valid email address', 'error');
    if (!topics.length) return toast('Choose at least one topic', 'error');
    this.innerHTML = '<div style="display:flex;gap:12px;align-items:center"><i class="fas fa-circle-check" style="font-size:26px;color:var(--brand-200)"></i><p style="color:#fff;margin:0">You’re subscribed to <b>' + esc(topics.join(', ').toLowerCase()) + '</b>. Karibu!</p></div>';
    toast('Subscribed. Karibu to the Prestiva community!');
  });

  /* ===================================================================== REVEAL */
  function observeReveal() {
    var els = $$('.reveal:not(.is-in), [data-count], .goal span, .bar');
    if (!('IntersectionObserver' in window) || reduceMotion) {
      els.forEach(function (el) { el.classList.add('is-in'); if (el.dataset.count) countUp(el); if (el.dataset.width) el.style.width = el.dataset.width + '%'; if (el.dataset.height) el.style.height = el.dataset.height + '%'; });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        el.classList.add('is-in');
        if (el.dataset.count && !el.dataset.done) { el.dataset.done = '1'; countUp(el); }
        if (el.dataset.width) el.style.width = el.dataset.width + '%';
        if (el.dataset.height) el.style.height = el.dataset.height + '%';
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ======================================================================= INIT */
  state.favorites = store('prv-favorites') || [];
  var savedCur = store('prv-currency'), savedLang = store('prv-lang');
  renderFavs();
  if (savedCur && RATES[savedCur]) setCurrency(savedCur); else updatePrefsLabel();
  if (savedLang && I18N[savedLang] && savedLang !== 'en') setLang(savedLang);
  $('#year').textContent = new Date().getFullYear();
  observeReveal();
})();
