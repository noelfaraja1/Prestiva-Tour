import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarDays, Users } from 'lucide-react';
import PageHero from '../../components/common/PageHero.jsx';
import FilterBar, { SelectControl } from '../../components/forms/FilterBar.jsx';
import PropertyCard from '../../components/cards/PropertyCard.jsx';
import { CardSkeleton, DemoNotice, EmptyState } from '../../components/common/States.jsx';
import { catalogService } from '../../services/catalogService.js';
import { destinations, propertyTypes } from '../../data/catalog.js';
import useAsync from '../../hooks/useAsync.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { useApp } from '../../context/AppContext.jsx';
import { nightsBetween, todayISO } from '../../utils/format.js';

export default function AccommodationPage() {
  useDocumentTitle('Accommodation');
  const [params] = useSearchParams();
  const { money } = useApp();
  const [query, setQuery] = useState('');
  const [type, setType] = useState('All');
  const [location, setLocation] = useState(params.get('destination') ?? 'all');
  const [maxPrice, setMaxPrice] = useState(500);
  const [sort, setSort] = useState('recommended');
  const [from, setFrom] = useState(params.get('from') ?? '');
  const [to, setTo] = useState(params.get('to') ?? '');
  const [guests, setGuests] = useState(Number(params.get('guests') ?? 2));
  const { data, loading } = useAsync(() => catalogService.properties(), []);

  const list = useMemo(() => {
    if (!data) return [];
    const q = query.trim().toLowerCase();
    const out = data.filter((p) => (type === 'All' || p.type === type) && (location === 'all' || p.destination === location) && p.price <= maxPrice
      && p.rooms.some((r) => r.guests >= Math.min(guests, 5)) && (!q || `${p.name} ${p.location} ${p.amenities.join(' ')}`.toLowerCase().includes(q)));
    if (sort === 'price-asc') out.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') out.sort((a, b) => b.price - a.price);
    if (sort === 'rating') out.sort((a, b) => b.rating - a.rating);
    return out;
  }, [data, query, type, location, maxPrice, sort, guests]);

  const nights = nightsBetween(from, to);

  return (
    <>
      <PageHero image="/images/resort-deck.jpg" eyebrow="Accommodation marketplace" title="Hotels, resorts, lodges & homes"
        text="Compare verified places to stay across Tanzania, from Stone Town guest houses to crater-rim lodges." crumbs={[{ label: 'Accommodation' }]}>
        <div className="glass grid max-w-3xl gap-3 rounded-3xl p-3 sm:grid-cols-3">
          <label className="rounded-2xl bg-white/10 px-4 py-2.5"><span className="flex items-center gap-1.5 text-[11px] font-semibold tracking-widest text-white/70 uppercase"><CalendarDays className="size-3.5" />Check-in</span>
            <input type="date" min={todayISO()} value={from} onChange={(e) => setFrom(e.target.value)} className="w-full bg-transparent text-white outline-none [color-scheme:dark]" /></label>
          <label className="rounded-2xl bg-white/10 px-4 py-2.5"><span className="flex items-center gap-1.5 text-[11px] font-semibold tracking-widest text-white/70 uppercase"><CalendarDays className="size-3.5" />Check-out</span>
            <input type="date" min={from || todayISO()} value={to} onChange={(e) => setTo(e.target.value)} className="w-full bg-transparent text-white outline-none [color-scheme:dark]" /></label>
          <label className="rounded-2xl bg-white/10 px-4 py-2.5"><span className="flex items-center gap-1.5 text-[11px] font-semibold tracking-widest text-white/70 uppercase"><Users className="size-3.5" />Guests</span>
            <select value={guests} onChange={(e) => setGuests(Number(e.target.value))} className="w-full bg-transparent text-white outline-none">
              {[1, 2, 3, 4, 5, 6, 8, 10].map((g) => <option key={g} value={g} className="text-ink">{g} guest{g > 1 ? 's' : ''}</option>)}
            </select></label>
        </div>
      </PageHero>

      <section className="section pt-0">
        <div className="container-x">
          <FilterBar query={query} onQuery={setQuery} placeholder="Search by name, area or amenity…" chips={['All', ...propertyTypes]} active={type} onChip={setType} count={loading ? null : list.length}>
            <SelectControl label="Location" value={location} onChange={setLocation} options={[{ value: 'all', label: 'All locations' }, ...destinations.map((d) => ({ value: d.slug, label: d.name }))]} />
            <SelectControl label="Sort" value={sort} onChange={setSort} options={[{ value: 'recommended', label: 'Recommended' }, { value: 'price-asc', label: 'Price: low to high' }, { value: 'price-desc', label: 'Price: high to low' }, { value: 'rating', label: 'Top rated' }]} />
          </FilterBar>

          <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
            <aside className="space-y-6 lg:sticky lg:top-56 lg:self-start">
              <div className="card p-5">
                <label htmlFor="price" className="label">Max price per night</label>
                <input id="price" type="range" min="50" max="500" step="10" value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="w-full accent-gold" />
                <div className="flex justify-between text-sm text-slate-muted"><span>{money(50)}</span><b className="text-navy">{money(maxPrice)}</b></div>
              </div>
              <div className="card p-5 text-sm">
                <p className="label">Your stay</p>
                <p className="text-slate-muted">{nights ? `${nights} night${nights > 1 ? 's' : ''}` : 'Add dates to see totals'} · {guests} guest{guests > 1 ? 's' : ''}</p>
              </div>
            </aside>
            <div>
              {loading ? <CardSkeleton count={6} className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3" /> : (
                <motion.div layout className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  <AnimatePresence mode="popLayout">
                    {list.map((p) => <motion.div key={p.slug} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><PropertyCard property={p} /></motion.div>)}
                  </AnimatePresence>
                  {list.length === 0 && <EmptyState title="No stays match" text="Increase your budget or choose another location." action={<button onClick={() => { setType('All'); setLocation('all'); setMaxPrice(500); setQuery(''); }} className="btn btn-navy">Reset filters</button>} />}
                </motion.div>
              )}
              <DemoNotice className="mt-8">Properties, prices and ratings are demonstration data for the prototype.</DemoNotice>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
