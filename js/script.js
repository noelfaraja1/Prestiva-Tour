/* ============================================
   ROYAL TOUR EAST AFRICA - COMPLETE JAVASCRIPT
   ============================================ */

// ============== INITIALIZATION ==============
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Remove loading screen
    setTimeout(() => {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) loadingScreen.style.display = 'none';
    }, 2000);

    // Initialize features
    setupNavigation();
    setupDarkMode();
    setupScrollEffects();
    setupAnimatedCounters();
    setupGalleryLightbox();
    setupTestimonialCarousel();
    setupFavorites();
    setupFormValidation();
    loadFavoritesFromStorage();
    initializeNewModules();
}

// ============== NAVIGATION & HAMBURGER MENU ==============
function setupNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    const navLink = document.querySelectorAll('.nav-link');

    // Hamburger menu toggle
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when clicking a link
    navLink.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Sticky navbar
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        const backToTopBtn = document.getElementById('back-to-top');

        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
            backToTopBtn.classList.add('show');
        } else {
            navbar.classList.remove('scrolled');
            backToTopBtn.classList.remove('show');
        }
    });
}

// ============== DARK MODE TOGGLE ==============
function setupDarkMode() {
    const darkModeBtn = document.getElementById('dark-mode-toggle');
    
    // Check saved preference
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        darkModeBtn.innerHTML = '<i class="fas fa-sun"></i>';
    }

    darkModeBtn.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        const isNowDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', isNowDark);
        
        // Update button icon
        if (isNowDark) {
            darkModeBtn.innerHTML = '<i class="fas fa-sun"></i>';
            showNotification('Dark mode enabled', 'success');
        } else {
            darkModeBtn.innerHTML = '<i class="fas fa-moon"></i>';
            showNotification('Light mode enabled', 'success');
        }
    });
}

// ============== SCROLL EFFECTS ==============
function setupScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideUp 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.package-card, .destination-card, .football-card, .hotel-card, .transport-card, .contact-info-card').forEach(el => {
        observer.observe(el);
    });
}

// ============== ANIMATED COUNTERS ==============
function setupAnimatedCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalValue = parseInt(target.getAttribute('data-target'));
                animateCounter(target, finalValue);
                observer.unobserve(target);
            }
        });
    }, observerOptions);

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 30);
}

// ============== GALLERY LIGHTBOX ==============
function setupGalleryLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    let currentImageIndex = 0;
    let allImages = [];

    // Collect all gallery images
    document.querySelectorAll('.gallery-item').forEach((item, index) => {
        const img = item.querySelector('img');
        allImages.push(img.src.replace('300&h=300', '800'));
    });

    window.openLightbox = function(src) {
        lightbox.classList.add('active');
        lightboxImage.src = src;
        
        // Find current image index
        currentImageIndex = allImages.findIndex(img => img.includes(src));
    };

    window.closeLightbox = function() {
        lightbox.classList.remove('active');
    };

    window.prevLightboxImage = function() {
        currentImageIndex = (currentImageIndex - 1 + allImages.length) % allImages.length;
        lightboxImage.src = allImages[currentImageIndex];
    };

    window.nextLightboxImage = function() {
        currentImageIndex = (currentImageIndex + 1) % allImages.length;
        lightboxImage.src = allImages[currentImageIndex];
    };

    // Close on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') prevLightboxImage();
        if (e.key === 'ArrowRight') nextLightboxImage();
    });

    // Close on background click
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) closeLightbox();
    });
}

// ============== TESTIMONIALS CAROUSEL ==============
function setupTestimonialCarousel() {
    const cards = document.querySelectorAll('.testimonial-card');
    let currentIndex = 0;

    // Auto-play carousel
    setInterval(() => {
        nextTestimonial();
    }, 5000);
}

window.prevTestimonial = function() {
    const cards = document.querySelectorAll('.testimonial-card');
    cards.forEach(card => card.classList.remove('active'));
    
    const currentIndex = Array.from(cards).findIndex(card => card.classList.contains('active'));
    const prevIndex = (currentIndex - 1 + cards.length) % cards.length;
    
    cards[prevIndex].classList.add('active');
};

