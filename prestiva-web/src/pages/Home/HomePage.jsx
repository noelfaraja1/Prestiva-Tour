import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, CheckCircle2, Sparkles, Plane, Send, TrendingUp, FileText, UserPlus } from 'lucide-react';
import Hero from './Hero.jsx';
import SectionHeading from '../../components/common/SectionHeading.jsx';
import Icon, { CATEGORY_ICONS } from '../../components/common/Icon.jsx';
import TanzaniaMap from '../../components/common/TanzaniaMap.jsx';
import { Reveal, Stagger, staggerItem, Counter } from '../../components/common/Reveal.jsx';
import DestinationCard from '../../components/cards/DestinationCard.jsx';
import EventCard from '../../components/cards/EventCard.jsx';
import PropertyCard from '../../components/cards/PropertyCard.jsx';
import PackageCard from '../../components/cards/PackageCard.jsx';
import InvestmentCard from '../../components/cards/InvestmentCard.jsx';
import NewsletterForm from '../../components/forms/NewsletterForm.jsx';
import { DemoNotice } from '../../components/common/States.jsx';
import { destinations, events, eventCategories, properties, propertyTypes, transportServices, packages, airports, vehicleClasses } from '../../data/catalog.js';
import { services, stats, whyPrestiva, partnerCategories, investments, investmentCategories } from '../../data/business.js';
import { useApp } from '../../context/AppContext.jsx';
import { useBooking } from '../../context/BookingContext.jsx';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { cx } from '../../utils/format.js';

export default function HomePage() {
  useDocumentTitle('');
  return (
    <>
      <Hero />
      <div className="h-24 sm:h-20" aria-hidden="true" />
      <Services />
      <StatsBand />
      <ExploreTanzania />
      <UpcomingEvents />
      <AccommodationShowcase />
      <TransportSection />
      <FeaturedPackages />
      <InvestmentSection />
      <WhyPrestiva />
      <Partnerships />
      <Newsletter />
    </>
  );
}

