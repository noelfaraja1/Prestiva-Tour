/**
 * DEMONSTRATION CATALOGUE
 * Every record here is sample content for the front-end prototype. Property names, operators,
 * prices and ratings are illustrative. Events marked `illustrative` are not affiliated with,
 * endorsed by or authorised by their organisers. Replace with the Laravel API via services/.
 */
const img = (name) => `/images/${name}.jpg`;

export const destinations = [
  { slug: 'serengeti', name: 'Serengeti National Park', region: 'Mara & Simiyu', category: 'Wildlife', image: img('hero-safari'), gallery: [img('hero-safari'), img('elephant'), img('savanna')], coords: [34.83, -2.33],
    summary: 'Endless plains, the Great Migration and some of the finest predator viewing on Earth.', bestTime: 'Jun – Oct (migration crossings Jul – Sep)', highlights: ['Great Migration', 'Big Five', 'Hot-air balloon safaris', 'Seronera Valley'], fromPrice: 320 },
  { slug: 'ngorongoro', name: 'Ngorongoro Conservation Area', region: 'Arusha', category: 'Wildlife', image: img('giraffe'), gallery: [img('giraffe'), img('savanna'), img('tarangire-elephants')], coords: [35.59, -3.24],
    summary: 'A collapsed volcanic caldera sheltering one of Africa’s densest concentrations of wildlife.', bestTime: 'Year-round (Jun – Oct driest)', highlights: ['Crater floor game drive', 'Black rhino', 'Maasai culture', 'Olduvai Gorge'], fromPrice: 290 },
  { slug: 'kilimanjaro', name: 'Mount Kilimanjaro', region: 'Kilimanjaro', category: 'Mountains', image: img('hero-kilimanjaro'), gallery: [img('hero-kilimanjaro'), img('trek'), img('baobab')], coords: [37.36, -3.07],
    summary: 'Africa’s highest peak at 5,895 m. A non-technical climb through five climate zones to Uhuru Peak.', bestTime: 'Jan – Mar, Jun – Oct', highlights: ['Machame & Lemosho routes', 'Uhuru Peak', 'Coffee farm tours', 'Moshi town'], fromPrice: 210 },
  { slug: 'zanzibar', name: 'Zanzibar', region: 'Zanzibar Archipelago', category: 'Beaches', image: img('hero-zanzibar'), gallery: [img('hero-zanzibar'), img('palm-beach'), img('stonetown')], coords: [39.2, -6.16],
    summary: 'White-sand beaches, turquoise lagoons, spice farms and the UNESCO-listed lanes of Stone Town.', bestTime: 'Jun – Oct, Dec – Feb', highlights: ['Stone Town', 'Nungwi & Kendwa beaches', 'Spice tours', 'Dhow sunset cruises'], fromPrice: 180 },
  { slug: 'dar-es-salaam', name: 'Dar es Salaam', region: 'Dar es Salaam', category: 'Cities', image: img('dar-aerial'), gallery: [img('dar-aerial'), img('dar-city'), img('shore')], coords: [39.27, -6.79],
    summary: 'Tanzania’s commercial capital: harbour city, business hub and gateway to the Swahili coast.', bestTime: 'Jun – Oct', highlights: ['Kariakoo Market', 'National Museum', 'Coco Beach', 'Bongoyo Island'], fromPrice: 95 },
  { slug: 'arusha', name: 'Arusha', region: 'Arusha', category: 'Cities', image: img('safari-road'), gallery: [img('safari-road'), img('baobab'), img('trek')], coords: [36.68, -3.37],
    summary: 'Safari capital of the north, at the foot of Mount Meru: the launch point for the Northern Circuit.', bestTime: 'Jun – Mar', highlights: ['Mount Meru', 'Arusha National Park', 'Cultural heritage centre', 'Coffee estates'], fromPrice: 110 },
  { slug: 'tarangire', name: 'Tarangire National Park', region: 'Manyara', category: 'Wildlife', image: img('tarangire-elephants'), gallery: [img('tarangire-elephants'), img('tarangire-buffalo'), img('baobab')], coords: [36.0, -4.0],
    summary: 'Ancient baobabs and some of the largest elephant herds in northern Tanzania.', bestTime: 'Jun – Oct', highlights: ['Elephant herds', 'Baobab landscapes', 'Tarangire River', 'Night game drives'], fromPrice: 240 },
  { slug: 'lake-manyara', name: 'Lake Manyara National Park', region: 'Manyara', category: 'Wildlife', image: img('manyara'), gallery: [img('manyara'), img('tarangire-buffalo'), img('giraffe')], coords: [35.83, -3.48],
    summary: 'Groundwater forest, Rift Valley escarpment and a soda lake known for birdlife.', bestTime: 'Jun – Oct, Dec – Feb (birding)', highlights: ['Rift Valley views', 'Birdlife', 'Treetop walkway', 'Canoeing (seasonal)'], fromPrice: 200 },
];