window.nextTestimonial = function() {
    const cards = document.querySelectorAll('.testimonial-card');
    const currentIndex = Array.from(cards).findIndex(card => card.classList.contains('active'));
    const nextIndex = (currentIndex + 1) % cards.length;
    
    cards.forEach(card => card.classList.remove('active'));
    cards[nextIndex].classList.add('active');
};

// ============== FAVORITES SYSTEM ==============
function setupFavorites() {
    window.toggleFavorite = function(packageId) {
        const btn = document.querySelector(`[data-favorite="${packageId}"] .favorite-btn`);
        if (!btn) return;

        let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
        
        if (favorites.includes(packageId)) {
            favorites = favorites.filter(id => id !== packageId);
            btn.classList.remove('active');
            btn.innerHTML = '<i class="far fa-heart"></i>';
            showNotification('Removed from favorites', 'success');
        } else {
            favorites.push(packageId);
            btn.classList.add('active');
            btn.innerHTML = '<i class="fas fa-heart"></i>';
            showNotification('Added to favorites', 'success');
        }

        localStorage.setItem('favorites', JSON.stringify(favorites));
        updateFavoriteCount();
    };

    window.updateFavoriteCount = function() {
        const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
        const badge = document.getElementById('favorites-count');
        badge.textContent = favorites.length;
    };

    document.getElementById('favorites-btn').addEventListener('click', function() {
        const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
        if (favorites.length === 0) {
            showNotification('No favorites yet', 'success');
        } else {
            showNotification(`You have ${favorites.length} favorite(s)`, 'success');
        }
    });
}

function loadFavoritesFromStorage() {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    favorites.forEach(fav => {
        const element = document.querySelector(`[data-favorite="${fav}"] .favorite-btn`);
        if (element) {
            element.classList.add('active');
            element.innerHTML = '<i class="fas fa-heart"></i>';
        }
    });
    updateFavoriteCount();
}

// ============== SEARCH FUNCTIONALITY ==============
window.searchPackages = function() {
    const searchInput = document.getElementById('search-input').value.toLowerCase();
    
    if (!searchInput) {
        showNotification('Please enter a search term', 'error');
        return;
    }

    const packages = document.querySelectorAll('.package-card, .football-card, .destination-card');
    let found = 0;

    packages.forEach(pkg => {
        const text = pkg.textContent.toLowerCase();
        if (text.includes(searchInput)) {
            pkg.style.display = 'block';
            found++;
        } else {
            pkg.style.display = 'none';
        }
    });

    if (found === 0) {
        showNotification(`No results found for "${searchInput}"`, 'error');
    } else {
        showNotification(`Found ${found} result(s)`, 'success');
    }
};

// ============== BOOKING MODAL ==============
window.openBookingModal = function(packageName, price) {
    const modal = document.getElementById('booking-modal');
    const packageNameEl = document.getElementById('package-name');
    const packagePriceEl = document.getElementById('package-price');
    
    packageNameEl.textContent = packageName;
    packagePriceEl.textContent = '$' + price.toFixed(2);
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
};

