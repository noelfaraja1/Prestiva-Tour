/**
 * Company, investment, sponsorship and partnership content.
 * Investment projects are ILLUSTRATIVE concepts unless `status` is 'Verified'. None are verified yet.
 * Partner entries are categories Prestiva intends to work with, not named partnerships.
 */
const img = (name) => `/images/${name}.jpg`;

export const company = {
  name: 'Prestiva Limited',
  brand: 'Destination Tanzania',
  email: 'hello@prestiva.co.tz',
  partnersEmail: 'partners@prestiva.co.tz',
  investEmail: 'invest@prestiva.co.tz',
  phone: '+255 000 000 000',
  whatsapp: '+255 000 000 000',
  address: 'Dar es Salaam, Tanzania (office address to be confirmed)',
  hours: 'Mon – Sat, 08:00 – 20:00 EAT',
};

export const services = [
  { key: 'tourism', title: 'Tourism & Experiences', icon: 'Compass', image: img('hero-safari'), to: '/experiences', text: 'Safaris, cultural journeys, mountain climbs and island escapes, curated and quality-checked.' },
  { key: 'events', title: 'Events & Ticketing', icon: 'Ticket', image: img('hero-stadium'), to: '/events', text: 'An events marketplace for sport, pageants, conferences and festivals, with travel built around them.' },
  { key: 'stays', title: 'Accommodation & Hospitality', icon: 'BedDouble', image: img('resort-deck'), to: '/accommodation', text: 'Hotels, resorts, lodges, apartments and guest houses for every budget and group size.' },
  { key: 'mobility', title: 'Transportation & Mobility', icon: 'Car', image: img('safari-road'), to: '/transport', text: 'Airport transfers, chauffeurs, safari vehicles, rail and marine travel in one place.' },
  { key: 'invest', title: 'Investment & Partnerships', icon: 'TrendingUp', image: img('dar-aerial'), to: '/investment', text: 'Curated opportunities across tourism, hospitality, real estate and infrastructure.' },
  { key: 'tech', title: 'Technology & Digital Solutions', icon: 'Cpu', image: img('keynote'), to: '/business', text: 'Booking engines, payments and digital marketing tools for tourism businesses.' },
];

export const stats = [
  { value: 5895, suffix: ' m', label: 'Kilimanjaro, Africa’s highest peak' },
  { value: 14750, suffix: ' km²', label: 'Serengeti National Park' },
  { value: 22, suffix: '', label: 'National parks to explore' },
  { value: 7, suffix: '', label: 'UNESCO World Heritage Sites' },
];

export const whyPrestiva = [
  { icon: 'Layers', title: 'Integrated digital ecosystem', text: 'Stays, transport, events and tours in one account and one itinerary.' },
  { icon: 'Handshake', title: 'Trusted business partnerships', text: 'Every partner is onboarded and reviewed before listing.' },
  { icon: 'MousePointerClick', title: 'Simplified booking', text: 'Clear prices, instant requests and real-time status updates.' },
  { icon: 'Wallet', title: 'Flexible payment arrangements', text: 'Deposits and instalment plans on eligible packages.' },
  { icon: 'MapPin', title: 'Local expertise', text: 'A Tanzanian team that knows every park, island and city.' },
  { icon: 'Headset', title: 'International customer support', text: 'Multilingual support across time zones, before and during travel.' },
  { icon: 'Cpu', title: 'Technology-driven services', text: 'Modern booking, payments and analytics for travellers and partners.' },
];

export const partnerCategories = [
  { icon: 'Hotel', name: 'Hotels & resorts' },
  { icon: 'Compass', name: 'Tour operators' },
  { icon: 'Bus', name: 'Transport companies' },
  { icon: 'Plane', name: 'Airlines' },
  { icon: 'Landmark', name: 'Financial institutions' },
  { icon: 'Ticket', name: 'Event organisers' },
  { icon: 'ShieldCheck', name: 'Insurance providers' },
  { icon: 'Building2', name: 'Government & tourism institutions' },
];

export const investmentCategories = ['Tourism', 'Hospitality', 'Real estate', 'Infrastructure', 'Partnerships'];

