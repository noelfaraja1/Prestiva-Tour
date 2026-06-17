# 🔧 Royal Tour East Africa - Technical Documentation

## Overview

Royal Tour East Africa is a vanilla HTML/CSS/JavaScript application providing a comprehensive tourism, investment, and sports events platform. This document details the technical implementation for developers.

---

## 📁 Project Structure

```
Royal-Tour/
├── index.html                    # Main HTML document (all content)
├── css/
│   └── style.css               # All styling (3000+ lines)
├── js/
│   └── script.js               # All functionality (2500+ lines)
├── README.md                   # User guide
├── QUICK_START.md              # Quick reference
├── PROJECT_SUMMARY.md          # Project overview
├── ENHANCEMENTS.md             # v2.0 enhancement details
├── INVESTMENT_GUIDE.md         # Investment module guide
└── MARATHON_GUIDE.md           # Marathon module guide
```

---

## 🏗️ Architecture Overview

### Application Pattern: Single-Page Application (SPA)

- **No Build Tools**: Pure HTML, CSS, JavaScript
- **No External Dependencies**: Only CDN fonts and icons
- **Client-Side Processing**: All logic runs in browser
- **State Management**: LocalStorage for persistence
- **DOM Manipulation**: Vanilla JavaScript
- **No Frameworks**: No React, Vue, Angular

### Key Architecture Principles

1. **Modular Functions**
   - Each feature has dedicated functions
   - Functions are self-contained
   - Easy to extend or modify

2. **Consistent Patterns**
   - Similar modal systems
   - Standardized form validation
   - Common notification patterns

3. **Responsive Design**
   - Mobile-first approach
   - Multiple breakpoints
   - Flexible grid layouts

4. **Accessibility**
   - Semantic HTML
   - Form labels
   - Keyboard navigation

---

## 💾 File Descriptions

### index.html (~8,500 lines)

**Purpose**: Contains all website content and structure

**Main Sections** (15 total):
1. Navigation bar with hamburger menu
2. Hero section with video background
3. Statistics section with animated counters
4. Featured destinations
5. Tourism packages
6. Football match packages
7. Hotel booking
8. Transportation services
9. Custom trip planner
10. Investment Hub (NEW)
11. Marathon & Activities (NEW)
12. Dashboard Statistics (NEW)
13. Gallery with lightbox
14. Testimonials carousel
15. Contact section
16. Footer with newsletter

**Special Elements**:
- Multiple modal dialogs
- Form elements with IDs and data attributes
- Data-driven content (data-category, data-type)
- Semantic HTML5 structure

**Key IDs for JavaScript Integration**:
```
Navigation:
- navbar
- hamburger-menu
- nav-links

Sections:
- hero
- destinations
- packages
- hotels
- transportation
- investments
- marathon
- dashboard
- gallery
- testimonials
- contact

Modals:
- booking-modal
- investment-modal
- investor-form-modal
- activity-registration-modal

Forms:
- contact-form
- investor-form
- activity-form

Filters:
- investment-filter
- activity-filter
- activity-search

Counters:
- [data-target="NUMBER"] elements
```

### css/style.css (~3,000 lines)

**Color Scheme**:
```css
--primary-color: #00695C        /* Teal */
--secondary-color: #FFB300      /* Gold */
--accent-color: #0D47A1         /* Blue */
--background-color: #F5F7FA     /* Light gray */
--text-color: #333333           /* Dark text */
--dark-bg: #1a1a1a              /* Dark mode bg */
--dark-text: #e0e0e0            /* Dark mode text */
```

**Typography**:
- Font Family: Poppins (Google Fonts)
- Weights: 300 (light), 400 (normal), 500 (medium), 600 (semibold), 700 (bold), 800 (extra-bold)
- Sizes: 0.8rem to 2.5rem
- Line-height: 1.6 to 2

**Button Styles**:
```css
.btn-primary          /* Primary action buttons */
.btn-secondary        /* Secondary buttons */
.btn-white           /* Light background buttons */
.btn-sm              /* Small button variant */
.btn-block           /* Full-width buttons */
```

**Card Styles**:
```css
.card                /* Basic card */
.package-card        /* Tourism packages */
.investment-card     /* Investment opportunities */
.event-card          /* Events/activities */
.hotel-card          /* Hotel listings */
.destination-card    /* Featured destinations */
```