window.closeBookingModal = function() {
    const modal = document.getElementById('booking-modal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    document.getElementById('booking-form').reset();
};

window.submitBooking = function(e) {
    e.preventDefault();
    
    const name = document.getElementById('booking-name').value;
    const email = document.getElementById('booking-email').value;
    const phone = document.getElementById('booking-phone').value;
    const guests = document.getElementById('booking-guests').value;
    const date = document.getElementById('booking-date').value;
    
    if (name && email && phone && guests && date) {
        showNotification('Booking confirmed! Check your email for details.', 'success');
        closeBookingModal();
        
        // Log booking details
        console.log({
            name,
            email,
            phone,
            guests,
            date,
            timestamp: new Date()
        });
    } else {
        showNotification('Please fill in all required fields', 'error');
    }
};

// Close modal on background click
document.addEventListener('click', function(e) {
    const modal = document.getElementById('booking-modal');
    if (e.target === modal) {
        closeBookingModal();
    }
});

// ============== FORM VALIDATION ==============
function setupFormValidation() {
    window.submitContactForm = function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Validation
        if (!name) {
            showNotification('Please enter your name', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email', 'error');
            return;
        }
        
        if (!isValidPhone(phone)) {
            showNotification('Please enter a valid phone number', 'error');
            return;
        }
        
        if (!subject) {
            showNotification('Please enter a subject', 'error');
            return;
        }
        
        if (!message) {
            showNotification('Please enter your message', 'error');
            return;
        }
        
        // Success
        showNotification('Message sent successfully! We will get back to you soon.', 'success');
        document.getElementById('contact-form').reset();
        
        // Log form data
        console.log({
            name,
            email,
            phone,
            subject,
            message,
            timestamp: new Date()
        });
    };
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function isValidPhone(phone) {
    const re = /^[\d\s\-\+\(\)]{7,}$/;
    return re.test(phone);
}

// ============== TRIP PLANNER ==============
window.updateTripSummary = function() {
    const destination = document.getElementById('destination-select').value;
    const match = document.getElementById('match-select').value;
    const hotel = document.getElementById('hotel-select').value;
    const travelers = parseInt(document.getElementById('travelers-select').value);
    const nights = parseInt(document.getElementById('nights-select').value);
    
    const summaryContent = document.getElementById('trip-summary-content');
    
    if (!destination && !match && !hotel) {
        summaryContent.innerHTML = '<p class="empty-state">Select options to see your trip summary</p>';
        document.getElementById('total-price').textContent = '$0';
        return;
    }
    
    let summary = '<div style="color: var(--text-color);">';
    let total = 0;
    
    if (destination) {
        const destPrices = {
            'Zanzibar': 899,
            'Serengeti': 1299,
            'Ngorongoro': 699,
            'Kilimanjaro': 1899,
            'Nairobi': 599,
            'Kigali': 749
        };
        const destPrice = destPrices[destination] || 0;
        const destTotal = destPrice * travelers;
        total += destTotal;
        summary += `<p><strong>Destination (${destination}):</strong><br>$${destPrice} × ${travelers} travelers = $${destTotal}</p>`;
    }
    
    if (match) {
        const matchPrices = {
            'Tanzania vs Kenya': 599,
            'Uganda vs Rwanda': 549,
            'AFCON Opening': 1299,
            'AFCON Final': 1999
        };
        const matchPrice = matchPrices[match] || 0;
        const matchTotal = matchPrice * travelers;
        total += matchTotal;
        summary += `<p><strong>Football Match (${match}):</strong><br>$${matchPrice} × ${travelers} travelers = $${matchTotal}</p>`;
    }
    
    if (hotel) {
        const hotelPrices = {
            'Serengeti Safari Lodge': 450,
            'Zanzibar Beach Resort': 350,
            'Nairobi Luxury Hotel': 300,
            'Kigali Boutique Hotel': 200
        };
        const hotelPrice = hotelPrices[hotel] || 0;
        const hotelTotal = hotelPrice * nights * travelers;
        total += hotelTotal;
        summary += `<p><strong>Hotel (${hotel}):</strong><br>$${hotelPrice}/night × ${nights} nights × ${travelers} travelers = $${hotelTotal}</p>`;
    }
    
    summary += '</div>';
    summaryContent.innerHTML = summary;
    document.getElementById('total-price').textContent = '$' + total.toLocaleString();
};

window.bookCustomTrip = function() {
    const destination = document.getElementById('destination-select').value;
    const travelDate = document.getElementById('travel-date').value;
    
    if (!destination || !travelDate) {
        showNotification('Please select a destination and travel date', 'error');
        return;
    }
    
    showNotification('Custom trip booked successfully! Confirmation sent to your email.', 'success');
    
    // Reset form
    document.getElementById('destination-select').value = '';
    document.getElementById('match-select').value = '';
    document.getElementById('hotel-select').value = '';
    document.getElementById('travelers-select').value = '1';
    document.getElementById('nights-select').value = '3';
    document.getElementById('travel-date').value = '';
    updateTripSummary();
};

// ============== PACKAGE DETAILS ==============
window.openPackageDetails = function(packageId) {
    // In a real app, this would open a detailed view
    // For now, we'll show a notification
    const details = {
        'zanzibar': 'Zanzibar - Beautiful beaches and coral reefs',
        'serengeti': 'Serengeti - Great Migration and wildlife',
        'ngorongoro': 'Ngorongoro - Volcanic crater with amazing wildlife',
        'kilimanjaro': 'Mount Kilimanjaro - Challenging climb with stunning views',
        'nairobi': 'Nairobi - Wildlife and cultural experiences',
        'kigali': 'Kigali - Gorilla trekking and mountain scenery',
        'tz-vs-ke': 'Tanzania vs Kenya - Exciting international match',
        'ug-vs-rw': 'Uganda vs Rwanda - Regional football rivalry',
        'afcon-opening': 'AFCON 2027 Opening - World-class football event',
        'afcon-final': 'AFCON 2027 Final - The ultimate football experience'
    };
    
    showNotification(details[packageId] || 'Package details loading...', 'success');
};

// ============== HOTEL FILTER ==============
window.filterHotels = function() {
    const searchInput = document.getElementById('hotel-search').value.toLowerCase();
    const hotels = document.querySelectorAll('.hotel-card');
    let found = 0;
    
    hotels.forEach(hotel => {
        const text = hotel.textContent.toLowerCase();
        if (text.includes(searchInput)) {
            hotel.style.display = 'block';
            found++;
        } else {
            hotel.style.display = 'none';
        }
    });
};

// ============== NEWSLETTER SUBSCRIPTION ==============
window.subscribeNewsletter = function() {
    const email = document.getElementById('newsletter-email').value.trim();
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    showNotification('Successfully subscribed! Check your email for exclusive offers.', 'success');
    document.getElementById('newsletter-email').value = '';
};

// ============== SCROLL TO SECTION ==============
window.scrollToSection = function(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
};

// ============== BACK TO TOP ==============
window.scrollToTop = function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
};

// ============== NOTIFICATIONS ==============
window.showNotification = function(message, type = 'success') {
    const toast = document.getElementById('notification-toast');
    toast.textContent = message;
    toast.className = `notification-toast show ${type}`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
};

// ============== UTILITY FUNCTIONS ==============

// Smooth scroll polyfill for older browsers
if (!window.scrollTo) {
    window.scrollTo = function(options) {
        if (typeof options === 'object' && 'top' in options) {
            window.scroll(0, options.top);
        }
    };
}

// Format currency
function formatCurrency(amount) {
    return '$' + amount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
}

// ============== KEYBOARD SHORTCUTS ==============
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + K for search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('search-input').focus();
    }
    
    // Escape key closes modals
    if (e.key === 'Escape') {
        closeBookingModal();
    }
});