export const eventCategories = ['Sports', 'Football', 'Fashion', 'Beauty pageants', 'Conferences', 'Exhibitions', 'Marathons', 'Entertainment'];

export const events = [
  { slug: 'afcon-2027-fan-travel', name: 'AFCON 2027 Fan Travel Experience', category: 'Football', date: '2027-06-01', dateLabel: 'June – July 2027 (TBC)', venue: 'Host-city stadiums', city: 'Dar es Salaam · Arusha', image: img('hero-stadium'), featured: true, illustrative: true,
    summary: 'Travel, accommodation and match-day transport planning around the 2027 Africa Cup of Nations co-hosted by Kenya, Uganda and Tanzania.', ticketInfo: 'Prestiva does not sell AFCON tickets. Tickets are only available from CAF-authorised channels.', fromPrice: 1850 },
  { slug: 'miss-world-2027-visitor', name: 'Miss World 2027 Visitor Experience', category: 'Beauty pageants', date: '2027-09-01', dateLabel: '2027 (dates TBC)', venue: 'To be announced', city: 'Tanzania (TBC)', image: img('resort-deck'), featured: true, illustrative: true,
    summary: 'Illustrative visitor package concept: stays, transfers and cultural tours for guests travelling for the pageant season.', ticketInfo: 'Not affiliated with the Miss World Organization. Event details are subject to official announcement.', fromPrice: 1450 },
  { slug: 'kilimanjaro-marathon', name: 'Kilimanjaro Marathon Weekend', category: 'Marathons', date: '2027-02-28', dateLabel: 'Late Feb / early Mar (annual)', venue: 'Moshi', city: 'Moshi, Kilimanjaro', image: img('trek'), illustrative: true,
    summary: 'Full, half and fun-run distances at the foot of Kilimanjaro, combined with recovery safaris.', ticketInfo: 'Race registration is through the official organiser. We arrange travel and stays.', fromPrice: 890 },
  { slug: 'east-africa-tourism-summit', name: 'East Africa Tourism & Investment Summit', category: 'Conferences', date: '2027-05-12', dateLabel: '12 – 14 May 2027 (proposed)', venue: 'Conference centre (TBC)', city: 'Arusha', image: img('conference'), illustrative: true,
    summary: 'A proposed Prestiva-hosted forum for operators, investors and policymakers on the future of regional tourism.', ticketInfo: 'Delegate registration opens when the programme is confirmed.', fromPrice: 450 },
  { slug: 'swahili-fashion-showcase', name: 'Swahili Coast Fashion Showcase', category: 'Fashion', date: '2026-12-05', dateLabel: 'December (annual season)', venue: 'Dar es Salaam', city: 'Dar es Salaam', image: img('keynote'), illustrative: true,
    summary: 'Runways, designer markets and creative-industry networking celebrating East African design.', ticketInfo: 'Ticketing via the official organiser where applicable.', fromPrice: 120 },
  { slug: 'tourism-expo-arusha', name: 'Northern Circuit Tourism Expo', category: 'Exhibitions', date: '2027-06-04', dateLabel: 'June (annual season)', venue: 'Expo grounds', city: 'Arusha', image: img('safari-road'), illustrative: true,
    summary: 'Trade exhibition connecting tour operators, lodges and international buyers.', ticketInfo: 'Exhibitor and trade-visitor registration through the organiser.', fromPrice: 300 },
  { slug: 'zanzibar-music-season', name: 'Zanzibar Music & Culture Season', category: 'Entertainment', date: '2027-02-12', dateLabel: 'February (annual season)', venue: 'Stone Town', city: 'Zanzibar', image: img('market'), illustrative: true,
    summary: 'Live music, Swahili culture and night markets in historic Stone Town, paired with beach stays.', ticketInfo: 'Festival passes via official organisers. We handle travel and stays.', fromPrice: 640 },
  { slug: 'serengeti-cycle-challenge', name: 'Serengeti Charity Cycle Challenge', category: 'Sports', date: '2027-09-18', dateLabel: 'September 2027 (proposed)', venue: 'Karatu – Serengeti', city: 'Northern Circuit', image: img('savanna'), illustrative: true,
    summary: 'A proposed multi-day supported ride raising funds for conservation education.', ticketInfo: 'Registration opens once the route and permits are confirmed.', fromPrice: 1200 },
];

