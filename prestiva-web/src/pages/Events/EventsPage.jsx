import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarDays, MapPin, ArrowRight, Megaphone } from 'lucide-react';
import PageHero from '../../components/common/PageHero.jsx';
import FilterBar, { SelectControl } from '../../components/forms/FilterBar.jsx';
import EventCard from '../../components/cards/EventCard.jsx';
import { CardSkeleton, DemoNotice, EmptyState } from '../../components/common/States.jsx';
import { catalogService } from '../../services/catalogService.js';
import { eventCategories } from '../../data/catalog.js';
import useAsync from '../../hooks/useAsync.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';

export default function EventsPage() {
  useDocumentTitle('Events Marketplace');
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('All');
  const [city, setCity] = useState('All cities');
  const [when, setWhen] = useState('any');
  const { data, loading } = useAsync(() => catalogService.events(), []);

  const cities = useMemo(() => ['All cities', ...new Set((data ?? []).flatMap((e) => e.city.split(' · ').map((c) => c.split(',')[0])))], [data]);
  const list = useMemo(() => {
    if (!data) return [];
    const q = query.trim().toLowerCase();
    return data
      .filter((e) => cat === 'All' || e.category === cat)
      .filter((e) => city === 'All cities' || e.city.includes(city))
      .filter((e) => when === 'any' || e.date.startsWith(when))
      .filter((e) => !q || `${e.name} ${e.city} ${e.category} ${e.summary}`.toLowerCase().includes(q))
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [data, query, cat, city, when]);

  const featured = data?.find((e) => e.featured);

  return (
    <>
      <PageHero image="/images/hero-stadium.jpg" eyebrow="Events marketplace" title="Experience world-class events in Tanzania"
        text="Football, pageants, fashion, conferences, exhibitions, marathons and entertainment, with travel built around every date." crumbs={[{ label: 'Events' }]} />

      <section className="section pt-0">
        <div className="container-x">
          <FilterBar query={query} onQuery={setQuery} placeholder="Search events, cities or venues…" chips={['All', ...eventCategories]} active={cat} onChip={setCat} count={loading ? null : list.length}>
            <SelectControl label="City" value={city} onChange={setCity} options={cities} />
            <SelectControl label="When" value={when} onChange={setWhen} options={[{ value: 'any', label: 'Any date' }, { value: '2026', label: '2026' }, { value: '2027', label: '2027' }]} />
          </FilterBar>

          {featured && cat === 'All' && !query && (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="relative mb-10 grid overflow-hidden rounded-4xl bg-navy-950 text-white lg:grid-cols-2">
              <img src={featured.image} alt="" className="h-64 w-full object-cover lg:h-full" />
              <div className="p-8 sm:p-10">
                <span className="badge bg-gold text-navy">Featured · Illustrative</span>
                <h2 className="mt-4 text-3xl font-bold text-white">{featured.name}</h2>
                <p className="mt-3 text-white/75">{featured.summary}</p>
                <div className="mt-5 flex flex-wrap gap-5 text-sm text-white/80">
                  <span className="flex items-center gap-2"><CalendarDays className="size-4 text-gold" />{featured.dateLabel}</span>
                  <span className="flex items-center gap-2"><MapPin className="size-4 text-gold" />{featured.city}</span>
                </div>
                <Link to={`/events/${featured.slug}`} className="btn btn-gold mt-7">View travel options <ArrowRight className="size-4" /></Link>
              </div>
            </motion.div>
          )}

          {loading ? <CardSkeleton count={6} /> : (
            <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {list.map((e) => (
                  <motion.div key={e.slug} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }}><EventCard event={e} /></motion.div>
                ))}
              </AnimatePresence>
              {list.length === 0 && <EmptyState title="No events match these filters" text="Try another category, city or date range." action={<button onClick={() => { setCat('All'); setCity('All cities'); setWhen('any'); setQuery(''); }} className="btn btn-navy">Clear filters</button>} />}
            </motion.div>
          )}

          <DemoNotice className="mt-10">All listings are illustrative. Prestiva arranges travel around events and is not affiliated with, or authorised to sell tickets for, CAF, the Miss World Organization or other organisers. Ticket links point to official channels once confirmed.</DemoNotice>

          <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-4xl border border-line bg-mist p-8 sm:flex-row sm:items-center">
            <div className="flex gap-4"><span className="grid size-12 flex-none place-items-center rounded-2xl bg-navy text-gold"><Megaphone className="size-5" /></span>
              <div><h3 className="text-xl font-bold">Organising an event in Tanzania?</h3><p className="text-slate-muted">List it on Prestiva and reach travellers planning their trip.</p></div></div>
            <Link to="/business?type=Events" className="btn btn-navy">List your event</Link>
          </div>
        </div>
      </section>
    </>
  );
}