// ============== PERFORMANCE OPTIMIZATION ==============

// Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ============== LOGGING ==============

// Application loaded message
console.log('%c Royal Tour East Africa Loaded', 'font-size: 18px; color: #00695C; font-weight: bold;');
console.log('%c Premium Tourism & Football Packages', 'font-size: 12px; color: #FFB300; font-weight: bold;');

// ============== SERVICE WORKER REGISTRATION ==============

// Register service worker for PWA capabilities (if needed)
if ('serviceWorker' in navigator) {
    // Service worker registration code can be added here
}

// ============== ANALYTICS TRACKING ==============

// Track page views
function trackPageView() {
    console.log('Page view tracked:', {
        path: window.location.pathname,
        timestamp: new Date(),
        userAgent: navigator.userAgent
    });
}

// Track events
window.trackEvent = function(eventName, eventData) {
    console.log('Event tracked:', {
        event: eventName,
        data: eventData,
        timestamp: new Date()
    });
};

// ============== CURRENCY CONVERSION ==============

window.getCurrencyRate = function() {
    // In a real app, this would fetch live rates
    return {
        'USD': 1,
        'EUR': 0.92,
        'GBP': 0.79,
        'TZS': 2650,
        'KES': 130,
        'UGX': 3850,
        'RWF': 1350
    };
};

// ============== WEATHER API INTEGRATION ==============

