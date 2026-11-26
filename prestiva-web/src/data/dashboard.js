/**
 * DEMONSTRATION DASHBOARD DATA. No real customers, bookings or payments.
 * Shapes mirror the planned Laravel API resources (see services/).
 */
const img = (name) => `/images/${name}.jpg`;

export const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const customerBookings = [
  { ref: 'PRV-7Q2K9A', item: 'Tanzania Safari Experience', type: 'Package', image: img('hero-safari'), dates: '2027-07-12 → 2027-07-19', guests: 2, total: 5780, paid: 2312, status: 'Instalments' },
  { ref: 'PRV-3XN81B', item: 'Coral Bay Beach Resort', type: 'Stay', image: img('resort-deck'), dates: '2027-07-19 → 2027-07-23', guests: 2, total: 960, paid: 960, status: 'Confirmed' },
  { ref: 'PRV-91HD2C', item: 'Airport transfer: JRO → Arusha', type: 'Transport', image: img('safari-road'), dates: '2027-07-12', guests: 2, total: 75, paid: 0, status: 'Awaiting partner' },
  { ref: 'PRV-55TT0D', item: 'Stone Town Heritage Walk', type: 'Experience', image: img('alley'), dates: '2026-08-02', guests: 2, total: 90, paid: 90, status: 'Completed' },
];

export const instalmentPlans = [
  { ref: 'PRV-7Q2K9A', item: 'Tanzania Safari Experience', total: 5780, schedule: [
    { label: 'Deposit (25%)', due: '2026-10-12', amount: 1445, status: 'Paid' },
    { label: 'Instalment 1', due: '2026-11-12', amount: 867, status: 'Paid' },
    { label: 'Instalment 2', due: '2026-12-12', amount: 867, status: 'Due' },
    { label: 'Instalment 3', due: '2027-01-12', amount: 867, status: 'Upcoming' },
    { label: 'Instalment 4', due: '2027-02-12', amount: 867, status: 'Upcoming' },
    { label: 'Instalment 5', due: '2027-03-12', amount: 867, status: 'Upcoming' },
  ] },
];

export const payments = [
  { id: 'PAY-1029', date: '2026-11-12', ref: 'PRV-7Q2K9A', method: 'Visa •••• 4242', amount: 867, status: 'Succeeded' },
  { id: 'PAY-1011', date: '2026-10-20', ref: 'PRV-3XN81B', method: 'M-Pesa', amount: 960, status: 'Succeeded' },
  { id: 'PAY-0998', date: '2026-10-12', ref: 'PRV-7Q2K9A', method: 'Visa •••• 4242', amount: 1445, status: 'Succeeded' },
  { id: 'PAY-0954', date: '2026-07-28', ref: 'PRV-55TT0D', method: 'Mastercard •••• 8812', amount: 90, status: 'Succeeded' },
  { id: 'PAY-0950', date: '2026-07-27', ref: 'PRV-55TT0D', method: 'Mastercard •••• 8812', amount: 90, status: 'Refunded' },
];

export const notifications = [
  { id: 1, title: 'Instalment 2 due in 16 days', text: 'Tanzania Safari Experience: $867 due on 12 Dec 2026.', time: '2h ago', type: 'payment', unread: true },
  { id: 2, title: 'Transfer request received', text: 'Coastline Executive Transfers will confirm your JRO pickup within 24 hours.', time: 'Yesterday', type: 'booking', unread: true },
  { id: 3, title: 'New event near your saved destination', text: 'Zanzibar Music & Culture Season was added to the events marketplace.', time: '3 days ago', type: 'event', unread: false },
  { id: 4, title: 'Booking confirmed', text: 'Coral Bay Beach Resort confirmed your stay (PRV-3XN81B).', time: '1 week ago', type: 'booking', unread: false },
];

export const supportTickets = [
  { id: 'SUP-204', subject: 'Add a child to my safari booking', status: 'Open', updated: '2026-11-20' },
  { id: 'SUP-188', subject: 'Invoice for corporate reimbursement', status: 'Resolved', updated: '2026-10-29' },
];