export const propertyTypes = ['Luxury hotels', 'Resorts', 'Apartments', 'Lodges', 'Guest houses'];

const rooms = (base) => [
  { id: 'std', name: 'Deluxe Room', guests: 2, price: base, perks: ['Breakfast included', 'Free Wi-Fi'] },
  { id: 'sup', name: 'Superior Suite', guests: 3, price: Math.round(base * 1.55), perks: ['Breakfast & dinner', 'Lounge access'] },
  { id: 'fam', name: 'Family Villa', guests: 5, price: Math.round(base * 2.3), perks: ['All meals', 'Private terrace'] },
];

export const properties = [
  { slug: 'coral-bay-resort', name: 'Coral Bay Beach Resort', type: 'Resorts', location: 'Nungwi, Zanzibar', destination: 'zanzibar', image: img('resort-deck'), gallery: [img('resort-deck'), img('palm-beach'), img('hotel-room')], price: 240, rating: 4.9, reviews: 312, amenities: ['Beachfront', 'Infinity pool', 'Spa', 'Water sports'], rooms: rooms(240) },
  { slug: 'harbour-view-hotel', name: 'Harbour View City Hotel', type: 'Luxury hotels', location: 'City Centre, Dar es Salaam', destination: 'dar-es-salaam', image: img('dar-aerial'), gallery: [img('dar-aerial'), img('hotel-room'), img('conference')], price: 165, rating: 4.7, reviews: 528, amenities: ['Business centre', 'Rooftop bar', 'Gym', 'Airport shuttle'], rooms: rooms(165) },
  { slug: 'crater-rim-lodge', name: 'Crater Rim Safari Lodge', type: 'Lodges', location: 'Ngorongoro Highlands', destination: 'ngorongoro', image: img('giraffe'), gallery: [img('giraffe'), img('hotel-room'), img('savanna')], price: 420, rating: 4.9, reviews: 204, amenities: ['Crater views', 'Fireplace suites', 'Guided walks', 'Full board'], rooms: rooms(420) },
  { slug: 'baobab-tented-camp', name: 'Baobab Tented Camp', type: 'Lodges', location: 'Tarangire', destination: 'tarangire', image: img('baobab'), gallery: [img('baobab'), img('tarangire-elephants'), img('hotel-room')], price: 310, rating: 4.8, reviews: 176, amenities: ['Luxury tents', 'Sundowners', 'Game drives', 'Eco-certified'], rooms: rooms(310) },
  { slug: 'msasani-residences', name: 'Msasani Serviced Residences', type: 'Apartments', location: 'Msasani Peninsula, Dar es Salaam', destination: 'dar-es-salaam', image: img('dar-city'), gallery: [img('dar-city'), img('hotel-room'), img('shore')], price: 110, rating: 4.6, reviews: 141, amenities: ['Kitchen', 'Weekly cleaning', 'Pool', 'Long stays'], rooms: rooms(110) },
  { slug: 'spice-lane-house', name: 'Spice Lane Guest House', type: 'Guest houses', location: 'Stone Town, Zanzibar', destination: 'zanzibar', image: img('alley'), gallery: [img('alley'), img('market'), img('hotel-room')], price: 62, rating: 4.7, reviews: 389, amenities: ['Rooftop terrace', 'Heritage building', 'Breakfast', 'Walking tours'], rooms: rooms(62) },
  { slug: 'kibo-view-lodge', name: 'Kibo View Mountain Lodge', type: 'Lodges', location: 'Moshi, Kilimanjaro', destination: 'kilimanjaro', image: img('hero-kilimanjaro'), gallery: [img('hero-kilimanjaro'), img('trek'), img('hotel-room')], price: 140, rating: 4.8, reviews: 233, amenities: ['Mountain views', 'Climb briefings', 'Garden pool', 'Gear storage'], rooms: rooms(140) },
  { slug: 'lagoon-palms-resort', name: 'Lagoon Palms Resort & Spa', type: 'Resorts', location: 'Paje, Zanzibar', destination: 'zanzibar', image: img('resort-pool'), gallery: [img('resort-pool'), img('palm-beach'), img('hotel-room')], price: 285, rating: 4.8, reviews: 267, amenities: ['Kite-surf school', 'Spa', 'Pool', 'Beach dining'], rooms: rooms(285) },
  { slug: 'meru-business-hotel', name: 'Meru Gateway Business Hotel', type: 'Luxury hotels', location: 'Arusha', destination: 'arusha', image: img('hotel-room'), gallery: [img('hotel-room'), img('conference'), img('safari-road')], price: 150, rating: 4.6, reviews: 198, amenities: ['Conference rooms', 'Safari desk', 'Restaurant', 'Shuttle'], rooms: rooms(150) },
];