window.getWeatherForDestination = async function(destination) {
    // In a real app, this would fetch actual weather data
    const weatherData = {
        'Zanzibar': { temp: 28, condition: 'Sunny', humidity: 75 },
        'Serengeti': { temp: 24, condition: 'Clear', humidity: 60 },
        'Ngorongoro': { temp: 20, condition: 'Partly Cloudy', humidity: 65 },
        'Kilimanjaro': { temp: 15, condition: 'Cool', humidity: 70 },
        'Nairobi': { temp: 22, condition: 'Clear', humidity: 55 },
        'Kigali': { temp: 21, condition: 'Partly Cloudy', humidity: 68 }
    };
    
    return weatherData[destination] || { temp: 25, condition: 'Clear', humidity: 60 };
};

// ============== OFFLINE SUPPORT ==============

window.addEventListener('offline', function() {
    showNotification('You are now offline. Some features may be limited.', 'error');
});

window.addEventListener('online', function() {
    showNotification('You are back online!', 'success');
});

// ============== INVESTMENT HUB FUNCTIONS ==============

window.filterInvestments = function() {
    const filterValue = document.getElementById('investment-filter').value.toLowerCase();
    const cards = document.querySelectorAll('.investment-card');
    let found = 0;

    cards.forEach(card => {
        const category = card.getAttribute('data-category').toLowerCase();
        if (filterValue === '' || category.includes(filterValue)) {
            card.style.display = 'block';
            found++;
        } else {
            card.style.display = 'none';
        }
    });

    if (found === 0) {
        showNotification('No investments found in this category', 'error');
    }
};

window.openInvestmentDetails = function(projectName, amount, roi) {
    const modal = document.getElementById('investment-modal');
    const content = document.getElementById('investment-modal-content');
    
    const detailsHTML = `
        <div>
            <h3 style="color: var(--primary-color); margin-bottom: 15px;">${projectName}</h3>
            <p><strong>Investment Amount:</strong> $${amount.toLocaleString()}</p>
            <p><strong>Expected Annual ROI:</strong> ${roi}%</p>
            <p><strong>Projected Returns:</strong> $${(amount * roi / 100).toLocaleString()} per year</p>
            <p style="margin-top: 15px; color: var(--text-light);">
                This investment opportunity offers attractive returns with professional management and 
                comprehensive risk mitigation strategies. Join our investor community and participate 
                in East Africa's booming tourism and sports sectors.
            </p>
        </div>
    `;
    
    content.innerHTML = detailsHTML;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
};