export const businessListings = [
  { id: 'L-101', name: 'Coral Bay Beach Resort', type: 'Accommodation', status: 'Live', views: 18420, bookings: 142, revenue: 98400, image: img('resort-deck') },
  { id: 'L-102', name: 'Sunset Dhow Cruise', type: 'Tour', status: 'Live', views: 6210, bookings: 311, revenue: 21770, image: img('shore') },
  { id: 'L-103', name: 'Nungwi Airport Shuttle', type: 'Transport', status: 'Under review', views: 0, bookings: 0, revenue: 0, image: img('plane-wing') },
  { id: 'L-104', name: 'Beach Full-Moon Party', type: 'Event', status: 'Draft', views: 0, bookings: 0, revenue: 0, image: img('palm-beach') },
];

export const bookingRequests = [
  { id: 'REQ-5521', guest: 'A. Mwangi', item: 'Superior Suite × 4 nights', dates: '2027-01-04', value: 1488, status: 'Pending' },
  { id: 'REQ-5519', guest: 'L. Schneider', item: 'Family Villa × 6 nights', dates: '2026-12-22', value: 3312, status: 'Pending' },
  { id: 'REQ-5510', guest: 'J. Okafor', item: 'Deluxe Room × 3 nights', dates: '2026-12-10', value: 720, status: 'Accepted' },
  { id: 'REQ-5498', guest: 'M. Dubois', item: 'Sunset Dhow Cruise × 2', dates: '2026-12-03', value: 140, status: 'Declined' },
];

export const businessRevenue = [8200, 9100, 11800, 10400, 12900, 15600, 19800, 21400, 17200, 14900, 13600, 16800];
export const businessViews = [4200, 4800, 6100, 5600, 7000, 8400, 10900, 11800, 9500, 8100, 7600, 9200];

export const adminKpis = { customers: 12840, bookings: 3926, partners: 486, events: 64, revenue: 1284500, pending: 37 };
export const adminRevenue = [62, 71, 88, 79, 96, 118, 152, 164, 131, 112, 104, 126].map((k) => k * 1000);
export const adminBookingMix = [
  { label: 'Accommodation', value: 41, color: '#0A2342' },
  { label: 'Packages', value: 24, color: '#D4AF37' },
  { label: 'Transport', value: 18, color: '#237A57' },
  { label: 'Experiences', value: 12, color: '#1D5AA3' },
  { label: 'Events', value: 5, color: '#9AA5B8' },
];

export const adminCustomers = [
  { id: 'C-10293', name: 'Amina Hassan', email: 'amina.h@example.com', country: 'Tanzania', bookings: 6, spend: 7420, status: 'Active', joined: '2025-08-14' },
  { id: 'C-10288', name: 'Lukas Schneider', email: 'lukas.s@example.com', country: 'Germany', bookings: 2, spend: 6120, status: 'Active', joined: '2026-02-03' },
  { id: 'C-10271', name: 'Grace Okafor', email: 'grace.o@example.com', country: 'Nigeria', bookings: 3, spend: 3890, status: 'Active', joined: '2026-03-19' },
  { id: 'C-10255', name: 'Marie Dubois', email: 'marie.d@example.com', country: 'France', bookings: 1, spend: 1980, status: 'Pending verification', joined: '2026-06-01' },
  { id: 'C-10240', name: 'Daniel Kim', email: 'daniel.k@example.com', country: 'South Korea', bookings: 4, spend: 9250, status: 'Active', joined: '2025-11-22' },
  { id: 'C-10232', name: 'Fatma Said', email: 'fatma.s@example.com', country: 'Oman', bookings: 0, spend: 0, status: 'Suspended', joined: '2026-07-07' },
  { id: 'C-10219', name: 'James Carter', email: 'james.c@example.com', country: 'United Kingdom', bookings: 5, spend: 11040, status: 'Active', joined: '2025-05-30' },
];