**Grid Systems**:
```css
.grid                /* CSS Grid container */
.grid-2              /* 2 columns */
.grid-3              /* 3 columns */
.grid-4              /* 4 columns */
/* Responsive: Auto-fit with minmax for flexible layouts */
```

**Animations**:
```css
@keyframes slideUp       /* Slide up entrance */
@keyframes fadeIn        /* Fade in effect */
@keyframes bounce        /* Bouncy effect */
@keyframes slideIn       /* Slide in effect */
@keyframes pulse         /* Pulsing effect */
```

**Responsive Breakpoints**:
```css
Desktop:     1200px+
Tablet:      768px - 1199px
Mobile:      480px - 767px
Small Mobile: < 480px
```

**Dark Mode Implementation**:
- CSS variables throughout
- Automatic theme switching
- Dark mode-specific colors
- LocalStorage preference storage

### js/script.js (~2,500 lines)

**Initialization**:
```javascript
function initializeApp() {
    // Called when page loads
    // Initializes all features
}
```

**Feature Categories**:

1. **Navigation & UI**
   - setupNavigation()
   - setupDarkMode()
   - setupScrollEffects()
   - scrollToSection()
   - scrollToTop()

2. **Animations & Effects**
   - setupAnimatedCounters()
   - countUp() animation helper
   - setupScrollEffects()

3. **Gallery & Media**
   - setupGalleryLightbox()
   - openLightbox()
   - closeLightbox()
   - nextLightboxImage()
   - prevLightboxImage()

4. **Testimonials**
   - setupTestimonialCarousel()
   - nextTestimonial()
   - prevTestimonial()
   - Auto-play functionality

5. **Favorites System**
   - setupFavorites()
   - toggleFavorite()
   - updateFavoriteCount()
   - loadFavoritesFromStorage()
   - LocalStorage persistence

6. **Forms & Validation**
   - setupFormValidation()
   - submitContactForm()
   - isValidEmail()
   - isValidPhone()
   - Form state management

7. **Booking System**
   - openBookingModal()
   - closeBookingModal()
   - submitBooking()
   - searchPackages()

8. **Hotel Management**
   - filterHotels()
   - Hotel search and filter

9. **Trip Planning**
   - updateTripSummary()
   - bookCustomTrip()
   - Dynamic pricing

10. **Investment Hub (NEW)**
    - filterInvestments()
    - openInvestmentDetails()
    - closeInvestmentModal()
    - openInvestorForm()
    - closeInvestorForm()
    - openInvestorRegistration()
    - submitInvestorForm()
    - downloadProspectus()

11. **Marathon & Activities (NEW)**
    - filterActivities()
    - openActivityRegistration()
    - closeActivityRegistration()
    - submitActivityRegistration()
    - setupActivityFilters()

12. **Utilities**
    - showNotification()
    - formatCurrency()
    - subscribeNewsletter()
    - initializeNewModules()

---

## 🔑 Key Functions Reference

### Navigation & Theme

#### setupNavigation()
```javascript
setupNavigation() {
    // Activates hamburger menu
    // Smooth scroll navigation
    // Close menu on link click
}
```

#### setupDarkMode()
```javascript
setupDarkMode() {
    // Toggle dark/light mode
    // Save preference to LocalStorage
    // Apply theme on page load
    // Update all elements with theme
}
```

### Animations

#### setupAnimatedCounters()
```javascript
setupAnimatedCounters() {
    // Find all [data-target] elements
    // Count from 0 to target number
    // Duration: 2 seconds
    // Update display every 50ms
}

countUp(element, target, duration = 2000) {
    // Count-up animation utility
    // Smooth increment
    // Formatted display
}
```

### Investment Hub Functions

#### filterInvestments()
```javascript
filterInvestments() {
    // Gets filter value from dropdown
    // Loops through investment cards
    // Checks data-category attribute
    // Shows/hides matching cards
    // Shows notification if no matches
}
```

**Data Structure**:
```html
<div class="investment-card" data-category="Hotel & Resort Development">
    <!-- Content -->
</div>
```

#### openInvestmentDetails(projectName, amount, roi)
```javascript
openInvestmentDetails(projectName, amount, roi) {
    // Generate modal content
    // Display project details
    // Show investment amount formatted
    // Calculate projected returns
    // Add 'active' class to modal
    // Prevent background scroll
}
```