/* ---------------------------------------------------------------- B. Services */
function Services() {
  return (
    <section className="section" id="services">
      <div className="container-x">
        <SectionHeading eyebrow="Discover our services" title="One ecosystem for travel, events and opportunity"
          intro="Six connected services, one account. Plan a safari, attend an event, book a fleet or explore an investment, all with Prestiva." />
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.div key={s.key} variants={staggerItem}>
              <Link to={s.to} className="group relative block h-full min-h-[340px] overflow-hidden rounded-3xl bg-navy p-7 text-white">
                <img src={s.image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover opacity-40 transition duration-700 group-hover:scale-110 group-hover:opacity-30" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/70 to-navy-950/10" />
                <div className="relative flex h-full flex-col">
                  <div className="flex items-start justify-between">
                    <span className="grid size-14 place-items-center rounded-2xl bg-gold text-navy shadow-glow transition duration-500 group-hover:rotate-[-8deg]"><Icon name={s.icon} className="size-6" /></span>
                    <span className="font-display text-5xl font-bold text-white/10">0{i + 1}</span>
                  </div>
                  <div className="mt-auto pt-16">
                    <h3 className="text-2xl font-bold text-white">{s.title}</h3>
                    <p className="mt-2 text-sm text-white/75">{s.text}</p>
                    <span className="mt-5 inline-flex items-center gap-2 font-display text-sm font-semibold text-gold-200">
                      Explore <ArrowRight className="size-4 transition group-hover:translate-x-1.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Stats + marquee */
function StatsBand() {
  const names = destinations.map((d) => d.name);
  return (
    <section className="relative overflow-hidden bg-navy-950 py-14 text-white">
      <div className="container-x grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Reveal key={s.label} className="border-l-2 border-gold/60 pl-5">
            <p className="font-display text-4xl font-bold text-white sm:text-5xl"><Counter to={s.value} suffix={s.suffix} /></p>
            <p className="mt-2 text-sm text-white/65">{s.label}</p>
          </Reveal>
        ))}
      </div>
      <div className="mt-12 flex overflow-hidden border-y border-white/10 py-4 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]" aria-hidden="true">
        <div className="flex shrink-0 animate-marquee gap-10 pr-10">
          {[...names, ...names].map((n, i) => (
            <span key={i} className="flex items-center gap-10 font-display text-xl font-semibold whitespace-nowrap text-white/40">{n}<Sparkles className="size-4 text-gold" /></span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- C. Explore Tanzania */
function ExploreTanzania() {
  const [active, setActive] = useState('serengeti');
  const current = destinations.find((d) => d.slug === active);
  return (
    <section className="section bg-mist" id="explore">
      <div className="container-x">
        <SectionHeading eyebrow="Explore Tanzania" title="From the Serengeti to the spice islands"
          intro="Tap a pin to preview a destination, or browse the collection below."
          action={<Link to="/explore" className="btn btn-outline">All destinations <ArrowRight className="size-4" /></Link>} />

        <div className="grid items-stretch gap-6 lg:grid-cols-[1.1fr_1fr]">
          <Reveal className="relative overflow-hidden rounded-4xl bg-navy-950 p-6 sm:p-10">
            <div className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-royal/40 blur-3xl" />
            <p className="relative text-xs font-semibold tracking-[0.2em] text-gold-200 uppercase">Interactive map</p>
            <TanzaniaMap points={destinations} active={active} onSelect={setActive} className="relative mt-4" />
          </Reveal>
          <AnimatePresence mode="wait">
            <motion.div key={current.slug} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}
              className="flex flex-col overflow-hidden rounded-4xl bg-white shadow-soft">
              <div className="relative h-64 sm:h-72">
                <img src={current.image} alt={current.name} className="size-full object-cover" />
                <span className="absolute top-5 left-5 badge bg-white/90 text-navy"><Icon name={CATEGORY_ICONS[current.category]} className="size-3.5" />{current.category}</span>
              </div>
              <div className="flex flex-1 flex-col p-7">
                <p className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">{current.region}</p>
                <h3 className="mt-2 text-3xl font-bold">{current.name}</h3>
                <p className="mt-3 text-slate-muted">{current.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">{current.highlights.map((h) => <span key={h} className="rounded-full bg-mist px-3 py-1.5 text-xs font-medium text-navy">{h}</span>)}</div>
                <p className="mt-4 text-sm text-slate-muted"><b className="text-navy">Best time:</b> {current.bestTime}</p>
                <Link to={`/explore/${current.slug}`} className="btn btn-navy mt-auto self-start">Discover {current.name.split(' ')[0]} <ArrowRight className="size-4" /></Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <Stagger className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((d, i) => (
            <motion.div key={d.slug} variants={staggerItem} className={cx(i === 0 && 'lg:col-span-2 lg:row-span-2')}>
              <DestinationCard destination={d} tall={i === 0} className="h-full" />
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- D. Upcoming events */
function UpcomingEvents() {
  const [cat, setCat] = useState('All');
  const list = useMemo(() => events.filter((e) => cat === 'All' || e.category === cat).slice(0, 6), [cat]);
  return (
    <section className="section" id="events">
      <div className="container-x">
        <SectionHeading eyebrow="Upcoming events" title="World-class events, all year round"
          intro="Sport, fashion, pageants, conferences and festivals, with stays, transfers and tours planned around them."
          action={<Link to="/events" className="btn btn-outline">Events marketplace <ArrowRight className="size-4" /></Link>} />
        <div className="no-scrollbar -mx-4 mb-8 flex gap-2 overflow-x-auto px-4" role="group" aria-label="Filter events by category">
          {['All', ...eventCategories].map((c) => (
            <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={cx('chip', cat === c && 'chip-active')}>
              {c !== 'All' && <Icon name={CATEGORY_ICONS[c]} className="size-4" />}{c}
            </button>
          ))}
        </div>
        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((e) => (
              <motion.div key={e.slug} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.3 }}>
                <EventCard event={e} />
              </motion.div>
            ))}
          </AnimatePresence>
          {list.length === 0 && (
            <p className="col-span-full rounded-3xl border border-dashed border-line p-10 text-center text-slate-muted">New {cat.toLowerCase()} events are being added. <Link to="/contact" className="font-semibold text-royal underline">Get notified</Link>.</p>
          )}
        </motion.div>
        <DemoNotice className="mt-8">Event listings are illustrative. AFCON 2027 and Miss World references describe travel planning only. Prestiva is not affiliated with, or authorised to sell tickets for, CAF, the Miss World Organization or other organisers.</DemoNotice>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- E. Accommodation */
function AccommodationShowcase() {
  const [type, setType] = useState('All');
  const list = properties.filter((p) => type === 'All' || p.type === type);
  const scroll = (dir) => document.getElementById('stay-rail')?.scrollBy({ left: dir * 360, behavior: 'smooth' });
  return (
    <section className="section bg-mist" id="accommodation">
      <div className="container-x">
        <SectionHeading eyebrow="Accommodation" title="Stay somewhere extraordinary"
          intro="Luxury hotels, beach resorts, safari lodges, apartments and guest houses, each reviewed before listing."
          action={
            <div className="flex gap-2">
              <button onClick={() => scroll(-1)} className="grid size-11 place-items-center rounded-full border border-line bg-white hover:border-navy" aria-label="Previous"><ChevronLeft className="size-5" /></button>
              <button onClick={() => scroll(1)} className="grid size-11 place-items-center rounded-full border border-line bg-white hover:border-navy" aria-label="Next"><ChevronRight className="size-5" /></button>
              <Link to="/accommodation" className="btn btn-navy">All stays</Link>
            </div>
          } />
        <div className="no-scrollbar -mx-4 mb-6 flex gap-2 overflow-x-auto px-4">
          {['All', ...propertyTypes].map((t) => <button key={t} onClick={() => setType(t)} aria-pressed={type === t} className={cx('chip', type === t && 'chip-active')}>{t}</button>)}
        </div>
        <div id="stay-rail" className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4">
          {list.map((p) => <div key={p.slug} className="w-[85%] flex-none snap-start sm:w-[46%] lg:w-[31.5%]"><PropertyCard property={p} /></div>)}
        </div>
        <p className="mt-2 text-xs text-slate-muted">Properties, prices and ratings are demonstration data.</p>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- F. Transport */
function TransportSection() {
  const { money } = useApp();
  const { openBooking } = useBooking();
  const [airport, setAirport] = useState('DAR');
  const [vehicle, setVehicle] = useState('saloon');
  const [ret, setRet] = useState(false);
  const base = airports.find((a) => a.code === airport).base;
  const v = vehicleClasses.find((x) => x.id === vehicle);
  const price = Math.round((base * v.factor * (ret ? 1.85 : 1)) / 5) * 5;

  return (
    <section className="section" id="transport">
      <div className="container-x">
        <SectionHeading eyebrow="Transportation & mobility" title="Seamless from touchdown to take-off"
          intro="Licensed operators, professional drivers and fixed prices, by road, rail, sea and air."
          action={<Link to="/transport" className="btn btn-outline">Transport services <ArrowRight className="size-4" /></Link>} />
        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {transportServices.map((t) => (
              <motion.div key={t.slug} variants={staggerItem}>
                <Link to={`/transport?service=${t.slug}`} className="group relative flex h-full min-h-52 flex-col justify-end overflow-hidden rounded-3xl p-5 text-white">
                  <img src={t.image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/45 to-navy-950/10" />
                  <span className="absolute top-4 left-4 grid size-11 place-items-center rounded-xl bg-white/15 backdrop-blur-md"><Icon name={t.icon} className="size-5" /></span>
                  <div className="relative">
                    <h3 className="text-lg font-semibold text-white">{t.name}</h3>
                    <p className="mt-1 text-xs text-white/70">From {money(t.from)}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </Stagger>
          <Reveal className="relative overflow-hidden rounded-4xl bg-navy p-7 text-white shadow-lift">
            <Plane className="absolute -top-6 -right-6 size-40 rotate-12 text-white/5" />
            <p className="eyebrow">Instant estimate</p>
            <h3 className="mt-3 text-2xl font-bold text-white">Airport transfer quote</h3>
            <div className="mt-6 grid gap-4">
              <label className="block"><span className="mb-1.5 block text-sm text-white/70">Arriving at</span>
                <select value={airport} onChange={(e) => setAirport(e.target.value)} className="input border-white/15 bg-white/5 text-white">
                  {airports.map((a) => <option key={a.code} value={a.code} className="text-ink">{a.name}</option>)}
                </select></label>
              <div>
                <span className="mb-1.5 block text-sm text-white/70">Vehicle</span>
                <div className="grid grid-cols-2 gap-2">
                  {vehicleClasses.map((c) => (
                    <button key={c.id} onClick={() => setVehicle(c.id)} aria-pressed={vehicle === c.id}
                      className={cx('rounded-xl border px-3 py-2.5 text-left text-sm transition', vehicle === c.id ? 'border-gold bg-gold/15' : 'border-white/15 hover:border-white/40')}>
                      <b className="block font-display">{c.name}</b><span className="text-xs text-white/60">up to {c.seats} guests</span>
                    </button>
                  ))}
                </div>
              </div>
              <label className="flex cursor-pointer items-center justify-between rounded-xl border border-white/15 px-4 py-3 text-sm">
                Return journey
                <input type="checkbox" checked={ret} onChange={(e) => setRet(e.target.checked)} className="size-5 accent-gold" />
              </label>
            </div>
            <div className="mt-6 flex items-end justify-between border-t border-white/10 pt-5">
              <div><p className="text-xs text-white/60">Indicative fixed price</p>
                <motion.p key={price} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="font-display text-4xl font-bold text-gold">{money(price)}</motion.p></div>
              <button onClick={() => openBooking({ title: `Airport transfer: ${airport} (${v.name}${ret ? ', return' : ''})`, type: 'Transport', price, unit: 'trip', instalments: false, image: '/images/plane-wing.jpg' })} className="btn btn-gold">Request</button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- G. Packages */
function FeaturedPackages() {
  return (
    <section className="section bg-mist" id="packages">
      <div className="container-x">
        <SectionHeading eyebrow="Featured travel packages" title="Curated journeys, one simple booking"
          intro="Stays, transport, activities and support bundled at one price. Eligible packages can be paid in instalments."
          action={<Link to="/packages" className="btn btn-outline">Compare & customise <ArrowRight className="size-4" /></Link>} />
        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {packages.map((p) => <motion.div key={p.slug} variants={staggerItem}><PackageCard pkg={p} /></motion.div>)}
        </Stagger>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- H. Investment */
function InvestmentSection() {
  const navigate = useNavigate();
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 py-20 text-white sm:py-28" id="investment">
      <img src="/images/dar-aerial.jpg" alt="" aria-hidden="true" className="absolute inset-0 -z-20 size-full object-cover opacity-20" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgb(212_175_55/0.22),transparent_55%)]" />
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <Reveal>
            <span className="eyebrow">Investment opportunities</span>
            <h2 className="mt-4 text-4xl leading-tight font-bold text-white sm:text-5xl">Invest in Tanzania. <span className="text-gold">Discover Opportunities.</span> Build the Future.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg text-white/70">Tourism, hospitality, real estate, strategic partnerships and infrastructure, presented with clear information and a direct line to our investment team.</p>
            <div className="mt-6 flex flex-wrap gap-2">{investmentCategories.map((c) => <span key={c} className="rounded-full border border-white/20 px-4 py-2 text-sm">{c}</span>)}</div>
          </Reveal>
        </div>
        <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
          {investments.slice(0, 3).map((p) => (
            <motion.div key={p.id} variants={staggerItem}><InvestmentCard project={p} dark onInquire={() => navigate('/investment#proposal')} /></motion.div>
          ))}
        </Stagger>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/investment" className="btn btn-gold btn-lg"><TrendingUp className="size-4" />Explore opportunities</Link>
          <Link to="/register?type=investor" className="btn btn-glass btn-lg"><UserPlus className="size-4" />Become an investor</Link>
          <Link to="/investment#proposal" className="btn btn-glass btn-lg"><FileText className="size-4" />Submit an investment proposal</Link>
        </div>
        <p className="mt-6 text-xs text-white/50">All opportunities shown are illustrative concepts, not verified offers or solicitations. Verified projects will be labelled after due diligence.</p>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- I. Why Prestiva */
function WhyPrestiva() {
  return (
    <section className="section">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="grid grid-cols-2 gap-4">
            <img src="/images/giraffe.jpg" alt="Giraffe at sunset" loading="lazy" className="row-span-2 h-full rounded-4xl object-cover" />
            <img src="/images/hotel-room.jpg" alt="Hotel room with garden view" loading="lazy" className="aspect-square rounded-4xl object-cover" />
            <img src="/images/conference.jpg" alt="Conference audience" loading="lazy" className="aspect-square rounded-4xl object-cover" />
          </div>
          <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity }} className="absolute -bottom-6 left-6 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-lift">
            <span className="grid size-12 place-items-center rounded-xl bg-forest-50 text-forest"><CheckCircle2 className="size-6" /></span>
            <span><b className="block font-display text-navy">Confirmed before you pay</b><span className="text-sm text-slate-muted">Partners accept first</span></span>
          </motion.div>
        </Reveal>
        <div>
          <SectionHeading eyebrow="Why choose Prestiva?" title="Built for travellers, partners and investors" className="!mb-8" />
          <Stagger className="grid gap-4 sm:grid-cols-2">
            {whyPrestiva.map((w) => (
              <motion.div key={w.title} variants={staggerItem} className="rounded-2xl border border-line p-5 transition hover:border-gold/60 hover:shadow-soft">
                <span className="grid size-11 place-items-center rounded-xl bg-navy text-gold"><Icon name={w.icon} className="size-5" /></span>
                <h3 className="mt-4 font-semibold">{w.title}</h3>
                <p className="mt-1 text-sm text-slate-muted">{w.text}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- J. Partnerships */
function Partnerships() {
  return (
    <section className="section bg-mist">
      <div className="container-x">
        <SectionHeading center eyebrow="Business partnerships" title="Grow with the Prestiva network"
          intro="We are building partnerships across the visitor economy. These are the partner types we work with." />
        <Stagger className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {partnerCategories.map((p) => (
            <motion.div key={p.name} variants={staggerItem} className="group flex flex-col items-center rounded-3xl bg-white p-6 text-center shadow-soft transition hover:-translate-y-1 hover:shadow-lift">
              <span className="grid size-14 place-items-center rounded-2xl bg-mist text-royal transition group-hover:bg-gold group-hover:text-navy"><Icon name={p.icon} className="size-6" /></span>
              <p className="mt-4 font-display font-semibold text-navy">{p.name}</p>
            </motion.div>
          ))}
        </Stagger>
        <Reveal className="mt-10 flex flex-col items-center gap-4 rounded-4xl bg-gradient-to-r from-navy to-royal p-8 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <div><h3 className="text-2xl font-bold text-white">Become a partner</h3><p className="mt-1 text-white/70">List your hotel, fleet, tours or events and reach international travellers.</p></div>
          <Link to="/business" className="btn btn-gold btn-lg">Register your business <ArrowUpRight className="size-4" /></Link>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- K. Newsletter */
function Newsletter() {
  return (
    <section className="relative isolate overflow-hidden py-20 sm:py-28">
      <img src="/images/hero-zanzibar.jpg" alt="" aria-hidden="true" className="absolute inset-0 -z-20 size-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/95 via-navy/85 to-navy/60" />
      <div className="container-x grid items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <span className="eyebrow">Newsletter</span>
          <h2 className="mt-4 text-4xl font-bold text-white sm:text-5xl">Be first to know</h2>
          <p className="mt-4 max-w-lg text-lg text-white/75">Travel updates, upcoming events, special offers and investment opportunities, monthly and in your inbox.</p>
          <p className="mt-6 flex items-center gap-2 text-sm text-white/60"><Send className="size-4 text-gold" />Join travellers, partners and investors following Tanzania’s growth.</p>
        </Reveal>
        <Reveal delay={0.1} className="glass rounded-4xl p-6 sm:p-8"><NewsletterForm /></Reveal>
      </div>
    </section>
  );
}
