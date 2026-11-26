import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, MapPin, Users, Wifi, Coffee, Waves, ShieldCheck, CalendarDays } from 'lucide-react';
import PageHero from '../../components/common/PageHero.jsx';
import SectionHeading from '../../components/common/SectionHeading.jsx';
import PropertyCard from '../../components/cards/PropertyCard.jsx';
import { FavoriteButton, Rating } from '../../components/common/Badges.jsx';
import { CardSkeleton, ErrorState } from '../../components/common/States.jsx';
import { catalogService } from '../../services/catalogService.js';
import { properties } from '../../data/catalog.js';
import useAsync from '../../hooks/useAsync.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { useApp } from '../../context/AppContext.jsx';
import { useBooking } from '../../context/BookingContext.jsx';
import { cx, nightsBetween, todayISO } from '../../utils/format.js';

export default function PropertyDetailPage() {
  const { slug } = useParams();
  const { data: p, loading, error } = useAsync(() => catalogService.property(slug), [slug]);
  const { money } = useApp();
  const { openBooking } = useBooking();
  const [img, setImg] = useState(0);
  const [room, setRoom] = useState('std');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  useDocumentTitle(p?.name ?? 'Property');

  if (loading) return <div className="container-x pt-36 pb-20"><CardSkeleton count={3} /></div>;
  if (error || !p) return <div className="container-x pt-36 pb-20"><ErrorState title="Property not found" backTo="/accommodation" /></div>;

  const selected = p.rooms.find((r) => r.id === room);
  const nights = Math.max(1, nightsBetween(from, to));
  const related = properties.filter((x) => x.slug !== p.slug && (x.destination === p.destination || x.type === p.type)).slice(0, 3);

  return (
    <>
      <PageHero image={p.image} eyebrow={p.type} title={p.name} crumbs={[{ label: 'Accommodation', to: '/accommodation' }, { label: p.name }]}>
        <div className="flex flex-wrap items-center gap-3">
          <span className="glass flex items-center gap-2 rounded-full px-4 py-2 text-sm"><MapPin className="size-4 text-gold" />{p.location}</span>
          <span className="glass rounded-full px-4 py-2"><Rating value={p.rating} reviews={p.reviews} light /></span>
          <FavoriteButton id={`stay:${p.slug}`} label={p.name} />
        </div>
      </PageHero>

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-10">
            <div className="grid gap-3 sm:grid-cols-[2fr_1fr]">
              <motion.img key={img} initial={{ opacity: 0.5 }} animate={{ opacity: 1 }} src={p.gallery[img]} alt={p.name} className="aspect-[4/3] w-full rounded-3xl object-cover sm:row-span-2" />
              {p.gallery.map((g, i) => i !== img && (
                <button key={g} onClick={() => setImg(i)} className="hidden overflow-hidden rounded-3xl sm:block" aria-label={`Show photo ${i + 1}`}>
                  <img src={g} alt="" className="size-full object-cover transition hover:scale-105" />
                </button>
              ))}
            </div>

            <div>
              <h2 className="text-2xl font-bold">Amenities</h2>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[...p.amenities, 'Free Wi-Fi', 'Breakfast'].slice(0, 8).map((a, i) => {
                  const I = [Waves, Coffee, Wifi, ShieldCheck][i % 4];
                  return <div key={a} className="flex items-center gap-2.5 rounded-2xl bg-mist p-3 text-sm"><I className="size-4 text-royal" />{a}</div>;
                })}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold">Choose your room</h2>
              <div className="mt-4 space-y-3" role="radiogroup" aria-label="Room types">
                {p.rooms.map((r) => (
                  <button key={r.id} role="radio" aria-checked={room === r.id} onClick={() => setRoom(r.id)}
                    className={cx('flex w-full flex-col gap-3 rounded-3xl border p-5 text-left transition sm:flex-row sm:items-center', room === r.id ? 'border-navy bg-mist ring-1 ring-navy' : 'border-line hover:border-navy/40')}>
                    <span className={cx('grid size-6 flex-none place-items-center rounded-full border-2', room === r.id ? 'border-navy bg-navy' : 'border-line')}>{room === r.id && <Check className="size-3.5 text-white" />}</span>
                    <span className="flex-1">
                      <b className="block font-display text-lg text-navy">{r.name}</b>
                      <span className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-muted"><span className="flex items-center gap-1.5"><Users className="size-4" />Up to {r.guests}</span>{r.perks.map((x) => <span key={x} className="flex items-center gap-1"><Check className="size-3.5 text-forest" />{x}</span>)}</span>
                    </span>
                    <span className="text-right"><b className="font-display text-xl text-navy">{money(r.price)}</b><span className="block text-xs text-slate-muted">per night</span></span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="card p-6">
              <h2 className="text-xl font-bold">Booking summary</h2>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <label><span className="label flex items-center gap-1.5"><CalendarDays className="size-3.5" />Check-in</span><input type="date" min={todayISO()} value={from} onChange={(e) => setFrom(e.target.value)} className="input" /></label>
                <label><span className="label flex items-center gap-1.5"><CalendarDays className="size-3.5" />Check-out</span><input type="date" min={from || todayISO()} value={to} onChange={(e) => setTo(e.target.value)} className="input" /></label>
              </div>
              <dl className="mt-5 space-y-2 text-sm">
                <div className="flex justify-between"><dt className="text-slate-muted">{selected.name}</dt><dd>{money(selected.price)} × {nights} night{nights > 1 ? 's' : ''}</dd></div>
                <div className="flex justify-between"><dt className="text-slate-muted">Taxes & fees (est. 10%)</dt><dd>{money(selected.price * nights * 0.1)}</dd></div>
                <div className="flex justify-between border-t border-line pt-3 text-base"><dt className="font-semibold">Estimated total</dt><dd className="font-display font-bold text-navy">{money(selected.price * nights * 1.1)}</dd></div>
              </dl>
              <button onClick={() => openBooking({ title: `${p.name}: ${selected.name}`, type: 'Stay', price: Math.round(selected.price * 1.1), unit: 'night', instalments: false, image: p.image })} className="btn btn-gold btn-lg mt-5 w-full">Request to book</button>
              <p className="mt-3 text-center text-xs text-slate-muted">Free cancellation policies vary by property. Indicative prices.</p>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section bg-mist">
          <div className="container-x">
            <SectionHeading eyebrow="You may also like" title="Similar stays" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map((r) => <PropertyCard key={r.slug} property={r} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