#### submitInvestorForm(e)
```javascript
submitInvestorForm(e) {
    // Prevent default form submission
    // Collect form values
    // Validate required fields
    // Validate email format
    // Validate phone format
    // Generate Investor ID: 'INV-' + Date.now()
    // Show success notification
    // Log to console
    // Clear form and close modal
}
```

### Marathon & Activities Functions

#### filterActivities()
```javascript
filterActivities() {
    // Get search input value
    // Get filter dropdown value
    // Loop through event cards
    // Check data-type attribute matches filter
    // Check event name/description matches search
    // Show/hide using classList
    // Use AND logic (both conditions)
}
```

**Data Structure**:
```html
<div class="event-card" data-type="Marathon">
    <!-- Content -->
</div>
```

#### openActivityRegistration(eventName, eventFee)
```javascript
openActivityRegistration(eventName, eventFee) {
    // Store event details in window.currentEvent
    // Update modal display with event name
    // Show event fee
    // Add 'active' class to modal
    // Prevent background scroll
}
```

#### submitActivityRegistration(e)
```javascript
submitActivityRegistration(e) {
    // Prevent default submission
    // Collect all form values
    // Validate required fields
    // Validate email and phone
    // Calculate total cost
    // Generate Registration ID: 'REG-' + Date.now()
    // Build confirmation message
    // Show success notification
    // Log to console
    // Clear form and close modal
}
```

#### setupActivityFilters()
```javascript
setupActivityFilters() {
    // Get search and filter elements
    // Add 'keyup' listener to search
    // Add 'change' listener to filter
    // Call filterActivities() on change
}
```

### Utility Functions

#### showNotification(message, type = 'success')
```javascript
showNotification(message, type) {
    // Create notification element
    // Add message and styling
    // Append to body
    // Auto-remove after 3 seconds
    // Types: 'success', 'error', 'info'
}
```

#### formatCurrency(amount)
```javascript
formatCurrency(amount) {
    // Convert number to currency string
    // Format: $1,234,567.89
    // Return formatted string
}
```

#### isValidEmail(email)
```javascript
isValidEmail(email) {
    // Regular expression validation
    // Check for @ and domain
    // Return boolean
}
```

#### isValidPhone(phone)
```javascript
isValidPhone(phone) {
    // Check valid phone format
    // Support international formats
    // Return boolean
}
```

---

## 🎯 Common Customization Tasks

### Adding a New Investment Project

1. **Update HTML** (index.html):
```html
<div class="investment-card" data-category="Your Category">
    <div class="investment-image">
        <img src="image-url" alt="Project name">
        <div class="investment-badge">
            <span>ROI</span>
            <strong>X%</strong>
        </div>
    </div>
    <div class="investment-info">
        <h3>Project Name</h3>
        <p class="location">City, Country</p>
        <div class="investment-details">
            <div>Amount: <strong>$X,XXX,XXX</strong></div>
            <div>ROI: <strong>X%</strong></div>
            <div><span class="risk-low">Low Risk</span></div>
        </div>
        <p class="description">Project description here...</p>
        <button class="btn btn-primary" 
                onclick="openInvestmentDetails('Project Name', 'Amount', 'ROI%')">
            View Details
        </button>
    </div>
</div>
```

2. **Update filterInvestments()** if new category:
```javascript
// Add to dropdown in HTML
<option value="New Category">New Category</option>
```

### Adding a New Event

1. **Update HTML** (index.html):
```html
<div class="event-card" data-type="Event Type">
    <div class="event-image">
        <img src="image-url" alt="Event name">
        <div class="event-badge">Marathon</div>
    </div>
    <div class="event-info">
        <h3>Event Name</h3>
        <p class="event-date">
            <i class="fas fa-calendar"></i>
            Date Range
        </p>
        <p class="event-location">
            <i class="fas fa-map-marker-alt"></i>
            Location
        </p>
        <p class="event-participants">
            <i class="fas fa-users"></i>
            X+ Participants
        </p>
        <p class="event-price">
            <i class="fas fa-tag"></i>
            From $XXX
        </p>
        <div class="event-categories">
            <span>Category 1</span>
            <span>Category 2</span>
        </div>
        <p class="description">Event description...</p>
        <button class="btn btn-secondary"
                onclick="openActivityRegistration('Event Name', 'Fee')">
            Register Now
        </button>
    </div>
</div>
```