export const transportServices = [
  { slug: 'airport-transfers', name: 'Airport transfers', icon: 'PlaneLanding', image: img('plane-wing'), summary: 'Meet-and-greet transfers from DAR, JRO, ZNZ and ARK airports with flight tracking.', from: 30 },
  { slug: 'car-rental', name: 'Car rentals', icon: 'Car', image: img('dar-city'), summary: 'Self-drive saloons, SUVs and 4x4s with insurance and 24/7 roadside support.', from: 55 },
  { slug: 'private-drivers', name: 'Private drivers', icon: 'UserRound', image: img('dar-aerial'), summary: 'Professional chauffeurs by the hour or day for business, events and city touring.', from: 80 },
  { slug: 'safari-vehicles', name: 'Safari vehicles', icon: 'Binoculars', image: img('safari-road'), summary: 'Pop-roof Land Cruisers with certified driver-guides across the Northern Circuit.', from: 220 },
  { slug: 'group-transport', name: 'Group transportation', icon: 'Bus', image: img('conference'), summary: 'Coaches and minibuses for delegations, fan groups and conferences.', from: 180 },
  { slug: 'rail-marine', name: 'Railway & marine travel', icon: 'TrainFront', image: img('shore'), summary: 'Standard-gauge rail bookings and ferries, private boats and dhow cruises to the islands.', from: 35 },
];

export const transportProviders = [
  { id: 'tp1', name: 'Coastline Executive Transfers', base: 'Dar es Salaam', fleet: 24, rating: 4.8, services: ['airport-transfers', 'private-drivers', 'group-transport'], vehicles: ['Toyota Alphard (6)', 'Mercedes V-Class (7)', 'Coaster bus (29)'] },
  { id: 'tp2', name: 'Northern Circuit Safari Fleet', base: 'Arusha', fleet: 38, rating: 4.9, services: ['safari-vehicles', 'airport-transfers'], vehicles: ['Land Cruiser pop-roof (7)', 'Land Cruiser open-side (9)'] },
  { id: 'tp3', name: 'Island Hop Marine', base: 'Zanzibar', fleet: 11, rating: 4.7, services: ['rail-marine', 'airport-transfers'], vehicles: ['Speedboat (12)', 'Traditional dhow (20)', 'Minivan (8)'] },
  { id: 'tp4', name: 'Kilimanjaro Self-Drive', base: 'Moshi', fleet: 19, rating: 4.6, services: ['car-rental'], vehicles: ['RAV4 (5)', 'Prado (7)', 'Hilux double cab (5)'] },
];