export const investments = [
  { id: 'inv-01', title: 'Eco-Lodge Development, Tarangire Corridor', category: 'Hospitality', location: 'Manyara Region', image: img('baobab'), ticket: '$2.5M – $4M', horizon: '5 – 7 years', stage: 'Concept', status: 'Illustrative',
    summary: '24-tent eco-lodge with solar power and community conservancy revenue-sharing.', highlights: ['Growing northern-circuit demand', 'Low-impact design', 'Community partnership model'] },
  { id: 'inv-02', title: 'Zanzibar Boutique Beach Resort', category: 'Hospitality', location: 'East coast, Zanzibar', image: img('resort-pool'), ticket: '$6M – $9M', horizon: '6 – 8 years', stage: 'Site identification', status: 'Illustrative',
    summary: '40-key boutique resort targeting the premium European and Gulf markets.', highlights: ['Year-round demand', 'Branded management option', 'Water-sports concession'] },
  { id: 'inv-03', title: 'Dar es Salaam Serviced Apartments', category: 'Real estate', location: 'Msasani, Dar es Salaam', image: img('dar-city'), ticket: '$3M – $5M', horizon: '4 – 6 years', stage: 'Feasibility', status: 'Illustrative',
    summary: 'Mid-rise serviced apartments for corporate long-stay and diaspora visitors.', highlights: ['Corporate demand', 'Recurring rental income', 'Prime peninsula location'] },
  { id: 'inv-04', title: 'Safari Fleet Electrification Programme', category: 'Infrastructure', location: 'Northern Circuit', image: img('safari-road'), ticket: '$1M – $2M', horizon: '3 – 5 years', stage: 'Pilot design', status: 'Illustrative',
    summary: 'Electric safari vehicle conversions and solar charging hubs for partner lodges.', highlights: ['Fuel cost savings', 'Sustainability positioning', 'Carbon-credit potential'] },
  { id: 'inv-05', title: 'Event & Conference Venue, Arusha', category: 'Infrastructure', location: 'Arusha', image: img('conference'), ticket: '$8M – $12M', horizon: '7 – 10 years', stage: 'Concept', status: 'Illustrative',
    summary: '1,500-seat flexible venue serving conferences, expos and entertainment.', highlights: ['MICE tourism growth', 'Regional hub location', 'Multi-use revenue'] },
  { id: 'inv-06', title: 'Destination Tanzania Platform Partnership', category: 'Partnerships', location: 'Tanzania & East Africa', image: img('keynote'), ticket: 'Strategic', horizon: 'Long-term', stage: 'Open to partners', status: 'Illustrative',
    summary: 'Strategic and technology partnerships to scale the Prestiva booking and payments ecosystem.', highlights: ['Platform equity or JV', 'Payments & fintech', 'Regional expansion'] },
  { id: 'inv-07', title: 'Kilimanjaro Gateway Tourism Hub', category: 'Tourism', location: 'Moshi', image: img('hero-kilimanjaro'), ticket: '$1.5M – $3M', horizon: '4 – 6 years', stage: 'Concept', status: 'Illustrative',
    summary: 'Climber services centre with gear rental, training, accommodation and a visitor café.', highlights: ['High climber volumes', 'Service bundling', 'Local employment'] },
];

export const sponsorshipTiers = [
  { name: 'Bronze', price: 2500, color: 'from-amber-700 to-amber-500', perks: ['Logo on partner page', 'Listing in 2 newsletters', 'Social media mention'] },
  { name: 'Silver', price: 7500, color: 'from-slate-400 to-slate-200', perks: ['Everything in Bronze', 'Sponsored listing (3 months)', 'Event page logo placement', 'Quarterly performance report'] },
  { name: 'Gold', price: 18000, color: 'from-gold to-gold-200', featured: true, perks: ['Everything in Silver', 'Homepage feature (1 month)', 'Event activation space', 'Co-branded campaign', 'Dedicated account manager'] },
  { name: 'Platinum', price: 45000, color: 'from-navy to-royal-500', perks: ['Everything in Gold', 'Title sponsorship of a Prestiva event', 'Year-round homepage presence', 'Custom content series', 'VIP hospitality package'] },
];

export const advertisingProducts = [
  { icon: 'Megaphone', title: 'Sponsored listings', text: 'Top placement in search and category pages for hotels, tours and transport.' },
  { icon: 'Ticket', title: 'Event advertising', text: 'Promote your event to travellers already planning trips around it.' },
  { icon: 'Presentation', title: 'Corporate campaigns', text: 'Multi-channel campaigns across web, newsletter and social.' },
  { icon: 'Target', title: 'Audience targeting', text: 'Reach visitors by market, interest and travel dates.' },
];

export const partnerBenefits = [
  { icon: 'Globe', title: 'International reach', text: 'Visitors from Europe, the Gulf, North America and across Africa.' },
  { icon: 'LayoutDashboard', title: 'Partner dashboard', text: 'Manage listings, requests, availability and revenue in one place.' },
  { icon: 'Wallet', title: 'Reliable payouts', text: 'Transparent commission and scheduled settlement.' },
  { icon: 'ChartLine', title: 'Performance insights', text: 'Views, conversion and revenue analytics for every listing.' },
  { icon: 'Megaphone', title: 'Marketing support', text: 'Feature in campaigns, newsletters and event promotions.' },
  { icon: 'Headset', title: 'Dedicated support', text: 'Onboarding help and a partner success team.' },
];

export const values = [
  { title: 'Integrity', text: 'Honest pricing, honest status and partners we can vouch for.' },
  { title: 'Excellence', text: 'International service standards in every interaction.' },
  { title: 'Innovation', text: 'Technology that makes complex travel simple.' },
  { title: 'Partnership', text: 'Growth shared with local businesses and communities.' },
  { title: 'Sustainability', text: 'Tourism that protects wildlife, culture and landscapes.' },
  { title: 'Pride in Africa', text: 'Showcasing Tanzania and East Africa to the world.' },
];

export const leadership = [
  { role: 'Chief Executive Officer', focus: 'Strategy, partnerships and growth' },
  { role: 'Chief Operations Officer', focus: 'Travel operations and partner quality' },
  { role: 'Chief Technology Officer', focus: 'Platform, payments and data' },
  { role: 'Head of Investment & Partnerships', focus: 'Investor relations and sponsorship' },
];

export const accountTypes = [
  { id: 'customer', label: 'Individual traveller', icon: 'UserRound', text: 'Book trips, events and packages.' },
  { id: 'business', label: 'Business owner', icon: 'Briefcase', text: 'Promote your business to travellers.' },
  { id: 'investor', label: 'Investor', icon: 'TrendingUp', text: 'Access investment opportunities.' },
  { id: 'organizer', label: 'Event organiser', icon: 'Ticket', text: 'List and promote your events.' },
  { id: 'accommodation', label: 'Accommodation provider', icon: 'Hotel', text: 'List hotels, lodges and rentals.' },
  { id: 'transport', label: 'Transport provider', icon: 'Bus', text: 'Offer transfers, rentals and tours.' },
];