2. **Add to filter dropdown** if new type:
```html
<option value="New Type">New Type</option>
```

### Modifying Colors

1. **Find CSS variables** (top of style.css):
```css
:root {
    --primary-color: #00695C;
    --secondary-color: #FFB300;
    --accent-color: #0D47A1;
    --background-color: #F5F7FA;
}
```

2. **Update color** to new value
3. **Affects entire site** automatically

### Adding New Modal

1. **Create HTML structure**:
```html
<div id="new-modal" class="modal">
    <div class="modal-content">
        <span class="close" onclick="closeNewModal()">&times;</span>
        <!-- Content here -->
    </div>
</div>
```

2. **Add CSS styling**:
```css
#new-modal.active {
    display: flex;
}
```

3. **Add JavaScript functions**:
```javascript
function openNewModal() {
    document.getElementById('new-modal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeNewModal() {
    document.getElementById('new-modal').classList.remove('active');
    document.body.style.overflow = 'auto';
}
```

---

## 🧪 Testing Guide

### Manual Testing Checklist

**Navigation & Responsive**
- [ ] Menu opens on mobile
- [ ] All links navigate correctly
- [ ] Dark mode toggles
- [ ] Responsive on 320px, 768px, 1200px widths

**Investment Hub**
- [ ] Investment cards display
- [ ] Filter dropdown works
- [ ] Investment details modal opens
- [ ] Investor form validates
- [ ] Form submission works
- [ ] Investor ID generates

**Marathon & Activities**
- [ ] Event cards display
- [ ] Search functionality works
- [ ] Filter dropdown works
- [ ] Combined search+filter works
- [ ] Registration modal opens
- [ ] Form validates all fields
- [ ] Total cost calculates correctly
- [ ] Registration ID generates

**Forms**
- [ ] Required field validation
- [ ] Email validation works
- [ ] Phone validation works
- [ ] Form submission succeeds
- [ ] Success notification shows
- [ ] Form clears after submission

**Console Checks**
- [ ] No JavaScript errors
- [ ] Data logged correctly
- [ ] IDs generated properly
- [ ] Timestamps included

### Browser Testing

**Tested Browsers**:
- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

**Required Features**:
- CSS Grid support
- CSS Variables support
- ES6 JavaScript
- LocalStorage API
- Fetch API (for future enhancements)

---

## 🔌 API Integration Points

Currently, the platform processes data client-side. For backend integration:

### Investment Registration Endpoint

**Expected POST Endpoint**: `/api/investors/register`

**Request Body**:
```json
{
    "fullName": "John Doe",
    "email": "john@example.com",
    "phone": "+255712345678",
    "country": "Tanzania",
    "company": "ABC Company",
    "investmentAmount": 250000,
    "investmentInterests": ["Hotel & Resort Development"],
    "timestamp": 1718018523456,
    "investorId": "INV-1718018523456"
}
```

**Expected Response**:
```json
{
    "success": true,
    "investorId": "INV-1718018523456",
    "message": "Registration successful"
}
```

### Activity Registration Endpoint

**Expected POST Endpoint**: `/api/events/register`

**Request Body**:
```json
{
    "eventName": "Kilimanjaro Marathon",
    "fullName": "Jane Smith",
    "email": "jane@example.com",
    "phone": "+254712345678",
    "nationality": "Kenya",
    "gender": "Female",
    "dateOfBirth": "1990-05-15",
    "emergencyContact": "John Smith",
    "tShirtSize": "M",
    "raceCategory": "21",
    "participantCount": 2,
    "totalCost": 240,
    "timestamp": 1718018523456,
    "registrationId": "REG-1718018523456"
}
```

**Expected Response**:
```json
{
    "success": true,
    "registrationId": "REG-1718018523456",
    "confirmationEmail": "jane@example.com",
    "message": "Registration successful"
}
```

---

## 📊 LocalStorage Data Structure

### Dark Mode Preference
```javascript
localStorage.getItem('darkMode')  // 'true' or 'false'
```

### Favorites
```javascript
localStorage.getItem('favorites')  // JSON string of favorite items
// Structure: ["destination-1", "destination-2", ...]
```

