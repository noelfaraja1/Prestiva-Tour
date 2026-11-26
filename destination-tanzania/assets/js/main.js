/**
 * DESTINATION TANZANIA — front-end behaviour (no framework, no build step)
 * Powered by Prestiva Limited
 *
 * Content lives in the DATA block below. To add an event, stay or package, add one object:
 * the cards, filters, calculator and booking form all update automatically.
 * When the backend API is ready, replace DATA.* with fetch() calls returning the same shape.
 */
(function () {
  'use strict';

  /* ===================================================================== DATA
     Sample listings for the design preview. Replace with live data. */
  var DATA = {
    events: [
      { cat: 'football', title: 'Continental Football Championship 2027: Fan Travel', place: 'Dar es Salaam · Arusha', when: ['2027', 'TBC'], img: 'hero-stadium.jpg', tags: ['Football', 'Travel packages'], featured: true },
      { cat: 'pageant', title: 'International Beauty Pageant 2027: Visitor Packages', place: 'Dar es Salaam', when: ['2027', 'TBC'], img: 'shore.jpg', tags: ['Pageant'], featured: true },
      { cat: 'marathon', title: 'Kilimanjaro Marathon Weekend', place: 'Moshi', when: ['Feb', 'Annual'], img: 'trek.jpg', tags: ['Marathon', 'Sport'] },
      { cat: 'festival', title: 'Swahili Coast Music Festival Season', place: 'Stone Town, Zanzibar', when: ['Feb', 'Annual'], img: 'market.jpg', tags: ['Festival', 'Culture'] },
      { cat: 'conference', title: 'East Africa Tourism & Investment Summit', place: 'Arusha', when: ['2027', 'TBC'], img: 'stonetown.jpg', tags: ['Conference', 'B2B'] },
      { cat: 'sport', title: 'Serengeti Charity Cycle Challenge', place: 'Serengeti · Karatu', when: ['Sep', 'TBC'], img: 'savanna.jpg', tags: ['Sport', 'Charity'] },
      { cat: 'entertainment', title: 'Coastal New Year Countdown', place: 'Dar es Salaam', when: ['31', 'Dec'], img: 'hero-zanzibar.jpg', tags: ['Entertainment'] },
      { cat: 'conference', title: 'Hospitality & Events Leaders Forum', place: 'Dodoma', when: ['2027', 'TBC'], img: 'alley.jpg', tags: ['Conference'] }
    ],
    stays: [
      { type: 'resort', label: 'Luxury resort', name: 'Coral Bay Beach Resort', place: 'Nungwi, Zanzibar', img: 'palm-beach.jpg', price: 240, rating: 4.9 },
      { type: 'hotel', label: 'Hotel', name: 'Harbourview City Hotel', place: 'Dar es Salaam', img: 'stonetown.jpg', price: 140, rating: 4.7 },
      { type: 'resort', label: 'Safari lodge', name: 'Crater Rim Lodge', place: 'Ngorongoro', img: 'giraffe.jpg', price: 420, rating: 4.9 },
      { type: 'guesthouse', label: 'Guest house', name: 'Spice Lane Guest House', place: 'Stone Town, Zanzibar', img: 'alley.jpg', price: 55, rating: 4.6 },
      { type: 'apartment', label: 'Apartment', name: 'Msasani Serviced Apartments', place: 'Dar es Salaam', img: 'shore.jpg', price: 95, rating: 4.5 },
      { type: 'rental', label: 'Short-term rental', name: 'Kibo View Cottage', place: 'Moshi', img: 'hero-kilimanjaro.jpg', price: 80, rating: 4.8 },
      { type: 'corporate', label: 'Corporate', name: 'Capital Executive Suites', place: 'Dodoma', img: 'market.jpg', price: 120, rating: 4.6 },
      { type: 'group', label: 'Group stay', name: 'Plains Tented Camp (Groups)', place: 'Central Serengeti', img: 'hero-safari.jpg', price: 310, rating: 4.8 }
    ],
    packages: [
      { id: 'safari', name: 'Serengeti & Ngorongoro Classic Safari', days: 6, img: 'hero-safari.jpg', price: 2450, badge: 'Bestseller', includes: ['Lodge stays', '4x4 safari vehicle', 'Park fees', 'Expert guide'], instalments: true },
      { id: 'kili', name: 'Kilimanjaro Summit Climb (Machame)', days: 7, img: 'trek.jpg', price: 2190, badge: 'Adventure', includes: ['Guides & crew', 'Camping & meals', 'Park fees', 'Airport transfers'], instalments: true },
      { id: 'zanzibar', name: 'Zanzibar Beach & Stone Town Escape', days: 5, img: 'palm-beach.jpg', price: 1280, badge: 'Coast', includes: ['Beach resort', 'Ferry transfer', 'Spice tour', 'Sunset dhow cruise'], instalments: true },
      { id: 'football', name: 'Football Fan Travel Package 2027', days: 7, img: 'hero-stadium.jpg', price: 1850, badge: 'Event', includes: ['Hotel stay', 'Match-day transport', 'Tickets where authorised', 'City tour'], instalments: true },
      { id: 'honeymoon', name: 'Bush & Beach Honeymoon', days: 10, img: 'giraffe.jpg', price: 4600, badge: 'Luxury', includes: ['Luxury lodges', 'Domestic flights', 'Private guide', 'Beach villa'], instalments: true },
      { id: 'corporate', name: 'Corporate Retreat: Arusha & Safari', days: 4, img: 'savanna.jpg', price: 1150, badge: 'Per person · Group', includes: ['Conference venue', 'Group transport', 'Team game drive', 'Gala dinner'], instalments: false }
    ],
    // Indicative rates per 1 USD, for display only.
    rates: { USD: 1, TZS: 2550, EUR: 0.92, GBP: 0.79, KES: 129 },
    transferBase: { DAR: 35, JRO: 50, ZNZ: 30, ARK: 25 }
  };

  var I18N = {
    en: {
      tagline: '<span>Explore East Africa.</span> <span class="gold">Experience World-Class Events.</span>',
      intro: 'Safaris in the Serengeti, beaches in Zanzibar, the summit of Kilimanjaro and international events, with stays, transport and tours in one trusted platform.',
      cta1: 'Explore Destinations', cta2: 'Discover Events', cta3: 'Plan Your Trip'
    },
    sw: {
      tagline: '<span>Gundua Afrika Mashariki.</span> <span class="gold">Jionee Matukio ya Kiwango cha Kimataifa.</span>',
      intro: 'Safari Serengeti, fukwe za Zanzibar, kilele cha Kilimanjaro na matukio ya kimataifa, pamoja na malazi, usafiri na ziara katika jukwaa moja la kuaminika.',
      cta1: 'Gundua Vivutio', cta2: 'Tazama Matukio', cta3: 'Panga Safari Yako'
    },
    fr: {
      tagline: '<span>Explorez l’Afrique de l’Est</span> <span class="gold">et vivez des événements de classe mondiale.</span>',
      intro: 'Safaris dans le Serengeti, plages de Zanzibar, sommet du Kilimandjaro et événements internationaux, avec hébergement, transport et circuits sur une seule plateforme de confiance.',
      cta1: 'Explorer les destinations', cta2: 'Découvrir les événements', cta3: 'Planifier votre voyage'
    }
  };

  /* ================================================================== HELPERS */
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var IMG = 'assets/img/';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function store(key, value) {
    try {
      if (value === undefined) { return localStorage.getItem(key); }
      localStorage.setItem(key, value);
    } catch (e) { return null; }
  }
  function money(usd, cur) {
    cur = cur || 'USD';
    var v = usd * DATA.rates[cur];
    var zeroDp = cur === 'TZS' || cur === 'KES';
    try {
      return new Intl.NumberFormat('en-US', { style: 'currency', currency: cur, minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(zeroDp ? Math.round(v / 100) * 100 : Math.round(v));
    } catch (e) { return cur + ' ' + Math.round(v).toLocaleString(); }
  }
  function icon(id, cls) { return '<svg class="icon' + (cls ? ' ' + cls : '') + '" aria-hidden="true"><use href="#' + id + '"/></svg>'; }

  var toastEl = $('[data-toast]'), toastTimer;
  function toast(msg) {
    if (!toastEl) { return; }
    toastEl.textContent = msg;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-show'); }, 3200);
  }

  /* =================================================================== HEADER */
  var header = $('[data-header]');
  function onScroll() { if (header) { header.classList.toggle('is-solid', window.scrollY > 40); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Highlight the nav link for the section in view.
  var navLinks = $$('[data-nav]');
  if ('IntersectionObserver' in window && navLinks.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) { return; }
        var id = entry.target.id === 'main' ? 'top' : entry.target.id;
        navLinks.forEach(function (a) { a.classList.toggle('is-current', a.getAttribute('href') === '#' + id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['explore', 'destinations', 'events', 'accommodation', 'transport', 'experiences', 'investment', 'about', 'contact']
      .forEach(function (id) { var el = document.getElementById(id); if (el) { spy.observe(el); } });
    var heroEl = $('[data-hero]');
    if (heroEl) {
      new IntersectionObserver(function (e) {
        if (e[0].isIntersecting) { navLinks.forEach(function (a) { a.classList.toggle('is-current', a.getAttribute('href') === '#top'); }); }
      }, { rootMargin: '-45% 0px -50% 0px' }).observe(heroEl);
    }
  }

  /* =================================================================== DRAWER */
  var burger = $('[data-burger]'), drawer = $('[data-drawer]');
  function setDrawer(open) {
    if (!burger || !drawer) { return; }
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    header.classList.toggle('menu-open', open);
    document.body.classList.toggle('no-scroll', open);
    $$('li', drawer).forEach(function (li, i) { li.style.transitionDelay = open ? (120 + i * 35) + 'ms' : '0ms'; });
    if (open) { var first = $('a', drawer); if (first) { setTimeout(function () { first.focus(); }, 200); } }
  }
  if (burger) { burger.addEventListener('click', function () { setDrawer(burger.getAttribute('aria-expanded') !== 'true'); }); }
  if (drawer) {
    drawer.addEventListener('click', function (e) { if (e.target.closest('a, button')) { setDrawer(false); } });
  }

  /* ================================================================= LANGUAGE */
  var lang = $('[data-lang]'), langBtn = $('[data-lang-btn]');
  function setLang(code) {
    var t = I18N[code] || I18N.en;
    $$('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (t[key]) { el.innerHTML = t[key]; }
    });
    document.documentElement.lang = code;
    $('[data-lang-label]').textContent = code.toUpperCase();
    $$('[data-set-lang]').forEach(function (b) { b.setAttribute('aria-checked', String(b.getAttribute('data-set-lang') === code)); });
    store('dt-lang', code);
  }
  if (lang && langBtn) {
    langBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = !lang.classList.contains('is-open');
      lang.classList.toggle('is-open', open);
      langBtn.setAttribute('aria-expanded', String(open));
    });
    $$('[data-set-lang]').forEach(function (b) {
      b.addEventListener('click', function () {
        setLang(b.getAttribute('data-set-lang'));
        lang.classList.remove('is-open');
        langBtn.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('click', function () { lang.classList.remove('is-open'); langBtn.setAttribute('aria-expanded', 'false'); });
    var saved = store('dt-lang');
    if (saved && I18N[saved] && saved !== 'en') { setLang(saved); }
  }

  /* ===================================================================== HERO */
  var hero = $('[data-hero]');
  if (hero) {
    var slides = $$('.hero__slide', hero);
    var dotsWrap = $('[data-hero-dots]', hero);
    var caption = $('[data-hero-caption]', hero);
    var pauseBtn = $('[data-hero-pause]', hero);
    var SLIDE_MS = 7000, current = 0, timer = null, paused = reduceMotion;
    hero.style.setProperty('--slide-ms', SLIDE_MS + 'ms');

    var dots = slides.map(function (s, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'hero__dot' + (i === 0 ? ' is-active' : '');
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-label', 'Slide ' + (i + 1) + ': ' + s.getAttribute('data-caption'));
      b.setAttribute('aria-selected', String(i === 0));
      b.addEventListener('click', function () { go(i); restart(); });
      dotsWrap.appendChild(b);
      return b;
    });

    function go(i) {
      current = (i + slides.length) % slides.length;
      slides.forEach(function (s, n) { s.classList.toggle('is-active', n === current); });
      dots.forEach(function (d, n) {
        d.classList.remove('is-active');
        d.setAttribute('aria-selected', String(n === current));
      });
      void dots[current].offsetWidth; // restart the progress animation
      dots[current].classList.add('is-active');
      caption.textContent = slides[current].getAttribute('data-caption');
      // Preload the next picture.
      var next = slides[(current + 1) % slides.length].querySelector('img');
      if (next && next.loading === 'lazy') { next.loading = 'eager'; }
    }
    function restart() {
      clearInterval(timer);
      if (!paused) { timer = setInterval(function () { go(current + 1); }, SLIDE_MS); }
    }
    function setPaused(p) {
      paused = p;
      hero.classList.toggle('is-paused', p);
      pauseBtn.setAttribute('aria-label', p ? 'Play slideshow' : 'Pause slideshow');
      pauseBtn.innerHTML = icon(p ? 'i-play' : 'i-pause');
      restart();
    }
    pauseBtn.addEventListener('click', function () { setPaused(!paused); });
    document.addEventListener('visibilitychange', function () { if (document.hidden) { clearInterval(timer); } else { restart(); } });
    setPaused(paused);
  }

  /* ================================================================== PLANNER */
  var planner = $('[data-planner]');
  if (planner) {
    var tabs = $$('[data-ptab]', planner);
    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        tabs.forEach(function (x) { x.setAttribute('aria-selected', String(x === t)); });
      });
    });
    var today = new Date().toISOString().slice(0, 10);
    $('#p-from').min = today; $('#p-to').min = today;
    $('#p-from').addEventListener('change', function () { $('#p-to').min = this.value; });
    planner.addEventListener('submit', function (e) {
      e.preventDefault();
      var tab = $('[aria-selected="true"]', planner).getAttribute('data-ptab');
      var target = { Trip: 'experiences', Event: 'events', Stay: 'accommodation', Transfer: 'transport', Tour: 'experiences' }[tab];
      document.getElementById(target).scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      toast('Showing ' + tab.toLowerCase() + ' options for ' + $('#p-where').value);
    });
  }

  /* ========================================================= EVENTS & STAYS */
  function renderEvents(filter) {
    var wrap = $('[data-events]');
    if (!wrap) { return; }
    var list = DATA.events.filter(function (e) { return filter === 'all' || e.cat === filter; });
    if (!list.length) { wrap.innerHTML = '<p class="empty">New events in this category are coming soon. <a href="#contact" style="font-weight:600;text-decoration:underline">Get notified</a>.</p>'; return; }
    wrap.innerHTML = list.map(function (e) {
      return '<article class="card event-card">' +
        '<div class="card__media"><img src="' + IMG + e.img + '" alt="" loading="lazy">' +
          '<div class="card__tags">' + e.tags.map(function (t, i) { return '<span class="badge ' + (i === 0 ? 'badge--gold' : 'badge--glass') + '">' + esc(t) + '</span>'; }).join('') + '</div>' +
          '<div class="event-date"><b>' + esc(e.when[0]) + '</b><span>' + esc(e.when[1]) + '</span></div></div>' +
        '<div class="card__body">' +
          (e.featured ? '<span class="badge badge--navy" style="width:fit-content">' + icon('i-star') + ' Featured</span>' : '') +
          '<h3 class="h-card">' + esc(e.title) + '</h3>' +
          '<div class="card__meta"><span>' + icon('i-pin') + esc(e.place) + '</span></div>' +
          '<div class="card__foot"><span class="hint">Stays · transport · tours</span>' +
          '<button type="button" class="btn btn--sm" data-open="booking" data-booking-item="Event travel: ' + esc(e.title) + '">Plan trip</button></div>' +
        '</div></article>';
    }).join('');
  }
  function renderStays(filter) {
    var wrap = $('[data-stays]');
    if (!wrap) { return; }
    var list = DATA.stays.filter(function (s) { return filter === 'all' || s.type === filter; });
    if (!list.length) { wrap.innerHTML = '<p class="empty">More properties of this type are being verified.</p>'; return; }
    wrap.innerHTML = list.map(function (s) {
      return '<article class="card">' +
        '<div class="card__media"><img src="' + IMG + s.img + '" alt="" loading="lazy"><div class="card__tags"><span class="badge badge--glass">' + esc(s.label) + '</span></div></div>' +
        '<div class="card__body">' +
          '<div class="card__meta"><span>' + icon('i-pin') + esc(s.place) + '</span><span style="color:var(--gold-500)">' + icon('i-star') + '<b style="color:var(--ink)">' + s.rating.toFixed(1) + '</b></span></div>' +
          '<h3 class="h-card">' + esc(s.name) + '</h3>' +
          '<div class="card__foot"><div class="price">' + money(s.price) + '<small>per night, from</small></div>' +
          '<button type="button" class="btn btn--sm btn--ghost" data-open="booking" data-booking-item="Stay: ' + esc(s.name) + '">Reserve</button></div>' +
        '</div></article>';
    }).join('');
  }
  function renderPackages() {
    var wrap = $('[data-packages]');
    if (!wrap) { return; }
    wrap.innerHTML = DATA.packages.map(function (p) {
      var monthly = Math.ceil((p.price * 0.75) / 6);
      return '<article class="card reveal">' +
        '<div class="card__media"><img src="' + IMG + p.img + '" alt="" loading="lazy"><div class="card__tags"><span class="badge badge--gold">' + esc(p.badge) + '</span><span class="badge badge--glass">' + icon('i-clock') + p.days + ' days</span></div></div>' +
        '<div class="card__body">' +
          '<h3 class="h-card">' + esc(p.name) + '</h3>' +
          '<div class="includes">' + p.includes.map(function (x) { return '<span>' + icon('i-check') + esc(x) + '</span>'; }).join('') + '</div>' +
          '<div class="card__foot"><div class="price">' + money(p.price) + '<small>per person, from</small>' +
            (p.instalments ? '<span class="price__alt">or ' + money(monthly) + '/mo after deposit</span>' : '') + '</div>' +
          '<button type="button" class="btn btn--sm btn--gold" data-open="booking" data-booking-item="Package: ' + esc(p.name) + '">Book</button></div>' +
        '</div></article>';
    }).join('');
  }
  function wireFilters(sel, render) {
    var group = $(sel);
    if (!group) { return; }
    group.addEventListener('click', function (e) {
      var b = e.target.closest('[data-filter]');
      if (!b) { return; }
      $$('[data-filter]', group).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      render(b.getAttribute('data-filter'));
    });
  }
  renderEvents('all'); renderStays('all'); renderPackages();
  wireFilters('[data-event-filters]', renderEvents);
  wireFilters('[data-stay-filters]', renderStays);

  /* =================================================================== QUOTE */
  var quote = $('[data-quote]');
  function updateQuote() {
    var f = quote.elements;
    var price = DATA.transferBase[f.airport.value] * parseFloat(f.vehicle.value) * parseFloat(f.way.value);
    $('[data-quote-out]').textContent = money(Math.round(price / 5) * 5);
  }
  if (quote) { quote.addEventListener('change', updateQuote); updateQuote(); }

  /* ============================================================ INSTALMENTS */
  var calc = $('[data-calc]');
  var calcCur = 'USD';
  function updateCalc() {
    var pkg = DATA.packages.filter(function (p) { return p.id === $('[data-calc-pkg]').value; })[0];
    var depPct = +$('[data-calc-dep]').value, months = +$('[data-calc-mo]').value;
    var deposit = pkg.price * depPct / 100, monthly = (pkg.price - deposit) / months;
    $('[data-calc-dep-out]').textContent = depPct + '%';
    $('[data-calc-mo-out]').textContent = months;
    $('[data-calc-total]').textContent = money(pkg.price, calcCur);
    $('[data-calc-deposit]').textContent = money(deposit, calcCur);
    $('[data-calc-monthly]').textContent = money(monthly, calcCur);
    var rows = '<tr><td>Deposit</td><td>Today</td><td>' + money(deposit, calcCur) + '</td></tr>';
    var d = new Date();
    for (var i = 1; i <= months; i++) {
      var due = new Date(d.getFullYear(), d.getMonth() + i, Math.min(d.getDate(), 28));
      rows += '<tr><td>Instalment ' + i + '</td><td>' + due.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) + '</td><td>' + money(monthly, calcCur) + '</td></tr>';
    }
    $('[data-calc-schedule]').innerHTML = rows;
    $('[data-calc-book]').setAttribute('data-booking-item', 'Package: ' + pkg.name);
  }
  if (calc) {
    $('[data-calc-pkg]').innerHTML = DATA.packages.filter(function (p) { return p.instalments; })
      .map(function (p) { return '<option value="' + p.id + '">' + esc(p.name) + ' (' + p.days + ' days)</option>'; }).join('');
    $$('input, select', calc).forEach(function (el) { el.addEventListener('input', updateCalc); });
    $('[data-currency]').addEventListener('click', function (e) {
      var b = e.target.closest('[data-cur]');
      if (!b) { return; }
      calcCur = b.getAttribute('data-cur');
      $$('[data-cur]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      updateCalc();
    });
    updateCalc();
  }

  /* ================================================================== MODALS */
  var lastFocus = null;
  function openModal(name, item) {
    var m = $('[data-modal="' + name + '"]');
    if (!m) { return; }
    lastFocus = document.activeElement;
    if (name === 'booking') { resetBooking(item); }
    m.classList.add('is-open');
    m.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    setTimeout(function () { var f = $('input:not([type=hidden]), select, button:not(.modal__close)', $('.modal__panel', m)); if (f) { f.focus(); } }, 60);
  }
  function closeModal(m) {
    m.classList.remove('is-open');
    m.setAttribute('aria-hidden', 'true');
    if (!$('.modal.is-open') && !(drawer && drawer.classList.contains('is-open'))) { document.body.classList.remove('no-scroll'); }
    if (lastFocus) { lastFocus.focus(); }
  }
  document.addEventListener('click', function (e) {
    var opener = e.target.closest('[data-open]');
    if (opener) {
      var name = opener.getAttribute('data-open');
      if (opener.tagName === 'A') { e.preventDefault(); }
      if (name === 'contact-organiser') { goContact('Organising an event'); return; }
      openModal(name, opener.getAttribute('data-booking-item'));
      return;
    }
    var typed = e.target.closest('[data-contact-type]');
    if (typed) { e.preventDefault(); goContact(typed.getAttribute('data-contact-type')); return; }
    if (e.target.closest('[data-close]')) { closeModal(e.target.closest('.modal')); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') { return; }
    var m = $('.modal.is-open');
    if (m) { closeModal(m); return; }
    if (drawer && drawer.classList.contains('is-open')) { setDrawer(false); burger.focus(); }
  });
  // Keep keyboard focus inside an open modal.
  document.addEventListener('keydown', function (e) {
    var m = $('.modal.is-open');
    if (!m || e.key !== 'Tab') { return; }
    var f = $$('a[href], button:not([hidden]), input, select, textarea', m).filter(function (x) { return x.offsetParent !== null; });
    if (!f.length) { return; }
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });

  function goContact(type) {
    var sel = $('[data-contact-select]');
    if (sel) { $$('option', sel).forEach(function (o) { if (o.textContent.indexOf(type) === 0) { sel.value = o.value; } }); }
    document.getElementById('contact').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  /* ================================================================= BOOKING */
  var bForm = $('[data-booking-form]');
  var step = 1;
  var itemSelect = $('[data-bk-item]');
  if (itemSelect) {
    var opts = ['Custom trip (we will plan it)', 'Airport transfer']
      .concat(DATA.packages.map(function (p) { return 'Package: ' + p.name; }))
      .concat(DATA.stays.map(function (s) { return 'Stay: ' + s.name; }))
      .concat(DATA.events.map(function (e) { return 'Event travel: ' + e.title; }));
    itemSelect.innerHTML = opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('');
  }
  function showStep(n) {
    step = n;
    $$('[data-step]', bForm).forEach(function (s) { s.classList.toggle('is-active', +s.getAttribute('data-step') === n); });
    $$('.modal__steps span').forEach(function (s, i) { s.classList.toggle('is-done', i < n); });
    var back = $('[data-bk-back]'), next = $('[data-bk-next]');
    back.hidden = n === 1 || n === 5;
    next.innerHTML = n === 4 ? 'Confirm booking ' + icon('i-check') : n === 5 ? 'Done' : 'Continue ' + icon('i-arrow');
    if (n === 4) { buildSummary(); }
  }
  function resetBooking(item) {
    if (!bForm) { return; }
    bForm.reset();
    if (item) {
      var match = $$('option', itemSelect).filter(function (o) { return o.textContent === item; })[0];
      if (match) { itemSelect.value = match.value; } else { itemSelect.insertAdjacentHTML('afterbegin', '<option selected>' + esc(item) + '</option>'); }
      if (item.indexOf('Package') === 0) { $('#bt4').checked = true; }
    }
    $('[data-bk-title]').textContent = item ? 'Book: ' + item.replace(/^(Package|Stay|Event travel): /, '') : 'Plan your trip';
    var today = new Date().toISOString().slice(0, 10);
    $('#bk-from').min = today; $('#bk-to').min = today;
    showStep(1);
  }
  function buildSummary() {
    var f = bForm.elements;
    var pkg = DATA.packages.filter(function (p) { return 'Package: ' + p.name === f.listing.value; })[0];
    var people = (+f.adults.value || 1) + (+f.children.value || 0);
    var total = pkg ? money(pkg.price * people, f.currency.value) : 'Quoted on confirmation';
    var rows = [
      ['Booking type', f.btype.value], ['Item', f.listing.value], ['Dates', f.from.value + ' → ' + f.to.value],
      ['Travellers', f.adults.value + ' adults, ' + f.children.value + ' children'],
      ['Payment', f.plan.value === 'instalments' ? 'Deposit + monthly instalments' : 'Pay in full'],
      ['Lead traveller', f.name.value + ' · ' + f.email.value]
    ];
    $('[data-bk-summary]').innerHTML = rows.map(function (r) { return '<div><span>' + r[0] + '</span><span style="text-align:right">' + esc(r[1]) + '</span></div>'; }).join('') +
      '<div class="total"><span>Estimated total</span><span>' + total + '</span></div>';
  }
  function validStep(n) {
    var ok = true;
    $$('input, select, textarea', $('[data-step="' + n + '"]', bForm)).forEach(function (el) {
      if (!el.checkValidity()) { if (ok) { el.reportValidity(); } ok = false; }
    });
    if (ok && n === 2 && bForm.elements.to.value < bForm.elements.from.value) {
      bForm.elements.to.setCustomValidity('Departure must be after arrival');
      bForm.elements.to.reportValidity();
      bForm.elements.to.setCustomValidity('');
      ok = false;
    }
    return ok;
  }
  if (bForm) {
    $('[data-bk-next]').addEventListener('click', function () {
      if (step === 5) { closeModal($('[data-modal="booking"]')); return; }
      if (!validStep(step)) { return; }
      if (step === 4) {
        var ref = 'DT-' + Math.random().toString(36).slice(2, 8).toUpperCase();
        $('[data-bk-ref]').textContent = ref;
        var history = [];
        try { history = JSON.parse(store('dt-bookings') || '[]'); } catch (e) { history = []; }
        history.push({ ref: ref, item: bForm.elements.listing.value, at: new Date().toISOString() });
        store('dt-bookings', JSON.stringify(history));
      }
      showStep(step + 1);
    });
    $('[data-bk-back]').addEventListener('click', function () { showStep(step - 1); });
    bForm.addEventListener('submit', function (e) { e.preventDefault(); });
  }

  /* =================================================================== FORMS */
  var login = $('[data-login-form]');
  if (login) {
    login.addEventListener('submit', function (e) {
      e.preventDefault();
      closeModal($('[data-modal="login"]'));
      toast('Signed in (preview). Account features connect to the booking API.');
    });
    $('[data-switch-register]').addEventListener('click', function (e) { e.preventDefault(); toast('Registration opens with the account API.'); });
  }
  var contact = $('[data-contact-form]');
  if (contact) {
    contact.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = $$('input, select, textarea', contact).filter(function (el) { return !el.checkValidity(); })[0];
      if (bad) { bad.reportValidity(); return; }
      contact.reset();
      toast('Thank you! Our team will reply within one business day.');
    });
  }
  var news = $('[data-news]');
  if (news) { news.addEventListener('submit', function (e) { e.preventDefault(); news.reset(); toast('Karibu! You are subscribed to travel news.'); }); }

  /* ================================================================== REVEAL */
  function observeReveal() {
    var els = $$('.reveal:not(.is-in)');
    if (!('IntersectionObserver' in window) || reduceMotion) { els.forEach(function (el) { el.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) { io.observe(el); });
  }
  observeReveal();

  var year = $('[data-year]');
  if (year) { year.textContent = new Date().getFullYear(); }
})();