export const airports = [
  { code: 'DAR', name: 'Julius Nyerere Intl. (DAR)', base: 35 },
  { code: 'JRO', name: 'Kilimanjaro Intl. (JRO)', base: 50 },
  { code: 'ZNZ', name: 'Abeid Amani Karume Intl. (ZNZ)', base: 30 },
  { code: 'ARK', name: 'Arusha Airport (ARK)', base: 25 },
];

export const vehicleClasses = [
  { id: 'saloon', name: 'Saloon', seats: 3, factor: 1 },
  { id: 'suv', name: 'SUV', seats: 5, factor: 1.5 },
  { id: 'van', name: 'Executive van', seats: 8, factor: 2.2 },
  { id: 'coach', name: 'Coach', seats: 29, factor: 4.5 },
];

export const experienceCategories = ['Safari', 'Cultural', 'Adventure', 'Beach', 'City tours', 'Excursions'];

export const experiences = [
  { slug: 'migration-safari', name: 'Great Migration Fly-in Safari', category: 'Safari', duration: 4, image: img('hero-safari'), price: 2100, rating: 4.9, location: 'Serengeti', includes: ['Fly-in & out', 'Luxury camp', 'Game drives', 'Park fees'] },
  { slug: 'crater-day', name: 'Ngorongoro Crater Day Trip', category: 'Safari', duration: 1, image: img('giraffe'), price: 380, rating: 4.8, location: 'Ngorongoro', includes: ['4x4 & guide', 'Picnic lunch', 'Crater fees'] },
  { slug: 'maasai-village', name: 'Maasai Cultural Village Visit', category: 'Cultural', duration: 1, image: img('savanna'), price: 95, rating: 4.7, location: 'Arusha region', includes: ['Community guide', 'Traditional dance', 'Craft market'] },
  { slug: 'stone-town-walk', name: 'Stone Town Heritage Walk', category: 'City tours', duration: 0.5, image: img('alley'), price: 45, rating: 4.8, location: 'Zanzibar', includes: ['Local historian', 'Old Fort', 'House of Wonders exterior', 'Spice market'] },
  { slug: 'kili-lemosho', name: 'Kilimanjaro Lemosho Route', category: 'Adventure', duration: 8, image: img('trek'), price: 2650, rating: 4.9, location: 'Kilimanjaro', includes: ['Mountain crew', 'Camping & meals', 'Park fees', 'Summit certificate'] },
  { slug: 'mnemba-snorkel', name: 'Mnemba Atoll Snorkel & Dolphins', category: 'Beach', duration: 1, image: img('shore'), price: 85, rating: 4.6, location: 'Zanzibar', includes: ['Boat & gear', 'Guide', 'Seafood lunch'] },
  { slug: 'spice-farm', name: 'Zanzibar Spice Farm Tour', category: 'Excursions', duration: 0.5, image: img('market'), price: 35, rating: 4.7, location: 'Zanzibar', includes: ['Transfers', 'Tasting', 'Guide'] },
  { slug: 'dar-city-tour', name: 'Dar es Salaam City & Markets', category: 'City tours', duration: 0.5, image: img('dar-city'), price: 55, rating: 4.5, location: 'Dar es Salaam', includes: ['Kariakoo Market', 'National Museum', 'Fish market'] },
  { slug: 'tarangire-sunset', name: 'Tarangire Elephants & Sunset Drive', category: 'Safari', duration: 1, image: img('tarangire-buffalo'), price: 340, rating: 4.8, location: 'Tarangire', includes: ['4x4 & guide', 'Sundowner', 'Park fees'] },
];