---

## 🚀 Performance Optimization

### Current Optimizations

1. **Vanilla JavaScript**
   - No framework overhead
   - Direct DOM manipulation
   - Minimal dependencies

2. **CSS Grid & Flexbox**
   - Native browser support
   - Efficient layouts
   - No calculation overhead

3. **Image Optimization**
   - External URLs (loaded on demand)
   - No large local files
   - Lazy loading ready

4. **Animation Performance**
   - Hardware-accelerated transforms
   - requestAnimationFrame for smooth animations
   - Minimal repaints

### Further Optimization Opportunities

1. **Image Optimization**
   - Use WebP format
   - Implement lazy loading
   - Responsive image sizes

2. **Code Splitting**
   - Separate modules into files
   - Load on demand
   - Reduce initial load

3. **Caching Strategy**
   - Service workers
   - Browser caching
   - Cache busting

4. **Minification**
   - Minify CSS and JavaScript
   - Remove unused code
   - Reduce file sizes

---

## 🔒 Security Considerations

### Current Implementation

- **Client-side validation only** - forms validated before submission
- **No sensitive data** - no passwords or payment info stored
- **LocalStorage usage** - favorites and preferences only
- **External resources** - all images from trusted CDNs

### Recommendations for Production

1. **Backend Validation**
   - Always validate server-side
   - Never trust client-side validation alone
   - Implement rate limiting

2. **Data Protection**
   - Use HTTPS only
   - Encrypt sensitive data
   - Secure session management

3. **Input Sanitization**
   - Sanitize user inputs
   - Prevent XSS attacks
   - SQL injection protection (if using database)

4. **Authentication**
   - Implement user authentication
   - JWT tokens for security
   - Secure password handling

5. **CORS & CSP**
   - Configure CORS properly
   - Implement Content Security Policy
   - Prevent unauthorized access

---

## 📱 Mobile-First Development

### Responsive Approach

```css
/* Mobile first */
.investment-card {
    width: 100%;
}

/* Tablet */
@media (min-width: 768px) {
    .investment-card {
        width: calc(50% - 15px);
    }
}

/* Desktop */
@media (min-width: 1200px) {
    .investment-card {
        width: calc(33.333% - 20px);
    }
}
```

### Touch-Friendly Design

- Buttons minimum 44px × 44px
- Adequate spacing between interactive elements
- No hover-only interfaces
- Clear visual feedback

---

## 🎓 Learning Resources

### Vanilla JavaScript
- MDN Web Docs: https://developer.mozilla.org/
- JavaScript.info: https://javascript.info/

### CSS
- CSS-Tricks: https://css-tricks.com/
- MDN CSS: https://developer.mozilla.org/en-US/docs/Web/CSS

### Web Performance
- Web.dev: https://web.dev/
- Can I use: https://caniuse.com/

---

## 🤝 Contributing Guidelines

### Code Style

1. **HTML**
   - Semantic tags
   - Lowercase attributes
   - Proper indentation
   - ARIA labels where applicable

2. **CSS**
   - Mobile-first approach
   - BEM methodology (optional)
   - Comments for complex rules
   - Group related properties

3. **JavaScript**
   - Descriptive function names
   - Comments for complex logic
   - Consistent indentation
   - Error handling

### Adding Features

1. **Create feature branch**
2. **Write HTML markup**
3. **Add CSS styling**
4. **Implement JavaScript**
5. **Test thoroughly**
6. **Document changes**
7. **Submit for review**

---

## 🐛 Troubleshooting

### Common Issues

**Problem**: Forms not submitting
- Check console for errors
- Verify form IDs match JavaScript
- Ensure validation passes

**Problem**: Modals not appearing
- Check modal HTML structure
- Verify CSS includes .active styling
- Look for JavaScript errors

**Problem**: Filters not working
- Verify data-category/data-type attributes
- Check filter value matching logic
- Clear browser cache

**Problem**: Mobile layout broken
- Test at actual device sizes
- Check media query breakpoints
- Verify CSS grid/flex properties

---

## 📞 Support

For technical questions or issues:
- Email: dev@royaltoureastafrica.com
- GitHub Issues: [Your repo]
- Documentation: See included guides

---

*Last Updated: June 2026*
*Royal Tour East Africa - Technical Documentation v2.0*
