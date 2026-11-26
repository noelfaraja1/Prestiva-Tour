import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Wand2, ArrowRight } from 'lucide-react';
import PageHero from '../../components/common/PageHero.jsx';
import FilterBar, { SelectControl } from '../../components/forms/FilterBar.jsx';
import ExperienceCard from '../../components/cards/ExperienceCard.jsx';
import Icon, { CATEGORY_ICONS } from '../../components/common/Icon.jsx';
import { CardSkeleton, EmptyState } from '../../components/common/States.jsx';
import { catalogService } from '../../services/catalogService.js';
import { experienceCategories } from '../../data/catalog.js';
import useAsync from '../../hooks/useAsync.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { useApp } from '../../context/AppContext.jsx';
import { cx } from '../../utils/format.js';

const DURATIONS = [
  { value: 'any', label: 'Any duration' },
  { value: 'short', label: 'Up to 1 day' },
  { value: 'multi', label: 'Multi-day' },
];

export default function ExperiencesPage() {
  useDocumentTitle('Experiences & Tours');
  const { money } = useApp();
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('All');
  const [duration, setDuration] = useState('any');
  const [budget, setBudget] = useState(3000);
  const { data, loading } = useAsync(() => catalogService.experiences(), []);

  const list = useMemo(() => (data ?? []).filter((x) => (cat === 'All' || x.category === cat)
    && (duration === 'any' || (duration === 'short' ? x.duration <= 1 : x.duration > 1)) && x.price <= budget
    && (!query || `${x.name} ${x.location} ${x.includes.join(' ')}`.toLowerCase().includes(query.toLowerCase()))), [data, cat, duration, budget, query]);

  return (
    <>
      <PageHero image="/images/tarangire-elephants.jpg" eyebrow="Experiences & tours" title="Unforgettable moments, expertly guided"
        text="Safaris, cultural encounters, adventures, beaches, city tours and excursions, led by licensed local guides." crumbs={[{ label: 'Experiences' }]} />

      <section className="section pt-0">
        <div className="container-x">
          <FilterBar query={query} onQuery={setQuery} placeholder="Search safaris, climbs, tours…" chips={['All', ...experienceCategories]} active={cat} onChip={setCat} count={loading ? null : list.length}>
            <SelectControl label="Duration" value={duration} onChange={setDuration} options={DURATIONS} />
            <label className="flex h-12 items-center gap-3 rounded-2xl border border-line px-4 text-sm">
              <span className="whitespace-nowrap text-slate-muted">Max {money(budget)}</span>
              <input type="range" min="50" max="3000" step="50" value={budget} onChange={(e) => setBudget(Number(e.target.value))} className="w-28 accent-gold" aria-label="Maximum price" />
            </label>
          </FilterBar>

          <div className="mb-10 grid grid-cols-3 gap-3 sm:grid-cols-6">
            {experienceCategories.map((c) => (
              <button key={c} onClick={() => setCat(cat === c ? 'All' : c)} aria-pressed={cat === c}
                className={cx('flex flex-col items-center gap-2 rounded-2xl border p-4 text-sm font-semibold transition', cat === c ? 'border-gold bg-gold-50 text-navy' : 'border-line text-slate-muted hover:border-navy hover:text-navy')}>
                <Icon name={CATEGORY_ICONS[c]} className="size-6" />{c}
              </button>
            ))}
          </div>

          {loading ? <CardSkeleton count={6} /> : (
            <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {list.map((x) => <motion.div key={x.slug} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><ExperienceCard experience={x} /></motion.div>)}
              </AnimatePresence>
              {list.length === 0 && <EmptyState title="No experiences match" text="Raise your budget or pick another category." action={<button onClick={() => { setCat('All'); setDuration('any'); setBudget(3000); setQuery(''); }} className="btn btn-navy">Reset filters</button>} />}
            </motion.div>
          )}

          <div className="mt-14 grid items-center gap-6 overflow-hidden rounded-4xl bg-gradient-to-br from-navy to-royal p-8 text-white sm:p-12 lg:grid-cols-[1fr_auto]">
            <div className="flex gap-5">
              <span className="grid size-14 flex-none place-items-center rounded-2xl bg-gold text-navy"><Wand2 className="size-6" /></span>
              <div><h2 className="text-2xl font-bold text-white sm:text-3xl">Want something made for you?</h2>
                <p className="mt-2 max-w-xl text-white/75">Combine experiences with stays and transport in the package builder, with live pricing and instalment options.</p></div>
            </div>
            <Link to="/packages#builder" className="btn btn-gold btn-lg">Customise a package <ArrowRight className="size-4" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