window.closeInvestmentModal = function() {
    const modal = document.getElementById('investment-modal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
};

window.openInvestorForm = function() {
    const investorModal = document.getElementById('investor-form-modal');
    investorModal.classList.add('active');
    document.body.style.overflow = 'hidden';
};

window.closeInvestorForm = function() {
    const investorModal = document.getElementById('investor-form-modal');
    investorModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    document.getElementById('investor-form').reset();
};

window.openInvestorRegistration = function() {
    closeInvestmentModal();
    openInvestorForm();
};

window.submitInvestorForm = function(e) {
    e.preventDefault();
    
    const name = document.getElementById('investor-name').value.trim();
    const email = document.getElementById('investor-email').value.trim();
    const phone = document.getElementById('investor-phone').value.trim();
    const country = document.getElementById('investor-country').value.trim();
    const company = document.getElementById('investor-company').value.trim();
    const amount = document.getElementById('investor-investment').value;
    const interests = document.getElementById('investor-interests').value;
    
    if (!name || !email || !phone || !country || !amount || !interests) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    const investorId = 'INV-' + Date.now();
    showNotification(`Registration successful! Your Investor ID: ${investorId}`, 'success');
    
    console.log({
        investorId,
        name,
        email,
        phone,
        country,
        company,
        amount,
        interests,
        timestamp: new Date()
    });
    
    closeInvestorForm();
};

window.downloadProspectus = function() {
    showNotification('Prospectus download initiated. Check your downloads folder.', 'success');
    // In a real app, this would trigger a file download
};

// ============== MARATHON & ACTIVITIES FUNCTIONS ==============

window.filterActivities = function() {
    const searchValue = document.getElementById('activity-search').value.toLowerCase();
    const filterValue = document.getElementById('activity-filter').value.toLowerCase();
    const cards = document.querySelectorAll('.event-card');
    let found = 0;

    cards.forEach(card => {
        const type = card.getAttribute('data-type').toLowerCase();
        const text = card.textContent.toLowerCase();
        
        const typeMatch = filterValue === '' || type.includes(filterValue);
        const searchMatch = searchValue === '' || text.includes(searchValue);
        
        if (typeMatch && searchMatch) {
            card.style.display = 'block';
            found++;
        } else {
            card.style.display = 'none';
        }
    });

    if (found === 0) {
        showNotification('No events found matching your criteria', 'error');
    }
};

window.openActivityRegistration = function(eventName, eventFee) {
    const modal = document.getElementById('activity-registration-modal');
    document.getElementById('event-name-display').textContent = eventName;
    document.getElementById('event-fee-display').textContent = '$' + eventFee;
    
    // Store event data in window for form submission
    window.currentEvent = {
        name: eventName,
        fee: eventFee
    };
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
};

window.closeActivityRegistration = function() {
    const modal = document.getElementById('activity-registration-modal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    document.getElementById('activity-form').reset();
};

window.submitActivityRegistration = function(e) {
    e.preventDefault();
    
    const name = document.getElementById('participant-name').value.trim();
    const email = document.getElementById('participant-email').value.trim();
    const phone = document.getElementById('participant-phone').value.trim();
    const nationality = document.getElementById('participant-nationality').value.trim();
    const gender = document.getElementById('participant-gender').value;
    const dob = document.getElementById('participant-dob').value;
    const emergency = document.getElementById('emergency-contact').value.trim();
    const tshirtSize = document.getElementById('tshirt-size').value;
    const raceCategory = document.getElementById('race-category').value;
    const participantCount = document.getElementById('participants-count').value;
    
    if (!name || !email || !phone || !nationality || !gender || !dob || !emergency || !tshirtSize || !raceCategory) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    const registrationId = 'REG-' + Date.now();
    const totalCost = window.currentEvent.fee * participantCount;
    
    const confirmationMessage = `
Registration Confirmed!
Event: ${window.currentEvent.name}
Registration ID: ${registrationId}
Participant: ${name}
Race Category: ${raceCategory}
T-Shirt Size: ${tshirtSize}
Total Cost: $${totalCost}
    `;
    
    showNotification(`${registrationId} - Confirmation sent to ${email}`, 'success');
    
    console.log({
        registrationId,
        name,
        email,
        phone,
        nationality,
        gender,
        dob,
        emergency,
        tshirtSize,
        raceCategory,
        participantCount,
        totalCost,
        event: window.currentEvent.name,
        timestamp: new Date()
    });
    
    closeActivityRegistration();
};

// ============== DASHBOARD STATISTICS ==============

// Note: Dashboard counters will use existing setupAnimatedCounters function
// The new counters are already set up with data-target attributes

// ============== MODAL MANAGEMENT ==============

// Close modals on background click
document.addEventListener('click', function(e) {
    const investmentModal = document.getElementById('investment-modal');
    const investorFormModal = document.getElementById('investor-form-modal');
    const activityModal = document.getElementById('activity-registration-modal');
    
    if (e.target === investmentModal) {
        closeInvestmentModal();
    }
    if (e.target === investorFormModal) {
        closeInvestorForm();
    }
    if (e.target === activityModal) {
        closeActivityRegistration();
    }
});

// ============== INITIALIZE NEW MODULES ==============

// Initialize investment and marathon features when page loads
function initializeNewModules() {
    // Setup animated counters for dashboard
    setupAnimatedCounters();
    
    // Setup filters
    setupActivityFilters();
}

function setupActivityFilters() {
    const searchInput = document.getElementById('activity-search');
    const filterSelect = document.getElementById('activity-filter');
    
    if (searchInput) {
        searchInput.addEventListener('keyup', filterActivities);
    }
    if (filterSelect) {
        filterSelect.addEventListener('change', filterActivities);
    }
}

// Call initialization when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    initializeNewModules();
});

