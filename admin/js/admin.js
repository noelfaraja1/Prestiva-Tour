/* Royal Tour East Africa - Admin Dashboard JavaScript */

const Admin = (() => {
    'use strict';

    const COLORS = {
        primary: '#00695C',
        secondary: '#FFB300',
        accent: '#0D47A1',
        success: '#10B981',
        warning: '#F59E0B',
        danger: '#EF4444',
        palette: ['#00695C', '#FFB300', '#0D47A1', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899', '#06B6D4']
    };

    let charts = {};
    let currentView = 'dashboard';
    let tableStates = {};

    const DATA = {
        stats: {
            tourism: [
                { label: 'Total Tour Packages', value: 48, icon: 'fa-suitcase-rolling', type: 'primary', trend: 12, highlight: '' },
                { label: 'Active Tours', value: 36, icon: 'fa-route', type: 'success', trend: 8 },
                { label: 'Total Tour Bookings', value: 1247, icon: 'fa-calendar-check', type: 'accent', trend: 23 },
                { label: 'Revenue from Tours', value: 2847500, icon: 'fa-dollar-sign', type: 'secondary', prefix: '$', trend: 18 },
                { label: 'Most Booked Destination', value: 0, icon: 'fa-map-pin', type: 'primary', text: 'Serengeti, Tanzania' }
            ],
            football: [
                { label: 'Total Match Packages', value: 24, icon: 'fa-futbol', type: 'accent', trend: 15 },
                { label: 'Tickets Sold', value: 8934, icon: 'fa-ticket-alt', type: 'secondary', trend: 31 },
                { label: 'Upcoming Matches', value: 8, icon: 'fa-calendar', type: 'primary', trend: 0 },
                { label: 'Revenue from Football', value: 1567800, icon: 'fa-dollar-sign', type: 'success', prefix: '$', trend: 27 },
                { label: 'Most Popular Match', value: 0, icon: 'fa-star', type: 'secondary', text: 'Simba SC vs Yanga SC' }
            ],
            investment: [
                { label: 'Total Investment Projects', value: 32, icon: 'fa-briefcase', type: 'accent', trend: 10 },
                { label: 'Active Investors', value: 156, icon: 'fa-user-tie', type: 'primary', trend: 14 },
                { label: 'Total Inquiries', value: 89, icon: 'fa-envelope', type: 'warning', trend: 22 },
                { label: 'Investment Value', value: 45000000, icon: 'fa-coins', type: 'success', prefix: '$', trend: 35 },
                { label: 'Top Investment Sector', value: 0, icon: 'fa-industry', type: 'accent', text: 'Tourism & Hospitality' }
            ],
            events: [
                { label: 'Upcoming Events', value: 18, icon: 'fa-calendar-alt', type: 'primary', trend: 5 },
                { label: 'Registered Participants', value: 4567, icon: 'fa-users', type: 'accent', trend: 42 },
                { label: 'Marathon Registrations', value: 2340, icon: 'fa-running', type: 'secondary', trend: 38 },
                { label: 'Event Revenue', value: 892400, icon: 'fa-dollar-sign', type: 'success', prefix: '$', trend: 19 },
                { label: 'Most Popular Event', value: 0, icon: 'fa-trophy', type: 'primary', text: 'Kilimanjaro Marathon 2026' }
            ],
            hotels: [
                { label: 'Total Hotels', value: 67, icon: 'fa-hotel', type: 'primary', trend: 6 },
                { label: 'Rooms Booked', value: 3421, icon: 'fa-bed', type: 'accent', trend: 16 },
                { label: 'Occupancy Rate', value: 78, icon: 'fa-percentage', type: 'secondary', suffix: '%', trend: 4 },
                { label: 'Hotel Revenue', value: 1234500, icon: 'fa-dollar-sign', type: 'success', prefix: '$', trend: 21 }
            ],
            transport: [
                { label: 'Total Vehicles', value: 124, icon: 'fa-car', type: 'primary', trend: 8 },
                { label: 'Airport Transfers', value: 876, icon: 'fa-plane-arrival', type: 'accent', trend: 12 },
                { label: 'Car Rentals', value: 543, icon: 'fa-car-side', type: 'secondary', trend: 9 },
                { label: 'Transport Revenue', value: 567800, icon: 'fa-dollar-sign', type: 'success', prefix: '$', trend: 15 }
            ],
            users: [
                { label: 'Total Users', value: 12456, icon: 'fa-users', type: 'primary', trend: 28 },
                { label: 'New Users Today', value: 47, icon: 'fa-user-plus', type: 'success', trend: 12 },
                { label: 'Active Users', value: 3892, icon: 'fa-user-check', type: 'accent', trend: 8 },
                { label: 'User Growth', value: 28, icon: 'fa-chart-line', type: 'secondary', suffix: '%', trend: 5 }
            ]
        },

        tours: [
            { id: 1, title: 'Serengeti Safari Adventure', destination: 'Tanzania - Serengeti', duration: 7, price: 3500, status: 'active', bookings: 234, image: 'https://images.unsplash.com/photo-1516426122078-c23e93a0a8d4?w=100&h=60&fit=crop' },
            { id: 2, title: 'Maasai Mara Wildlife Expedition', destination: 'Kenya - Maasai Mara', duration: 5, price: 2800, status: 'active', bookings: 189, image: 'https://images.unsplash.com/photo-1549366021-9f761d040a94?w=100&h=60&fit=crop' },
            { id: 3, title: 'Gorilla Trekking Experience', destination: 'Uganda - Bwindi', duration: 4, price: 4200, status: 'active', bookings: 156, image: 'https://images.unsplash.com/photo-1551632436-78abca692712?w=100&h=60&fit=crop' },
            { id: 4, title: 'Zanzibar Beach Paradise', destination: 'Zanzibar', duration: 6, price: 2200, status: 'active', bookings: 312, image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=100&h=60&fit=crop' },
            { id: 5, title: 'Rwanda Cultural Tour', destination: 'Rwanda - Kigali', duration: 5, price: 1900, status: 'pending', bookings: 45, image: 'https://images.unsplash.com/photo-1578895107880-a274a2bb0a0e?w=100&h=60&fit=crop' },
            { id: 6, title: 'Ngorongoro Crater Safari', destination: 'Tanzania - Ngorongoro', duration: 3, price: 1800, status: 'active', bookings: 167, image: 'https://images.unsplash.com/photo-1509316785289-025f5b846e35?w=100&h=60&fit=crop' },
            { id: 7, title: 'Amboseli Elephant Safari', destination: 'Kenya - Amboseli', duration: 4, price: 2400, status: 'active', bookings: 98, image: 'https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=100&h=60&fit=crop' },
            { id: 8, title: 'Lake Nakuru Bird Watching', destination: 'Kenya - Nakuru', duration: 2, price: 950, status: 'inactive', bookings: 34, image: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?w=100&h=60&fit=crop' }
        ],

        bookings: [
            { id: 'BK-2026-001', customer: 'Sarah Johnson', tour: 'Serengeti Safari Adventure', date: '2026-07-15', guests: 4, amount: 14000, status: 'pending' },
            { id: 'BK-2026-002', customer: 'Michael Chen', tour: 'Maasai Mara Wildlife Expedition', date: '2026-08-02', guests: 2, amount: 5600, status: 'approved' },
            { id: 'BK-2026-003', customer: 'Emma Williams', tour: 'Zanzibar Beach Paradise', date: '2026-06-28', guests: 6, amount: 13200, status: 'approved' },
            { id: 'BK-2026-004', customer: 'David Ochieng', tour: 'Gorilla Trekking Experience', date: '2026-09-10', guests: 3, amount: 12600, status: 'pending' },
            { id: 'BK-2026-005', customer: 'Lisa Anderson', tour: 'Ngorongoro Crater Safari', date: '2026-07-22', guests: 2, amount: 3600, status: 'rejected' },
            { id: 'BK-2026-006', customer: 'James Mbeki', tour: 'Amboseli Elephant Safari', date: '2026-08-15', guests: 5, amount: 12000, status: 'approved' }
        ],

        destinations: [
            { name: 'Serengeti National Park', country: 'Tanzania', tours: 12, image: 'https://images.unsplash.com/photo-1516426122078-c23e93a0a8d4?w=400&h=200&fit=crop' },
            { name: 'Maasai Mara', country: 'Kenya', tours: 9, image: 'https://images.unsplash.com/photo-1549366021-9f761d040a94?w=400&h=200&fit=crop' },
            { name: 'Bwindi Impenetrable Forest', country: 'Uganda', tours: 6, image: 'https://images.unsplash.com/photo-1551632436-78abca692712?w=400&h=200&fit=crop' },
            { name: 'Zanzibar Island', country: 'Tanzania', tours: 8, image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=200&fit=crop' }
        ],

        matches: [
            { id: 1, name: 'Simba SC vs Yanga SC', stadium: 'Benjamin Mkapa Stadium', date: '2026-07-12', available: 2500, sold: 7500, revenue: 375000 },
            { id: 2, name: 'Gor Mahia vs AFC Leopards', stadium: 'Nyayo National Stadium', date: '2026-07-19', available: 1800, sold: 5200, revenue: 260000 },
            { id: 3, name: 'KCCA FC vs Vipers SC', stadium: 'Mandela National Stadium', date: '2026-08-03', available: 3200, sold: 4100, revenue: 205000 },
            { id: 4, name: 'APR FC vs Rayon Sports', stadium: 'Amahoro Stadium', date: '2026-08-17', available: 4500, sold: 2800, revenue: 140000 },
            { id: 5, name: 'Young Africans vs Azam FC', stadium: 'Benjamin Mkapa Stadium', date: '2026-09-07', available: 6000, sold: 1200, revenue: 60000 }
        ],

        stadiums: [
            { name: 'Benjamin Mkapa Stadium', city: 'Dar es Salaam', country: 'Tanzania', capacity: 60000, matches: 4, status: 'active' },
            { name: 'Nyayo National Stadium', city: 'Nairobi', country: 'Kenya', capacity: 30000, matches: 3, status: 'active' },
            { name: 'Mandela National Stadium', city: 'Kampala', country: 'Uganda', capacity: 45000, matches: 2, status: 'active' },
            { name: 'Amahoro Stadium', city: 'Kigali', country: 'Rwanda', capacity: 30000, matches: 2, status: 'active' }
        ],

        tickets: [
            { match: 'Simba SC vs Yanga SC', category: 'VIP', price: 150, available: 200, sold: 800, status: 'active' },
            { match: 'Simba SC vs Yanga SC', category: 'Standard', price: 50, available: 1500, sold: 5500, status: 'active' },
            { match: 'Gor Mahia vs AFC Leopards', category: 'VIP', price: 120, available: 150, sold: 650, status: 'active' },
            { match: 'Gor Mahia vs AFC Leopards', category: 'Standard', price: 40, available: 1200, sold: 3800, status: 'active' }
        ],

        matchBookings: [
            { id: 'FB-001', customer: 'John Kamau', match: 'Simba SC vs Yanga SC', package: 'Premium VIP', tickets: 4, amount: 2400, status: 'confirmed' },
            { id: 'FB-002', customer: 'Peter Mushi', match: 'Gor Mahia vs AFC Leopards', package: 'Standard + Hotel', tickets: 2, amount: 890, status: 'pending' },
            { id: 'FB-003', customer: 'Grace Nakato', match: 'KCCA FC vs Vipers SC', package: 'Full Package', tickets: 6, amount: 3600, status: 'confirmed' }
        ],

        investments: [
            { id: 1, title: 'Luxury Safari Lodge - Serengeti', sector: 'Tourism & Hospitality', country: 'Tanzania', amount: 5000000, roi: '18%', status: 'approved', inquiries: 24 },
            { id: 2, title: 'Eco Resort - Zanzibar', sector: 'Tourism & Hospitality', country: 'Tanzania', amount: 3500000, roi: '22%', status: 'approved', inquiries: 18 },
            { id: 3, title: 'Agri-Tech Farm Expansion', sector: 'Agriculture', country: 'Kenya', amount: 2000000, roi: '15%', status: 'pending', inquiries: 12 },
            { id: 4, title: 'Renewable Energy Solar Farm', sector: 'Energy', country: 'Rwanda', amount: 8000000, roi: '12%', status: 'approved', inquiries: 31 },
            { id: 5, title: 'Boutique Hotel Chain', sector: 'Tourism & Hospitality', country: 'Uganda', amount: 4500000, roi: '20%', status: 'draft', inquiries: 5 },
            { id: 6, title: 'Coffee Export Processing', sector: 'Agriculture', country: 'Ethiopia', amount: 1500000, roi: '16%', status: 'approved', inquiries: 9 }
        ],

        investors: [
            { name: 'Robert Sterling', country: 'United Kingdom', sectors: 'Tourism, Energy', invested: 2500000, projects: 3, status: 'active' },
            { name: 'Yuki Tanaka', country: 'Japan', sectors: 'Hospitality', invested: 1800000, projects: 2, status: 'active' },
            { name: 'Ahmed Hassan', country: 'UAE', sectors: 'Agriculture, Tourism', invested: 4200000, projects: 4, status: 'active' },
            { name: 'Maria Santos', country: 'Brazil', sectors: 'Energy', invested: 950000, projects: 1, status: 'pending' }
        ],

        inquiries: [
            { id: 'INQ-001', investor: 'Robert Sterling', project: 'Luxury Safari Lodge', amount: 500000, date: '2026-06-10', status: 'pending' },
            { id: 'INQ-002', investor: 'Yuki Tanaka', project: 'Eco Resort - Zanzibar', amount: 350000, date: '2026-06-08', status: 'approved' },
            { id: 'INQ-003', investor: 'Ahmed Hassan', project: 'Renewable Energy Solar Farm', amount: 1000000, date: '2026-06-05', status: 'pending' },
            { id: 'INQ-004', investor: 'Maria Santos', project: 'Agri-Tech Farm Expansion', amount: 200000, date: '2026-06-12', status: 'rejected' }
        ],

        marathonCategories: [
            { name: '5 KM', count: 890, countries: 34 },
            { name: '10 KM', count: 654, countries: 28 },
            { name: 'Half Marathon', count: 432, countries: 22 },
            { name: 'Full Marathon', count: 364, countries: 18 }
        ],

        events: [
            { name: 'Kilimanjaro Marathon 2026', type: 'marathon', venue: 'Moshi, Tanzania', date: '2026-08-28', registrations: 2340, revenue: 468000, image: 'https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=400&h=200&fit=crop', status: 'active' },
            { name: 'Nairobi City Marathon', type: 'marathon', venue: 'Nairobi, Kenya', date: '2026-09-14', registrations: 1850, revenue: 370000, image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=400&h=200&fit=crop', status: 'active' },
            { name: 'Tour du Rwanda Cycling', type: 'cycling', venue: 'Kigali, Rwanda', date: '2026-07-20', registrations: 320, revenue: 96000, image: 'https://images.unsplash.com/photo-1541625602330-2277a4c46182?w=400&h=200&fit=crop', status: 'active' },
            { name: 'Sauti za Busara Festival', type: 'festival', venue: 'Zanzibar', date: '2026-02-14', registrations: 4500, revenue: 225000, image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=200&fit=crop', status: 'active' },
            { name: 'East Africa Tourism Summit', type: 'conference', venue: 'Kampala, Uganda', date: '2026-10-05', registrations: 680, revenue: 340000, image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=200&fit=crop', status: 'pending' },
            { name: 'Lake Victoria Cycling Challenge', type: 'cycling', venue: 'Mwanza, Tanzania', date: '2026-11-08', registrations: 245, revenue: 73500, image: 'https://images.unsplash.com/photo-1517649763962-0e62314e79ea?w=400&h=200&fit=crop', status: 'active' }
        ],

        eventRegistrations: [
            { participant: 'Alice Mwangi', event: 'Kilimanjaro Marathon 2026', category: 'Full Marathon', country: 'Kenya', date: '2026-05-20', status: 'approved' },
            { participant: 'Tom Becker', event: 'Kilimanjaro Marathon 2026', category: 'Half Marathon', country: 'Germany', date: '2026-05-22', status: 'approved' },
            { participant: 'Fatima Ali', event: 'Nairobi City Marathon', category: '10 KM', country: 'Tanzania', date: '2026-06-01', status: 'pending' },
            { participant: 'Chris Omondi', event: 'Tour du Rwanda Cycling', category: 'Pro', country: 'Kenya', date: '2026-06-03', status: 'approved' }
        ],

        hotels: [
            { name: 'Serengeti Serena Safari Lodge', location: 'Serengeti, Tanzania', available: 45, booked: 38, rating: 4.8, revenue: 285000 },
            { name: 'Four Seasons Safari Lodge', location: 'Serengeti, Tanzania', available: 30, booked: 28, rating: 4.9, revenue: 420000 },
            { name: 'Hemingways Nairobi', location: 'Nairobi, Kenya', available: 60, booked: 52, rating: 4.7, revenue: 195000 },
            { name: 'Zanzibar White Sand Luxury', location: 'Zanzibar, Tanzania', available: 80, booked: 71, rating: 4.6, revenue: 334500 }
        ],

        rooms: [
            { hotel: 'Serengeti Serena Safari Lodge', type: 'Deluxe Safari Tent', price: 450, available: 12, booked: 18, status: 'active' },
            { hotel: 'Four Seasons Safari Lodge', type: 'Presidential Suite', price: 1200, available: 2, booked: 8, status: 'active' },
            { hotel: 'Hemingways Nairobi', type: 'Executive Room', price: 280, available: 15, booked: 25, status: 'active' },
            { hotel: 'Zanzibar White Sand Luxury', type: 'Ocean View Villa', price: 650, available: 8, booked: 22, status: 'active' }
        ],

        reservations: [
            { id: 'HR-001', guest: 'Sarah Johnson', hotel: 'Serengeti Serena Safari Lodge', checkin: '2026-07-15', checkout: '2026-07-22', amount: 3150, status: 'confirmed' },
            { id: 'HR-002', guest: 'Michael Chen', hotel: 'Hemingways Nairobi', checkin: '2026-08-02', checkout: '2026-08-05', amount: 840, status: 'pending' },
            { id: 'HR-003', guest: 'Emma Williams', hotel: 'Zanzibar White Sand Luxury', checkin: '2026-06-28', checkout: '2026-07-04', amount: 3900, status: 'confirmed' }
        ],

        airportTransfers: [
            { id: 'AT-001', customer: 'John Kamau', route: 'JRO Airport → Moshi', date: '2026-06-18', vehicle: 'Toyota Land Cruiser', amount: 85, rating: 4.9, status: 'completed' },
            { id: 'AT-002', customer: 'Lisa Anderson', route: 'NBO Airport → Nairobi CBD', date: '2026-06-19', vehicle: 'Mercedes E-Class', amount: 45, rating: 4.7, status: 'scheduled' },
            { id: 'AT-003', customer: 'David Ochieng', route: 'ZNZ Airport → Stone Town', date: '2026-06-20', vehicle: 'Toyota Alphard', amount: 35, rating: 5.0, status: 'scheduled' }
        ],

        rentals: [
            { vehicle: 'Toyota RAV4', type: 'SUV', available: 8, bookings: 156, revenue: 46800, rating: 4.6, status: 'active' },
            { vehicle: 'Land Rover Defender', type: 'Safari 4x4', available: 4, bookings: 89, revenue: 62300, rating: 4.9, status: 'active' },
            { vehicle: 'Nissan X-Trail', type: 'SUV', available: 6, bookings: 112, revenue: 33600, rating: 4.5, status: 'active' }
        ],

        safariVehicles: [
            { vehicle: 'Toyota Land Cruiser V8', capacity: 7, location: 'Serengeti', bookings: 234, revenue: 117000, availability: '2 available', status: 'active' },
            { vehicle: 'Land Rover Defender 110', capacity: 6, location: 'Maasai Mara', bookings: 189, revenue: 94500, availability: '1 available', status: 'active' },
            { vehicle: 'Mercedes Sprinter', capacity: 12, location: 'Nairobi', bookings: 67, revenue: 20100, availability: '3 available', status: 'active' }
        ],

        users: [
            { id: 1, name: 'Sarah Johnson', role: 'Tourist', country: 'USA', email: 'sarah.j@email.com', date: '2025-11-15', status: 'active', avatar: 'Sarah+Johnson' },
            { id: 2, name: 'Michael Chen', role: 'Tourist', country: 'China', email: 'mchen@email.com', date: '2025-12-03', status: 'active', avatar: 'Michael+Chen' },
            { id: 3, name: 'Robert Sterling', role: 'Investor', country: 'UK', email: 'r.sterling@email.com', date: '2025-08-20', status: 'active', avatar: 'Robert+Sterling' },
            { id: 4, name: 'Grace Nakato', role: 'Event Participant', country: 'Uganda', email: 'grace.n@email.com', date: '2026-01-10', status: 'active', avatar: 'Grace+Nakato' },
            { id: 5, name: 'David Kimani', role: 'Tour Operator', country: 'Kenya', email: 'dkimani@safaris.co.ke', date: '2025-06-15', status: 'active', avatar: 'David+Kimani' },
            { id: 6, name: 'James Mwangi', role: 'Administrator', country: 'Kenya', email: 'admin@royaltoureastafrica.com', date: '2024-01-01', status: 'active', avatar: 'James+Mwangi' },
            { id: 7, name: 'Emma Williams', role: 'Tourist', country: 'Australia', email: 'emma.w@email.com', date: '2026-02-28', status: 'active', avatar: 'Emma+Williams' },
            { id: 8, name: 'Peter Ochieng', role: 'Tour Operator', country: 'Kenya', email: 'pochieng@tours.co.ke', date: '2025-09-12', status: 'suspended', avatar: 'Peter+Ochieng' },
            { id: 9, name: 'Yuki Tanaka', role: 'Investor', country: 'Japan', email: 'y.tanaka@email.com', date: '2025-10-05', status: 'active', avatar: 'Yuki+Tanaka' },
            { id: 10, name: 'Alice Mbeki', role: 'Event Organizer', country: 'Tanzania', email: 'alice@events.co.tz', date: '2025-07-22', status: 'active', avatar: 'Alice+Mbeki' }
        ],

        notifications: [
            { id: 1, type: 'booking', icon: 'fa-calendar-check', title: 'New Tour Booking', message: 'Sarah Johnson booked Serengeti Safari Adventure', time: '5 min ago', unread: true },
            { id: 2, type: 'investment', icon: 'fa-chart-line', title: 'New Investor Registration', message: 'Ahmed Hassan registered as a new investor', time: '15 min ago', unread: true },
            { id: 3, type: 'event', icon: 'fa-running', title: 'Marathon Registration', message: 'Alice Mwangi registered for Kilimanjaro Marathon', time: '32 min ago', unread: true },
            { id: 4, type: 'booking', icon: 'fa-ticket-alt', title: 'Match Ticket Purchase', message: 'John Kamau purchased 4 VIP tickets for Simba vs Yanga', time: '1 hour ago', unread: true },
            { id: 5, type: 'booking', icon: 'fa-hotel', title: 'Hotel Reservation', message: 'Emma Williams reserved Zanzibar White Sand Luxury', time: '2 hours ago', unread: true },
            { id: 6, type: 'payment', icon: 'fa-credit-card', title: 'Payment Confirmed', message: 'Payment of $14,000 received for BK-2026-001', time: '3 hours ago', unread: true },
            { id: 7, type: 'booking', icon: 'fa-bus', title: 'Airport Transfer Booked', message: 'Lisa Anderson booked NBO Airport transfer', time: '5 hours ago', unread: false },
            { id: 8, type: 'investment', icon: 'fa-envelope', title: 'Investment Inquiry', message: 'New inquiry for Luxury Safari Lodge project', time: '1 day ago', unread: false }
        ]
    };

    // Utility functions
    function formatCurrency(num) {
        if (num >= 1000000) return '$' + (num / 1000000).toFixed(1) + 'M';
        if (num >= 1000) return '$' + num.toLocaleString();
        return '$' + num;
    }

    function formatNumber(num) {
        return num.toLocaleString();
    }

    function getRoleClass(role) {
        const map = { 'Tourist': 'tourist', 'Investor': 'investor', 'Tour Operator': 'operator', 'Administrator': 'admin', 'Event Participant': 'participant', 'Event Organizer': 'operator' };
        return map[role] || 'tourist';
    }

    function statusBadge(status) {
        return `<span class="status-badge ${status}">${status.charAt(0).toUpperCase() + status.slice(1)}</span>`;
    }

    // Animated counter
    function animateCounter(el, target, prefix = '', suffix = '', duration = 1500) {
        if (el.dataset.text) {
            el.textContent = el.dataset.text;
            return;
        }
        const start = 0;
        const startTime = performance.now();
        function update(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(start + (target - start) * eased);
            el.textContent = prefix + (target >= 1000 ? formatNumber(current) : current) + suffix;
            if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
    }

    // Render stat cards
    function renderStats() {
        Object.entries(DATA.stats).forEach(([key, stats]) => {
            const container = document.getElementById(`stats-${key}`);
            if (!container) return;
            container.innerHTML = stats.map(s => `
                <div class="stat-card ${s.type}">
                    <div class="stat-card-header">
                        <div class="stat-card-icon"><i class="fas ${s.icon}"></i></div>
                        ${s.trend !== undefined && s.trend !== 0 ? `<span class="stat-trend ${s.trend > 0 ? 'up' : 'down'}"><i class="fas fa-arrow-${s.trend > 0 ? 'up' : 'down'}"></i> ${Math.abs(s.trend)}%</span>` : ''}
                    </div>
                    <div class="stat-value" data-target="${s.value}" data-prefix="${s.prefix || ''}" data-suffix="${s.suffix || ''}" ${s.text ? `data-text="${s.text}"` : ''}>0</div>
                    <div class="stat-label">${s.label}</div>
                    ${s.highlight ? `<div class="stat-highlight">${s.highlight}</div>` : ''}
                </div>
            `).join('');
            container.querySelectorAll('.stat-value').forEach(el => {
                animateCounter(el, parseInt(el.dataset.target), el.dataset.prefix, el.dataset.suffix);
            });
        });
    }

    // Table management
    function initTable(tableId, data, renderRow, pageSize = 5) {
        tableStates[tableId] = { data: [...data], filtered: [...data], sortKey: null, sortDir: 'asc', page: 1, pageSize, renderRow };
        renderTable(tableId);
        setupTableEvents(tableId);
    }

    function renderTable(tableId) {
        const state = tableStates[tableId];
        if (!state) return;
        const table = document.getElementById(tableId);
        if (!table) return;
        const tbody = table.querySelector('tbody');
        const start = (state.page - 1) * state.pageSize;
        const pageData = state.filtered.slice(start, start + state.pageSize);
        tbody.innerHTML = pageData.length ? pageData.map(state.renderRow).join('') : '<tr><td colspan="20" class="empty-state"><i class="fas fa-inbox"></i><p>No data found</p></td></tr>';
        renderPagination(tableId);
    }

    function renderPagination(tableId) {
        const state = tableStates[tableId];
        const container = document.getElementById(`${tableId}-pagination`);
        if (!container || !state) return;
        const totalPages = Math.ceil(state.filtered.length / state.pageSize);
        const start = (state.page - 1) * state.pageSize + 1;
        const end = Math.min(state.page * state.pageSize, state.filtered.length);
        let btns = '';
        for (let i = 1; i <= totalPages; i++) {
            btns += `<button class="page-btn ${i === state.page ? 'active' : ''}" data-page="${i}">${i}</button>`;
        }
        container.innerHTML = `
            <div class="pagination-info">Showing ${state.filtered.length ? start : 0}-${end} of ${state.filtered.length}</div>
            <div class="pagination-controls">
                <button class="page-btn" data-page="prev" ${state.page === 1 ? 'disabled' : ''}><i class="fas fa-chevron-left"></i></button>
                ${btns}
                <button class="page-btn" data-page="next" ${state.page === totalPages ? 'disabled' : ''}><i class="fas fa-chevron-right"></i></button>
            </div>`;
        container.querySelectorAll('.page-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const p = btn.dataset.page;
                if (p === 'prev') state.page = Math.max(1, state.page - 1);
                else if (p === 'next') state.page = Math.min(totalPages, state.page + 1);
                else state.page = parseInt(p);
                renderTable(tableId);
            });
        });
    }

    function setupTableEvents(tableId) {
        const table = document.getElementById(tableId);
        if (!table) return;
        table.querySelectorAll('th[data-sort]').forEach(th => {
            th.addEventListener('click', () => {
                const state = tableStates[tableId];
                const key = th.dataset.sort;
                if (state.sortKey === key) state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
                else { state.sortKey = key; state.sortDir = 'asc'; }
                state.filtered.sort((a, b) => {
                    let va = a[key], vb = b[key];
                    if (typeof va === 'string') { va = va.toLowerCase(); vb = vb.toLowerCase(); }
                    if (va < vb) return state.sortDir === 'asc' ? -1 : 1;
                    if (va > vb) return state.sortDir === 'asc' ? 1 : -1;
                    return 0;
                });
                table.querySelectorAll('th').forEach(h => h.classList.remove('sorted'));
                th.classList.add('sorted');
                renderTable(tableId);
            });
        });

        const filterInput = document.querySelector(`[data-table-filter="${tableId}"]`);
        if (filterInput) {
            filterInput.addEventListener('input', () => {
                const q = filterInput.value.toLowerCase();
                const state = tableStates[tableId];
                state.filtered = state.data.filter(row => JSON.stringify(row).toLowerCase().includes(q));
                state.page = 1;
                renderTable(tableId);
            });
        }

        const statusFilter = document.querySelector(`[data-table-status="${tableId}"]`);
        if (statusFilter) {
            statusFilter.addEventListener('change', () => {
                const state = tableStates[tableId];
                const val = statusFilter.value;
                state.filtered = val ? state.data.filter(r => r.status === val) : [...state.data];
                state.page = 1;
                renderTable(tableId);
            });
        }
    }

    // Render all tables
    function renderAllTables() {
        initTable('toursTable', DATA.tours, t => `
            <tr>
                <td><div class="user-cell"><img src="${t.image}" class="table-img" alt="">${t.title}</div></td>
                <td>${t.destination}</td><td>${t.duration} days</td>
                <td>${formatCurrency(t.price)}</td><td>${statusBadge(t.status)}</td>
                <td>${t.bookings}</td>
                <td class="actions">
                    <button class="btn btn-icon btn-outline btn-sm" onclick="Admin.editItem('tour',${t.id})" title="Edit"><i class="fas fa-edit"></i></button>
                    <button class="btn btn-icon btn-outline btn-sm" onclick="Admin.deleteItem('tour',${t.id})" title="Delete"><i class="fas fa-trash"></i></button>
                </td>
            </tr>`);

        initTable('bookingsTable', DATA.bookings, b => `
            <tr>
                <td>${b.id}</td><td>${b.customer}</td><td>${b.tour}</td>
                <td>${b.date}</td><td>${b.guests}</td><td>${formatCurrency(b.amount)}</td>
                <td>${statusBadge(b.status)}</td>
                <td class="actions">
                    ${b.status === 'pending' ? `<button class="btn btn-sm btn-primary" onclick="Admin.approveBooking('${b.id}')"><i class="fas fa-check"></i></button>
                    <button class="btn btn-sm btn-danger" onclick="Admin.rejectBooking('${b.id}')"><i class="fas fa-times"></i></button>` : ''}
                </td>
            </tr>`);

        initTable('matchesTable', DATA.matches, m => `
            <tr>
                <td>${m.name}</td><td>${m.stadium}</td><td>${m.date}</td>
                <td>${formatNumber(m.available)}</td><td>${formatNumber(m.sold)}</td>
                <td>${formatCurrency(m.revenue)}</td>
                <td class="actions">
                    <button class="btn btn-icon btn-outline btn-sm" onclick="Admin.editItem('match',${m.id})"><i class="fas fa-edit"></i></button>
                </td>
            </tr>`);

        document.getElementById('stadiumsTable').querySelector('tbody').innerHTML = DATA.stadiums.map(s => `
            <tr><td>${s.name}</td><td>${s.city}</td><td>${s.country}</td><td>${formatNumber(s.capacity)}</td><td>${s.matches}</td><td>${statusBadge(s.status)}</td></tr>`).join('');

        document.getElementById('ticketsTable').querySelector('tbody').innerHTML = DATA.tickets.map(t => `
            <tr><td>${t.match}</td><td>${t.category}</td><td>${formatCurrency(t.price)}</td><td>${t.available}</td><td>${t.sold}</td><td>${statusBadge(t.status)}</td></tr>`).join('');

        document.getElementById('matchBookingsTable').querySelector('tbody').innerHTML = DATA.matchBookings.map(b => `
            <tr><td>${b.id}</td><td>${b.customer}</td><td>${b.match}</td><td>${b.package}</td><td>${b.tickets}</td><td>${formatCurrency(b.amount)}</td><td>${statusBadge(b.status)}</td>
            <td class="actions"><button class="btn btn-sm btn-primary" onclick="Admin.showToast('Booking confirmed','success')"><i class="fas fa-check"></i></button></td></tr>`).join('');

        initTable('investmentsTable', DATA.investments, inv => `
            <tr>
                <td>${inv.title}</td><td>${inv.sector}</td><td>${inv.country}</td>
                <td>${formatCurrency(inv.amount)}</td><td>${inv.roi}</td>
                <td>${statusBadge(inv.status)}</td><td>${inv.inquiries}</td>
                <td class="actions">
                    <button class="btn btn-icon btn-outline btn-sm" onclick="Admin.editItem('investment',${inv.id})"><i class="fas fa-edit"></i></button>
                    ${inv.status === 'pending' ? `<button class="btn btn-sm btn-primary" onclick="Admin.approveProject(${inv.id})"><i class="fas fa-check"></i></button>` : ''}
                </td>
            </tr>`);

        document.getElementById('investorsTable').querySelector('tbody').innerHTML = DATA.investors.map(i => `
            <tr><td><div class="user-cell"><img src="https://ui-avatars.com/api/?name=${encodeURIComponent(i.name)}&background=0D47A1&color=fff" alt=""><div class="user-info"><h4>${i.name}</h4></div></div></td>
            <td>${i.country}</td><td>${i.sectors}</td><td>${formatCurrency(i.invested)}</td><td>${i.projects}</td><td>${statusBadge(i.status)}</td>
            <td><button class="btn btn-sm btn-outline" onclick="Admin.showToast('Investor details opened','info')"><i class="fas fa-eye"></i></button></td></tr>`).join('');

        document.getElementById('inquiriesTable').querySelector('tbody').innerHTML = DATA.inquiries.map(q => `
            <tr><td>${q.id}</td><td>${q.investor}</td><td>${q.project}</td><td>${formatCurrency(q.amount)}</td><td>${q.date}</td><td>${statusBadge(q.status)}</td>
            <td class="actions">${q.status === 'pending' ? `<button class="btn btn-sm btn-primary" onclick="Admin.showToast('Inquiry approved','success')"><i class="fas fa-check"></i></button>` : ''}</td></tr>`).join('');

        document.getElementById('hotelsTable').querySelector('tbody').innerHTML = DATA.hotels.map(h => `
            <tr><td>${h.name}</td><td>${h.location}</td><td>${h.available}</td><td>${h.booked}</td>
            <td><i class="fas fa-star" style="color:var(--secondary)"></i> ${h.rating}</td><td>${formatCurrency(h.revenue)}</td>
            <td class="actions"><button class="btn btn-icon btn-outline btn-sm" onclick="Admin.editItem('hotel','${h.name}')"><i class="fas fa-edit"></i></button></td></tr>`).join('');

        document.getElementById('roomsTable').querySelector('tbody').innerHTML = DATA.rooms.map(r => `
            <tr><td>${r.hotel}</td><td>${r.type}</td><td>${formatCurrency(r.price)}</td><td>${r.available}</td><td>${r.booked}</td><td>${statusBadge(r.status)}</td></tr>`).join('');

        document.getElementById('reservationsTable').querySelector('tbody').innerHTML = DATA.reservations.map(r => `
            <tr><td>${r.id}</td><td>${r.guest}</td><td>${r.hotel}</td><td>${r.checkin}</td><td>${r.checkout}</td><td>${formatCurrency(r.amount)}</td><td>${statusBadge(r.status)}</td>
            <td class="actions">${r.status === 'pending' ? `<button class="btn btn-sm btn-primary" onclick="Admin.showToast('Reservation approved','success')"><i class="fas fa-check"></i></button>` : ''}</td></tr>`).join('');

        document.getElementById('airportTable').querySelector('tbody').innerHTML = DATA.airportTransfers.map(a => `
            <tr><td>${a.id}</td><td>${a.customer}</td><td>${a.route}</td><td>${a.date}</td><td>${a.vehicle}</td><td>${formatCurrency(a.amount)}</td>
            <td><i class="fas fa-star" style="color:var(--secondary)"></i> ${a.rating}</td><td>${statusBadge(a.status)}</td></tr>`).join('');

        document.getElementById('rentalsTable').querySelector('tbody').innerHTML = DATA.rentals.map(r => `
            <tr><td>${r.vehicle}</td><td>${r.type}</td><td>${r.available}</td><td>${r.bookings}</td><td>${formatCurrency(r.revenue)}</td>
            <td><i class="fas fa-star" style="color:var(--secondary)"></i> ${r.rating}</td><td>${statusBadge(r.status)}</td></tr>`).join('');

        document.getElementById('safariTable').querySelector('tbody').innerHTML = DATA.safariVehicles.map(s => `
            <tr><td>${s.vehicle}</td><td>${s.capacity} seats</td><td>${s.location}</td><td>${s.bookings}</td><td>${formatCurrency(s.revenue)}</td><td>${s.availability}</td><td>${statusBadge(s.status)}</td></tr>`).join('');

        document.getElementById('eventRegistrationsTable').querySelector('tbody').innerHTML = DATA.eventRegistrations.map(r => `
            <tr><td>${r.participant}</td><td>${r.event}</td><td>${r.category}</td><td>${r.country}</td><td>${r.date}</td><td>${statusBadge(r.status)}</td>
            <td class="actions">${r.status === 'pending' ? `<button class="btn btn-sm btn-primary" onclick="Admin.showToast('Participant approved','success')"><i class="fas fa-check"></i></button>` : ''}</td></tr>`).join('');
    }

    // Render destinations and events
    function renderDestinations() {
        document.getElementById('destinationsGrid').innerHTML = DATA.destinations.map(d => `
            <div class="event-card">
                <img src="${d.image}" alt="${d.name}" class="event-poster">
                <div class="event-card-body">
                    <h4>${d.name}</h4>
                    <div class="event-meta"><span><i class="fas fa-map-marker-alt"></i> ${d.country}</span><span><i class="fas fa-route"></i> ${d.tours} active tours</span></div>
                    <div class="event-card-footer"><button class="btn btn-sm btn-outline" onclick="Admin.showToast('Destination updated','success')"><i class="fas fa-edit"></i> Manage</button></div>
                </div>
            </div>`).join('');
    }

    function renderEvents() {
        const marathonEl = document.getElementById('marathonCategories');
        if (marathonEl) {
            marathonEl.innerHTML = DATA.marathonCategories.map(c => `
                <div class="category-card"><h4>${c.name}</h4><div class="count">${formatNumber(c.count)}</div><p>${c.countries} countries represented</p></div>`).join('');
        }
        const renderEventCards = (type, containerId) => {
            const el = document.getElementById(containerId);
            if (!el) return;
            const filtered = type === 'marathon' ? DATA.events.filter(e => e.type === 'marathon') : DATA.events.filter(e => e.type === type);
            el.innerHTML = filtered.map(e => `
                <div class="event-card">
                    <img src="${e.image}" alt="${e.name}" class="event-poster">
                    <div class="event-card-body">
                        <h4>${e.name}</h4>
                        <div class="event-meta">
                            <span><i class="fas fa-map-marker-alt"></i> ${e.venue}</span>
                            <span><i class="fas fa-calendar"></i> ${e.date}</span>
                            <span><i class="fas fa-users"></i> ${formatNumber(e.registrations)} registered</span>
                        </div>
                        <div class="event-card-footer">
                            <span style="font-weight:600;color:var(--primary)">${formatCurrency(e.revenue)}</span>
                            <div class="actions">
                                <button class="btn btn-sm btn-outline" onclick="Admin.editItem('event','${e.name}')"><i class="fas fa-edit"></i></button>
                                <button class="btn btn-sm btn-primary" onclick="Admin.showToast('Registrations exported','success')"><i class="fas fa-download"></i></button>
                            </div>
                        </div>
                    </div>
                </div>`).join('');
        };
        renderEventCards('marathon', 'marathonEvents');
        renderEventCards('cycling', 'cyclingEvents');
        renderEventCards('festival', 'festivalEvents');
        renderEventCards('conference', 'conferenceEvents');
    }

    function renderTransportStats() {
        const el = document.getElementById('transport-airport-stats');
        if (!el) return;
        const stats = [
            { label: 'Total Bookings', value: 876, icon: 'fa-plane-arrival', type: 'primary' },
            { label: 'Revenue', value: 87600, icon: 'fa-dollar-sign', type: 'success', prefix: '$' },
            { label: 'Avg Rating', value: 4.8, icon: 'fa-star', type: 'secondary', suffix: '' },
            { label: 'Vehicles Available', value: 18, icon: 'fa-car', type: 'accent' }
        ];
        el.innerHTML = stats.map(s => `
            <div class="stat-card ${s.type}">
                <div class="stat-card-header"><div class="stat-card-icon"><i class="fas ${s.icon}"></i></div></div>
                <div class="stat-value" data-target="${s.value}" data-prefix="${s.prefix || ''}">0</div>
                <div class="stat-label">${s.label}</div>
            </div>`).join('');
        el.querySelectorAll('.stat-value').forEach(counter => {
            animateCounter(counter, parseFloat(counter.dataset.target), counter.dataset.prefix);
        });
    }

    // User views
    function renderUserView(role) {
        const sections = document.querySelectorAll('[data-user-role]');
        sections.forEach(section => {
            if (section.dataset.userRole === role) {
                const filtered = DATA.users.filter(u => u.role === role);
                section.innerHTML = `
                    <div class="page-header">
                        <div><h1>${role}s</h1><p>Manage ${role.toLowerCase()} accounts on the platform</p></div>
                        <div class="page-actions">
                            <button class="btn btn-primary" onclick="Admin.openModal('user')"><i class="fas fa-user-plus"></i> Add User</button>
                        </div>
                    </div>
                    <div class="table-card">
                        <div class="table-card-header">
                            <h3>${role} Accounts (${filtered.length})</h3>
                            <div class="table-filters"><input type="text" placeholder="Search users..." id="userSearch-${role.replace(/\s/g,'')}"></div>
                        </div>
                        <div class="table-wrapper">
                            <table class="data-table">
                                <thead><tr><th>User</th><th>Role</th><th>Country</th><th>Email</th><th>Registered</th><th>Status</th><th>Actions</th></tr></thead>
                                <tbody>${filtered.map(u => `
                                    <tr>
                                        <td><div class="user-cell"><img src="https://ui-avatars.com/api/?name=${u.avatar}&background=00695C&color=fff" alt=""><div class="user-info"><h4>${u.name}</h4></div></div></td>
                                        <td><span class="role-badge ${getRoleClass(u.role)}">${u.role}</span></td>
                                        <td>${u.country}</td><td>${u.email}</td><td>${u.date}</td>
                                        <td>${statusBadge(u.status)}</td>
                                        <td class="actions">
                                            <button class="btn btn-icon btn-outline btn-sm" onclick="Admin.editItem('user',${u.id})" title="Edit"><i class="fas fa-edit"></i></button>
                                            <button class="btn btn-icon btn-outline btn-sm" onclick="Admin.suspendUser(${u.id})" title="Suspend"><i class="fas fa-ban"></i></button>
                                            <button class="btn btn-icon btn-outline btn-sm" onclick="Admin.deleteItem('user',${u.id})" title="Delete"><i class="fas fa-trash"></i></button>
                                        </td>
                                    </tr>`).join('')}</tbody>
                            </table>
                        </div>
                    </div>`;
            }
        });
    }

    function renderAllUserViews() {
        ['Tourist', 'Tour Operator', 'Investor', 'Event Organizer', 'Administrator'].forEach(renderUserView);
    }

    // Charts
    function getChartColors() {
        const isDark = document.documentElement.dataset.theme === 'dark';
        return { text: isDark ? '#9CA3AF' : '#6B7280', grid: isDark ? '#2D3748' : '#E5E7EB' };
    }

    function createChart(canvasId, config) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;
        if (charts[canvasId]) charts[canvasId].destroy();
        const colors = getChartColors();
        const defaults = {
            responsive: true, maintainAspectRatio: false,
            plugins: { legend: { labels: { color: colors.text, font: { family: 'Poppins' } } } },
            scales: config.type !== 'doughnut' && config.type !== 'pie' ? {
                x: { ticks: { color: colors.text }, grid: { color: colors.grid } },
                y: { ticks: { color: colors.text }, grid: { color: colors.grid } }
            } : {}
        };
        config.options = { ...defaults, ...config.options };
        charts[canvasId] = new Chart(canvas, config);
    }

    function initCharts() {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
        createChart('chartRevenue', {
            type: 'line',
            data: {
                labels: months,
                datasets: [{
                    label: 'Revenue ($)',
                    data: [320000, 410000, 380000, 520000, 480000, 610000],
                    borderColor: COLORS.primary, backgroundColor: 'rgba(0,105,92,0.1)',
                    fill: true, tension: 0.4, pointRadius: 4
                }]
            }
        });
        createChart('chartBookings', {
            type: 'bar',
            data: {
                labels: months,
                datasets: [{
                    label: 'Tour Bookings',
                    data: [145, 189, 167, 234, 198, 256],
                    backgroundColor: COLORS.secondary, borderRadius: 6
                }]
            }
        });
    }

    function initInvestmentCharts() {
        createChart('chartInvCountry', {
            type: 'doughnut',
            data: {
                labels: ['Tanzania', 'Kenya', 'Rwanda', 'Uganda', 'Ethiopia'],
                datasets: [{ data: [35, 25, 18, 14, 8], backgroundColor: COLORS.palette }]
            }
        });
        createChart('chartInvSector', {
            type: 'pie',
            data: {
                labels: ['Tourism & Hospitality', 'Agriculture', 'Energy', 'Technology', 'Real Estate'],
                datasets: [{ data: [40, 22, 18, 12, 8], backgroundColor: COLORS.palette }]
            }
        });
        createChart('chartInvInquiries', {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{ label: 'Inquiries', data: [8, 12, 15, 11, 18, 25], backgroundColor: COLORS.accent, borderRadius: 6 }]
            }
        });
        createChart('chartInvValue', {
            type: 'line',
            data: {
                labels: ['2023', '2024', '2025', '2026'],
                datasets: [{
                    label: 'Investment Value ($M)',
                    data: [12, 18, 32, 45],
                    borderColor: COLORS.success, backgroundColor: 'rgba(16,185,129,0.1)',
                    fill: true, tension: 0.4
                }]
            }
        });
    }

    function initReportCharts() {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
        createChart('chartReportRevenue', {
            type: 'line',
            data: {
                labels: months,
                datasets: [
                    { label: 'Tours', data: [180, 220, 195, 280, 250, 310], borderColor: COLORS.primary, tension: 0.4 },
                    { label: 'Football', data: [120, 150, 140, 190, 175, 210], borderColor: COLORS.accent, tension: 0.4 },
                    { label: 'Hotels', data: [90, 110, 105, 130, 120, 145], borderColor: COLORS.secondary, tension: 0.4 }
                ]
            }
        });
        createChart('chartReportFootball', {
            type: 'bar',
            data: {
                labels: months,
                datasets: [{ label: 'Tickets Sold', data: [890, 1120, 980, 1450, 1320, 1680], backgroundColor: COLORS.accent, borderRadius: 6 }]
            }
        });
        createChart('chartReportInvestment', {
            type: 'line',
            data: {
                labels: months,
                datasets: [{ label: 'New Investments ($K)', data: [450, 620, 580, 890, 750, 1100], borderColor: COLORS.success, fill: true, backgroundColor: 'rgba(16,185,129,0.1)', tension: 0.4 }]
            }
        });
        createChart('chartReportMarathon', {
            type: 'bar',
            data: {
                labels: ['5K', '10K', 'Half', 'Full'],
                datasets: [{ label: 'Registrations', data: [890, 654, 432, 364], backgroundColor: [COLORS.primary, COLORS.secondary, COLORS.accent, COLORS.success], borderRadius: 6 }]
            }
        });
        createChart('chartReportUsers', {
            type: 'line',
            data: {
                labels: months,
                datasets: [{ label: 'New Users', data: [320, 410, 380, 520, 480, 610], borderColor: COLORS.primary, backgroundColor: 'rgba(0,105,92,0.1)', fill: true, tension: 0.4 }]
            }
        });
        createChart('chartReportDestinations', {
            type: 'doughnut',
            data: {
                labels: ['Serengeti', 'Maasai Mara', 'Zanzibar', 'Bwindi', 'Others'],
                datasets: [{ data: [28, 22, 18, 12, 20], backgroundColor: COLORS.palette }]
            }
        });
    }

    // Notifications
    function renderNotifications() {
        const list = document.getElementById('notificationList');
        list.innerHTML = DATA.notifications.map(n => `
            <div class="notification-item ${n.unread ? 'unread' : ''}" data-id="${n.id}">
                <div class="notification-icon ${n.type}"><i class="fas ${n.icon}"></i></div>
                <div class="notification-content">
                    <h4>${n.title}</h4><p>${n.message}</p><div class="time">${n.time}</div>
                </div>
            </div>`).join('');
        const unread = DATA.notifications.filter(n => n.unread).length;
        document.getElementById('notificationBadge').textContent = unread;
        document.getElementById('notifCount').textContent = `(${unread} unread)`;
    }

    function simulateNotifications() {
        setInterval(() => {
            const types = [
                { type: 'booking', icon: 'fa-calendar-check', title: 'New Booking', messages: ['New tour booking received', 'Hotel reservation pending approval', 'Match ticket purchase'] },
                { type: 'payment', icon: 'fa-credit-card', title: 'Payment Received', messages: ['Payment confirmed', 'Refund processed'] },
                { type: 'event', icon: 'fa-running', title: 'Event Registration', messages: ['New marathon registration', 'Cycling event signup'] }
            ];
            const t = types[Math.floor(Math.random() * types.length)];
            const notif = {
                id: Date.now(), type: t.type, icon: t.icon, title: t.title,
                message: t.messages[Math.floor(Math.random() * t.messages.length)],
                time: 'Just now', unread: true
            };
            DATA.notifications.unshift(notif);
            if (DATA.notifications.length > 20) DATA.notifications.pop();
            renderNotifications();
            showToast(notif.title, 'info');
        }, 45000);
    }

    // Navigation
    function navigate(view) {
        currentView = view;
        document.querySelectorAll('.view-section').forEach(s => s.classList.remove('active'));
        const target = document.getElementById(`view-${view}`);
        if (target) target.classList.add('active');

        document.querySelectorAll('.nav-item[data-view]').forEach(item => {
            item.classList.toggle('active', item.dataset.view === view);
        });

        if (view === 'investment-reports') initInvestmentCharts();
        if (view === 'reports') initReportCharts();
        if (view.startsWith('users-')) {
            const roleMap = { 'users-customers': 'Tourist', 'users-operators': 'Tour Operator', 'users-investors': 'Investor', 'users-organizers': 'Event Organizer', 'users-admins': 'Administrator' };
            renderUserView(roleMap[view]);
        }

        if (window.innerWidth < 992) {
            document.getElementById('sidebar').classList.remove('mobile-open');
            document.getElementById('sidebarOverlay').classList.remove('active');
        }
    }

    // Search
    function initSearch() {
        const input = document.getElementById('globalSearch');
        const results = document.getElementById('searchResults');
        const searchData = [
            ...DATA.tours.map(t => ({ type: 'Tour', name: t.title, view: 'tours-all', icon: 'fa-map-marked-alt' })),
            ...DATA.users.map(u => ({ type: 'User', name: u.name, view: 'users-customers', icon: 'fa-user' })),
            ...DATA.matches.map(m => ({ type: 'Match', name: m.name, view: 'football-matches', icon: 'fa-futbol' })),
            ...DATA.investments.map(i => ({ type: 'Investment', name: i.title, view: 'investment-projects', icon: 'fa-chart-line' })),
            ...DATA.events.map(e => ({ type: 'Event', name: e.name, view: 'events-marathons', icon: 'fa-calendar' })),
            ...DATA.hotels.map(h => ({ type: 'Hotel', name: h.name, view: 'hotels-list', icon: 'fa-hotel' }))
        ];

        input.addEventListener('input', () => {
            const q = input.value.trim().toLowerCase();
            if (q.length < 2) { results.classList.remove('active'); return; }
            const matches = searchData.filter(s => s.name.toLowerCase().includes(q)).slice(0, 8);
            results.innerHTML = matches.length ? matches.map(m => `
                <div class="search-result-item" data-view="${m.view}">
                    <i class="fas ${m.icon}"></i>
                    <div><div>${m.name}</div><div class="result-type">${m.type}</div></div>
                </div>`).join('') : '<div class="search-result-item"><span>No results found</span></div>';
            results.classList.add('active');
            results.querySelectorAll('.search-result-item[data-view]').forEach(item => {
                item.addEventListener('click', () => { navigate(item.dataset.view); results.classList.remove('active'); input.value = ''; });
            });
        });

        document.addEventListener('click', e => {
            if (!e.target.closest('.search-box')) results.classList.remove('active');
        });
    }

    // Modals
    const modalForms = {
        tour: { title: 'Add Tour Package', fields: ['title', 'destination', 'duration', 'price'] },
        match: { title: 'Add Match Package', fields: ['name', 'stadium', 'date', 'tickets'] },
        investment: { title: 'Add Investment Project', fields: ['title', 'sector', 'country', 'amount'] },
        event: { title: 'Create Event', fields: ['name', 'venue', 'date', 'type'] },
        hotel: { title: 'Add Hotel', fields: ['name', 'location', 'rooms'] },
        user: { title: 'Add User', fields: ['name', 'email', 'role', 'country'] }
    };

    function openModal(type) {
        const form = modalForms[type];
        if (!form) return;
        document.getElementById('modalTitle').textContent = form.title;
        document.getElementById('modalBody').innerHTML = form.fields.map(f => `
            <div class="form-group">
                <label>${f.charAt(0).toUpperCase() + f.slice(1)} <span class="required">*</span></label>
                <input type="text" class="form-control" name="${f}" required>
            </div>`).join('');
        document.getElementById('modalOverlay').classList.add('active');
        document.getElementById('modalSave').onclick = () => {
            const inputs = document.querySelectorAll('#modalBody .form-control');
            let valid = true;
            inputs.forEach(inp => {
                inp.classList.toggle('error', !inp.value.trim());
                if (!inp.value.trim()) valid = false;
            });
            if (valid) { closeModal(); showToast(`${form.title} saved successfully`, 'success'); }
        };
    }

    function closeModal() {
        document.getElementById('modalOverlay').classList.remove('active');
    }

    function editItem(type, id) {
        openModal(type);
        document.getElementById('modalTitle').textContent = `Edit ${type.charAt(0).toUpperCase() + type.slice(1)}`;
        showToast(`Editing ${type} #${id}`, 'info');
    }

    function deleteItem(type, id) {
        if (confirm(`Are you sure you want to delete this ${type}?`)) {
            showToast(`${type.charAt(0).toUpperCase() + type.slice(1)} deleted successfully`, 'success');
        }
    }

    // Actions
    function approveBooking(id) {
        const booking = DATA.bookings.find(b => b.id === id);
        if (booking) { booking.status = 'approved'; renderTable('bookingsTable'); showToast(`Booking ${id} approved`, 'success'); }
    }

    function rejectBooking(id) {
        const booking = DATA.bookings.find(b => b.id === id);
        if (booking) { booking.status = 'rejected'; renderTable('bookingsTable'); showToast(`Booking ${id} rejected`, 'error'); }
    }

    function approveProject(id) {
        const project = DATA.investments.find(p => p.id === id);
        if (project) { project.status = 'approved'; renderTable('investmentsTable'); showToast('Project approved', 'success'); }
    }

    function suspendUser(id) {
        const user = DATA.users.find(u => u.id === id);
        if (user) { user.status = user.status === 'suspended' ? 'active' : 'suspended'; renderAllUserViews(); showToast(`User ${user.status === 'suspended' ? 'suspended' : 'reactivated'}`, user.status === 'suspended' ? 'error' : 'success'); }
    }

    function exportReport(format) {
        showToast(`Generating ${format.toUpperCase()} report...`, 'info');
        setTimeout(() => showToast(`Report exported as ${format.toUpperCase()} successfully`, 'success'), 1500);
    }

    function applyReportFilter() {
        showToast('Report filters applied', 'success');
        initReportCharts();
    }

    // Toast
    function showToast(message, type = 'info') {
        const container = document.getElementById('toastContainer');
        const icons = { success: 'fa-check-circle', error: 'fa-exclamation-circle', info: 'fa-info-circle' };
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `<i class="fas ${icons[type]}"></i><span>${message}</span>`;
        container.appendChild(toast);
        setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 300); }, 3500);
    }

    // Dark mode
    function toggleDarkMode() {
        const html = document.documentElement;
        const isDark = html.dataset.theme === 'dark';
        html.dataset.theme = isDark ? 'light' : 'dark';
        localStorage.setItem('admin-theme', html.dataset.theme);
        document.querySelector('#darkModeToggle i').className = isDark ? 'fas fa-moon' : 'fas fa-sun';
        Object.keys(charts).forEach(id => {
            if (charts[id]) { charts[id].destroy(); delete charts[id]; }
        });
        initCharts();
        if (currentView === 'investment-reports') initInvestmentCharts();
        if (currentView === 'reports') initReportCharts();
    }

    // Form validation
    function initForms() {
        const tourForm = document.getElementById('addTourForm');
        if (tourForm) {
            tourForm.addEventListener('submit', e => {
                e.preventDefault();
                let valid = true;
                tourForm.querySelectorAll('[required]').forEach(field => {
                    const error = field.parentElement.querySelector('.form-error');
                    const isValid = field.value.trim() !== '';
                    field.classList.toggle('error', !isValid);
                    if (error) error.classList.toggle('visible', !isValid);
                    if (!isValid) valid = false;
                });
                if (valid) { showToast('Tour package created successfully!', 'success'); tourForm.reset(); navigate('tours-all'); }
            });
        }

        const settingsForm = document.getElementById('settingsForm');
        if (settingsForm) {
            settingsForm.addEventListener('submit', e => { e.preventDefault(); showToast('Settings saved successfully', 'success'); });
        }
    }

    // Settings tabs
    function initSettings() {
        const settingsContent = {
            general: document.getElementById('settingsPanel').innerHTML,
            notifications: `<h3 style="margin-bottom:20px">Notification Preferences</h3>
                <div class="form-group"><label><input type="checkbox" checked> Email notifications for new bookings</label></div>
                <div class="form-group"><label><input type="checkbox" checked> Push notifications for payments</label></div>
                <div class="form-group"><label><input type="checkbox" checked> Alert for new investor registrations</label></div>
                <div class="form-group"><label><input type="checkbox"> Weekly summary reports</label></div>
                <button class="btn btn-primary" onclick="Admin.showToast('Notification settings saved','success')"><i class="fas fa-save"></i> Save</button>`,
            security: `<h3 style="margin-bottom:20px">Security Settings</h3>
                <div class="form-group"><label>Current Password</label><input type="password" class="form-control"></div>
                <div class="form-group"><label>New Password</label><input type="password" class="form-control"></div>
                <div class="form-group"><label><input type="checkbox" checked> Two-factor authentication</label></div>
                <button class="btn btn-primary" onclick="Admin.showToast('Security settings updated','success')"><i class="fas fa-save"></i> Update</button>`,
            appearance: `<h3 style="margin-bottom:20px">Appearance</h3>
                <div class="form-group"><label>Theme</label><select class="form-control" id="themeSelect"><option value="light">Light</option><option value="dark">Dark</option></select></div>
                <div class="form-group"><label>Sidebar</label><select class="form-control"><option>Expanded</option><option>Collapsed</option></select></div>
                <button class="btn btn-primary" onclick="Admin.showToast('Appearance saved','success')"><i class="fas fa-save"></i> Save</button>`
        };
        document.querySelectorAll('.settings-nav-item').forEach(item => {
            item.addEventListener('click', () => {
                document.querySelectorAll('.settings-nav-item').forEach(i => i.classList.remove('active'));
                item.classList.add('active');
                document.getElementById('settingsPanel').innerHTML = settingsContent[item.dataset.settings];
            });
        });
    }

    // Sidebar
    function initSidebar() {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('sidebarOverlay');

        const wrapper = document.querySelector('.admin-wrapper');
        document.getElementById('sidebarToggle').addEventListener('click', () => {
            if (window.innerWidth < 992) {
                sidebar.classList.toggle('mobile-open');
                overlay.classList.toggle('active');
            } else {
                sidebar.classList.toggle('collapsed');
                wrapper.classList.toggle('sidebar-collapsed');
            }
        });

        overlay.addEventListener('click', () => {
            sidebar.classList.remove('mobile-open');
            overlay.classList.remove('active');
        });

        document.querySelectorAll('.nav-item.has-submenu').forEach(item => {
            item.addEventListener('click', () => {
                item.classList.toggle('open');
                const submenu = document.getElementById(`submenu-${item.dataset.submenu}`);
                if (submenu) submenu.classList.toggle('open');
            });
        });

        document.querySelectorAll('.nav-item[data-view]').forEach(item => {
            item.addEventListener('click', () => navigate(item.dataset.view));
        });
    }

    // User dropdown & notifications panel
    function initTopbar() {
        const avatar = document.getElementById('userAvatar');
        const dropdown = document.getElementById('userDropdown');
        avatar.addEventListener('click', () => dropdown.classList.toggle('active'));
        document.addEventListener('click', e => {
            if (!e.target.closest('.user-menu')) dropdown.classList.remove('active');
        });
        dropdown.querySelectorAll('.user-dropdown-item[data-view]').forEach(item => {
            item.addEventListener('click', () => { navigate(item.dataset.view); dropdown.classList.remove('active'); });
        });

        document.getElementById('notificationBtn').addEventListener('click', () => {
            document.getElementById('notificationPanel').classList.add('active');
        });
        document.getElementById('closeNotifications').addEventListener('click', () => {
            document.getElementById('notificationPanel').classList.remove('active');
        });

        document.getElementById('darkModeToggle').addEventListener('click', toggleDarkMode);
        document.getElementById('modalClose').addEventListener('click', closeModal);
        document.getElementById('modalCancel').addEventListener('click', closeModal);
        document.getElementById('modalOverlay').addEventListener('click', e => { if (e.target === e.currentTarget) closeModal(); });

        const logout = () => { if (confirm('Are you sure you want to logout?')) { showToast('Logging out...', 'info'); setTimeout(() => window.location.href = '../index.html', 1000); } };
        document.getElementById('logoutBtn').addEventListener('click', logout);
        document.getElementById('dropdownLogout').addEventListener('click', logout);
    }

    // Init
    function init() {
        const savedTheme = localStorage.getItem('admin-theme');
        if (savedTheme) {
            document.documentElement.dataset.theme = savedTheme;
            if (savedTheme === 'dark') document.querySelector('#darkModeToggle i').className = 'fas fa-sun';
        }

        setTimeout(() => document.getElementById('loadingScreen').classList.add('hidden'), 1200);

        renderStats();
        renderAllTables();
        renderDestinations();
        renderEvents();
        renderTransportStats();
        renderAllUserViews();
        renderNotifications();
        initCharts();
        initSidebar();
        initTopbar();
        initSearch();
        initForms();
        initSettings();
        simulateNotifications();
    }

    document.addEventListener('DOMContentLoaded', init);

    return { navigate, openModal, closeModal, editItem, deleteItem, approveBooking, rejectBooking, approveProject, suspendUser, exportReport, applyReportFilter, showToast };
})();
