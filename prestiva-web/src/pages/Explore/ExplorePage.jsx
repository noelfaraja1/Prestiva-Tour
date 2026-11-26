import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import PageHero from '../../components/common/PageHero.jsx';
import FilterBar, { SelectControl } from '../../components/forms/FilterBar.jsx';
import DestinationCard from '../../components/cards/DestinationCard.jsx';
import ExperienceCard from '../../components/cards/ExperienceCard.jsx';
import SectionHeading from '../../components/common/SectionHeading.jsx';
import Icon, { CATEGORY_ICONS } from '../../components/common/Icon.jsx';
import { CardSkeleton, EmptyState } from '../../components/common/States.jsx';
import TanzaniaMap from '../../components/common/TanzaniaMap.jsx';
import { catalogService } from '../../services/catalogService.js';
import { experiences } from '../../data/catalog.js';
import useAsync from '../../hooks/useAsync.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';

const CATEGORIES = ['All', 'Wildlife', 'Mountains', 'Beaches', 'Cities'];
const ATTRACTIONS = [
  { icon: 'Binoculars', title: 'The Great Migration', text: 'Over a million wildebeest move through the Serengeti ecosystem each year.' },
  { icon: 'Mountain', title: 'Uhuru Peak', text: 'Stand on the highest point in Africa at 5,895 m.' },
  { icon: 'Landmark', title: 'Stone Town', text: 'A UNESCO World Heritage Swahili trading town.' },
  { icon: 'Waves', title: 'Mnemba Atoll', text: 'Coral reefs, turtles and dolphins off Zanzibar.' },
];

export default function ExplorePage() {
  useDocumentTitle('Explore Tanzania');
  const [params] = useSearchParams();
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('All');
  const [sort, setSort] = useState('featured');
  const [active, setActive] = useState(params.get('destination') ?? 'serengeti');
  const { data, loading } = useAsync(() => catalogService.destinations(), []);

  const list = useMemo(() => {
    if (!data) return [];
    const q = query.trim().toLowerCase();
    const out = data.filter((d) => (cat === 'All' || d.category === cat) && (!q || `${d.name} ${d.region} ${d.summary} ${d.highlights.join(' ')}`.toLowerCase().includes(q)));
    if (sort === 'price') out.sort((a, b) => a.fromPrice - b.fromPrice);
    if (sort === 'name') out.sort((a, b) => a.name.localeCompare(b.name));
    return out;
  }, [data, query, cat, sort]);

  return (
    <>
      <PageHero image="/images/tarangire-buffalo.jpg" eyebrow="Explore Tanzania" title="Discover destinations that stay with you forever"
        text="National parks, mountains, islands and cities. Filter by what you love, then explore tours and stays in each destination." crumbs={[{ label: 'Explore' }]} />

      <section className="section pt-0">
        <div className="container-x">
          <FilterBar query={query} onQuery={setQuery} placeholder="Search parks, islands, cities or highlights…" chips={CATEGORIES} active={cat} onChip={setCat} count={loading ? null : list.length}>
            <SelectControl label="Sort" value={sort} onChange={setSort} options={[{ value: 'featured', label: 'Featured' }, { value: 'price', label: 'Lowest price' }, { value: 'name', label: 'A – Z' }]} />
          </FilterBar>

          {loading ? <CardSkeleton count={6} /> : (
            <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {list.map((d) => (
                  <motion.div key={d.slug} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }}>
                    <DestinationCard destination={d} tall />
                  </motion.div>
                ))}
              </AnimatePresence>
              {list.length === 0 && <EmptyState title="No destinations match" text="Try a different category or search term." action={<button className="btn btn-navy" onClick={() => { setQuery(''); setCat('All'); }}>Reset filters</button>} />}
            </motion.div>
          )}
        </div>
      </section>

      <section className="section bg-navy-950 text-white">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading light eyebrow="Featured attractions" title="Icons of East Africa" intro="Use the map to jump between destinations." className="!mb-8" />
            <div className="grid gap-4 sm:grid-cols-2">
              {ATTRACTIONS.map((a) => (
                <div key={a.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <Icon name={a.icon} className="size-6 text-gold" />
                  <h3 className="mt-3 font-semibold text-white">{a.title}</h3>
                  <p className="mt-1 text-sm text-white/65">{a.text}</p>
                </div>
              ))}
            </div>
            {data && (
              <Link to={`/explore/${active}`} className="btn btn-gold mt-8">Open {data.find((d) => d.slug === active)?.name} <ArrowRight className="size-4" /></Link>
            )}
          </div>
          {data && <TanzaniaMap points={data} active={active} onSelect={setActive} />}
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Available tours" title="Popular ways to experience Tanzania"
            action={<Link to="/experiences" className="btn btn-outline">All experiences <ArrowRight className="size-4" /></Link>} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {experiences.slice(0, 4).map((x) => <ExperienceCard key={x.slug} experience={x} />)}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            {CATEGORIES.slice(1).map((c) => (
              <button key={c} onClick={() => { setCat(c); window.scrollTo({ top: 300, behavior: 'smooth' }); }} className="chip"><Icon name={CATEGORY_ICONS[c]} className="size-4" />{c}</button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