export const adminBusinesses = [
  { id: 'B-501', name: 'Coastline Executive Transfers', category: 'Transport', city: 'Dar es Salaam', listings: 6, status: 'Verified', joined: '2025-09-10' },
  { id: 'B-498', name: 'Coral Bay Beach Resort', category: 'Accommodation', city: 'Zanzibar', listings: 4, status: 'Verified', joined: '2025-10-02' },
  { id: 'B-487', name: 'Northern Circuit Safari Fleet', category: 'Tour operator', city: 'Arusha', listings: 12, status: 'Verified', joined: '2025-11-18' },
  { id: 'B-472', name: 'Island Hop Marine', category: 'Transport', city: 'Zanzibar', listings: 3, status: 'Pending review', joined: '2026-10-28' },
  { id: 'B-466', name: 'Swahili Coast Events Co.', category: 'Event organiser', city: 'Dar es Salaam', listings: 2, status: 'Pending review', joined: '2026-11-04' },
  { id: 'B-451', name: 'Kibo View Mountain Lodge', category: 'Accommodation', city: 'Moshi', listings: 5, status: 'Documents required', joined: '2026-09-14' },
];

export const adminBookings = [
  { ref: 'PRV-7Q2K9A', customer: 'Amina Hassan', item: 'Tanzania Safari Experience', partner: 'Northern Circuit Safari Fleet', value: 5780, status: 'Instalments', date: '2026-10-12' },
  { ref: 'PRV-8LM2P0', customer: 'James Carter', item: 'Zanzibar Luxury Escape', partner: 'Coral Bay Beach Resort', value: 3960, status: 'Confirmed', date: '2026-11-18' },
  { ref: 'PRV-2HH7QK', customer: 'Daniel Kim', item: 'Kilimanjaro Adventure', partner: 'Kibo View Mountain Lodge', value: 5500, status: 'Awaiting partner', date: '2026-11-21' },
  { ref: 'PRV-6TY1WS', customer: 'Grace Okafor', item: 'Airport transfer (DAR)', partner: 'Coastline Executive Transfers', value: 52, status: 'Confirmed', date: '2026-11-22' },
  { ref: 'PRV-0ZX5RE', customer: 'Lukas Schneider', item: 'Corporate Delegation Package', partner: 'Meru Gateway Business Hotel', value: 13500, status: 'Quote sent', date: '2026-11-23' },
  { ref: 'PRV-4BV8NN', customer: 'Marie Dubois', item: 'Spice Lane Guest House', partner: 'Spice Lane Guest House', value: 248, status: 'Cancelled', date: '2026-11-24' },
];

export const adminPayments = [
  { id: 'PAY-1031', ref: 'PRV-8LM2P0', method: 'Card', amount: 3960, fee: 119, status: 'Succeeded', date: '2026-11-18' },
  { id: 'PAY-1030', ref: 'PRV-6TY1WS', method: 'M-Pesa', amount: 52, fee: 1, status: 'Succeeded', date: '2026-11-22' },
  { id: 'PAY-1029', ref: 'PRV-7Q2K9A', method: 'Card', amount: 867, fee: 26, status: 'Succeeded', date: '2026-11-12' },
  { id: 'PAY-1027', ref: 'PRV-4BV8NN', method: 'Airtel Money', amount: 248, fee: 5, status: 'Refunded', date: '2026-11-24' },
  { id: 'PAY-1025', ref: 'PRV-2HH7QK', method: 'Bank transfer', amount: 1375, fee: 0, status: 'Pending', date: '2026-11-21' },
];

export const adminAds = [
  { id: 'AD-31', advertiser: 'Coral Bay Beach Resort', placement: 'Homepage feature', tier: 'Gold', start: '2026-11-01', end: '2026-11-30', status: 'Running' },
  { id: 'AD-29', advertiser: 'Northern Circuit Safari Fleet', placement: 'Search top slot', tier: 'Silver', start: '2026-10-15', end: '2027-01-15', status: 'Running' },
  { id: 'AD-27', advertiser: 'Swahili Coast Events Co.', placement: 'Event page banner', tier: 'Bronze', start: '2026-12-01', end: '2026-12-20', status: 'Scheduled' },
];

export const adminContent = [
  { id: 'P-01', page: 'Homepage hero', updated: '2026-11-20', editor: 'Content team', status: 'Published' },
  { id: 'P-02', page: 'Investment overview', updated: '2026-11-12', editor: 'Investment team', status: 'Published' },
  { id: 'P-03', page: 'AFCON 2027 travel guide', updated: '2026-11-24', editor: 'Content team', status: 'Draft' },
  { id: 'P-04', page: 'Privacy policy', updated: '2026-09-01', editor: 'Legal', status: 'Published' },
];