export const packages = [
  { slug: 'tanzania-safari-experience', name: 'Tanzania Safari Experience', duration: 7, image: img('hero-safari'), price: 2890, badge: 'Bestseller', instalments: true,
    includes: ['6 nights lodges & camps', 'Private 4x4 & guide', 'Serengeti, Ngorongoro & Tarangire fees', 'Airport transfers'], itinerary: ['Arrive Arusha', 'Tarangire', 'Serengeti (2 days)', 'Ngorongoro Crater', 'Lake Manyara', 'Depart'] },
  { slug: 'zanzibar-luxury-escape', name: 'Zanzibar Luxury Escape', duration: 6, image: img('resort-deck'), price: 1980, badge: 'Luxury', instalments: true,
    includes: ['5 nights beach resort', 'Stone Town heritage walk', 'Sunset dhow cruise', 'Return transfers'], itinerary: ['Arrive Zanzibar', 'Stone Town', 'Spice farm', 'Beach days', 'Mnemba snorkel', 'Depart'] },
  { slug: 'kilimanjaro-adventure', name: 'Kilimanjaro Adventure', duration: 9, image: img('trek'), price: 2750, badge: 'Adventure', instalments: true,
    includes: ['7-day Machame climb', '2 nights Moshi lodge', 'Guides, porters & meals', 'Park & rescue fees'], itinerary: ['Arrive Moshi', 'Climb days 1–7', 'Summit Uhuru Peak', 'Celebration dinner', 'Depart'] },
  { slug: 'football-tourism-experience', name: 'Football & Tourism Experience', duration: 8, image: img('hero-stadium'), price: 2150, badge: 'Event', instalments: true,
    includes: ['Hotel near host city', 'Match-day transport', 'Tickets where authorised', 'Safari or beach extension'], itinerary: ['Arrive Dar es Salaam', 'Fan-zone & city tour', 'Match days', 'Zanzibar or safari add-on', 'Depart'] },
  { slug: 'corporate-delegation', name: 'Corporate Delegation Package', duration: 4, image: img('conference'), price: 1350, badge: 'Per person · Groups', instalments: false,
    includes: ['Business hotel', 'Conference venue & AV', 'Executive transport', 'Networking dinner'], itinerary: ['Arrival & VIP transfer', 'Conference day', 'Site visits', 'Team safari / departure'] },
  { slug: 'east-africa-explorer', name: 'East Africa Explorer', duration: 14, image: img('tarangire-elephants'), price: 5400, badge: 'Multi-country', instalments: true,
    includes: ['Tanzania + Kenya + Zanzibar', 'Regional flights', 'Lodges & beach resort', 'Cross-border transfers'], itinerary: ['Nairobi', 'Maasai Mara', 'Serengeti', 'Ngorongoro', 'Zanzibar', 'Depart'] },
];

/** Building blocks for the "Customise package" builder (per person, USD). */
export const packageAddOns = {
  stay: [
    { id: 'standard', name: 'Comfort hotels & lodges', perNight: 120 },
    { id: 'premium', name: 'Premium lodges', perNight: 260 },
    { id: 'luxury', name: 'Luxury camps & resorts', perNight: 480 },
  ],
  transport: [
    { id: 'shared', name: 'Shared transfers', price: 90 },
    { id: 'private', name: 'Private vehicle & driver', price: 420 },
    { id: 'flights', name: 'Domestic fly-in', price: 780 },
  ],
  activities: [
    { id: 'safari', name: 'Game drives (per day)', price: 260, perDay: true },
    { id: 'balloon', name: 'Serengeti balloon safari', price: 599 },
    { id: 'culture', name: 'Maasai cultural visit', price: 95 },
    { id: 'dhow', name: 'Sunset dhow cruise', price: 70 },
    { id: 'snorkel', name: 'Mnemba snorkelling', price: 85 },
    { id: 'event', name: 'Event ticket (where authorised)', price: 150 },
  ],
  assistance: [
    { id: 'insurance', name: 'Travel insurance', price: 65 },
    { id: 'visa', name: 'e-Visa assistance', price: 25 },
    { id: 'concierge', name: '24/7 concierge', price: 120 },
  ],
};
