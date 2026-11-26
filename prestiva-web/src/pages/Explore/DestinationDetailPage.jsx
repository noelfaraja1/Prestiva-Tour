import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CalendarDays, Check, MapPin, ArrowRight, Sun } from 'lucide-react';
import PageHero from '../../components/common/PageHero.jsx';
import SectionHeading from '../../components/common/SectionHeading.jsx';
import PropertyCard from '../../components/cards/PropertyCard.jsx';
import ExperienceCard from '../../components/cards/ExperienceCard.jsx';
import { FavoriteButton } from '../../components/common/Badges.jsx';
import { CardSkeleton, ErrorState } from '../../components/common/States.jsx';
import { catalogService } from '../../services/catalogService.js';
import { experiences, properties } from '../../data/catalog.js';
import useAsync from '../../hooks/useAsync.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { useApp } from '../../context/AppContext.jsx';
import { useBooking } from '../../context/BookingContext.jsx';

export default function DestinationDetailPage() {
  const { slug } = useParams();
  const { data: d, loading, error } = useAsync(() => catalogService.destination(slug), [slug]);
  const [img, setImg] = useState(0);
  const { money } = useApp();
  const { openBooking } = useBooking();
  useDocumentTitle(d?.name ?? 'Destination');

  if (loading) return <div className="container-x pt-36 pb-20"><CardSkeleton count={3} /></div>;
  if (error || !d) return <div className="container-x pt-36 pb-20"><ErrorState title="Destination not found" text="This destination may have moved." backTo="/explore" /></div>;

  const stays = properties.filter((p) => p.destination === d.slug);
  const tours = experiences.filter((x) => d.name.toLowerCase().includes(x.location.toLowerCase().split(' ')[0]));

  return (
    <>
      <PageHero image={d.image} eyebrow={d.category} title={d.name} text={d.summary} crumbs={[{ label: 'Explore', to: '/explore' }, { label: d.name }]}>
        <div className="flex flex-wrap gap-3">
          <button onClick={() => openBooking({ title: `Trip to ${d.name}`, type: 'Custom', price: d.fromPrice, unit: 'person', instalments: true, image: d.image })} className="btn btn-gold btn-lg">Plan a trip from {money(d.fromPrice)}</button>
          <FavoriteButton id={`dest:${d.slug}`} label={d.name} className="size-13" />
        </div>
      </PageHero>

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <motion.img key={img} src={d.gallery[img]} alt={d.name} initial={{ opacity: 0.4 }} animate={{ opacity: 1 }} className="aspect-[16/10] w-full rounded-4xl object-cover shadow-soft" />
            <div className="mt-4 grid grid-cols-3 gap-3">
              {d.gallery.map((g, i) => (
                <button key={g} onClick={() => setImg(i)} aria-label={`Show photo ${i + 1}`} className={`overflow-hidden rounded-2xl ring-2 transition ${img === i ? 'ring-gold' : 'ring-transparent opacity-70 hover:opacity-100'}`}>
                  <img src={g} alt="" className="aspect-[4/3] w-full object-cover" />
                </button>
              ))}
            </div>
          </div>
          <aside className="space-y-5">
            <div className="card p-6">
              <h2 className="text-xl font-bold">At a glance</h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex gap-3"><MapPin className="size-5 text-royal" /><div><dt className="text-slate-muted">Region</dt><dd className="font-medium text-navy">{d.region}</dd></div></div>
                <div className="flex gap-3"><Sun className="size-5 text-royal" /><div><dt className="text-slate-muted">Best time to visit</dt><dd className="font-medium text-navy">{d.bestTime}</dd></div></div>
                <div className="flex gap-3"><CalendarDays className="size-5 text-royal" /><div><dt className="text-slate-muted">Trips from</dt><dd className="font-medium text-navy">{money(d.fromPrice)} per person (indicative)</dd></div></div>
              </dl>
            </div>
            <div className="card p-6">
              <h2 className="text-xl font-bold">Highlights</h2>
              <ul className="mt-4 space-y-2.5">{d.highlights.map((h) => <li key={h} className="flex gap-2.5 text-sm"><Check className="size-4 flex-none text-forest" />{h}</li>)}</ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-x">
          <SectionHeading eyebrow="Related accommodation" title={`Where to stay near ${d.name.split(' ')[0]}`} action={<Link to={`/accommodation?destination=${d.slug}`} className="btn btn-outline">More stays <ArrowRight className="size-4" /></Link>} />
          {stays.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{stays.map((p) => <PropertyCard key={p.slug} property={p} />)}</div>
          ) : <p className="text-slate-muted">Partner stays for this destination are being onboarded. <Link className="font-semibold text-royal underline" to="/accommodation">Browse all stays</Link>.</p>}
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Available tours" title="Experiences in this destination" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{(tours.length ? tours : experiences.slice(0, 3)).map((x) => <ExperienceCard key={x.slug} experience={x} />)}</div>
        </div>
      </section>
    </>
  );
}
