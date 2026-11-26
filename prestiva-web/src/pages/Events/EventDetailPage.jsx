import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CalendarDays, MapPin, Ticket, ShieldAlert, Check, Users, Share2 } from 'lucide-react';
import PageHero from '../../components/common/PageHero.jsx';
import SectionHeading from '../../components/common/SectionHeading.jsx';
import PropertyCard from '../../components/cards/PropertyCard.jsx';
import { FavoriteButton } from '../../components/common/Badges.jsx';
import { CardSkeleton, ErrorState } from '../../components/common/States.jsx';
import { catalogService } from '../../services/catalogService.js';
import { properties, transportServices } from '../../data/catalog.js';
import useAsync from '../../hooks/useAsync.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { useApp } from '../../context/AppContext.jsx';
import { useBooking } from '../../context/BookingContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import Icon from '../../components/common/Icon.jsx';
import { cx } from '../../utils/format.js';

const OPTIONS = [
  { id: 'travel', name: 'Travel package', text: 'Stay + transfers + local transport', factor: 1 },
  { id: 'premium', name: 'Premium travel', text: '5-star stay, private driver, lounge transfers', factor: 1.8 },
  { id: 'group', name: 'Group / delegation', text: 'Coordinated travel for 10+ guests', factor: 0.85 },
];

export default function EventDetailPage() {
  const { slug } = useParams();
  const { data: e, loading, error } = useAsync(() => catalogService.event(slug), [slug]);
  const { money } = useApp();
  const { openBooking } = useBooking();
  const toast = useToast();
  const [opt, setOpt] = useState('travel');
  const [qty, setQty] = useState(2);
  useDocumentTitle(e?.name ?? 'Event');

  if (loading) return <div className="container-x pt-36 pb-20"><CardSkeleton count={3} /></div>;
  if (error || !e) return <div className="container-x pt-36 pb-20"><ErrorState title="Event not found" backTo="/events" /></div>;

  const option = OPTIONS.find((o) => o.id === opt);
  const unit = Math.round(e.fromPrice * option.factor);
  const share = async () => {
    try { await navigator.clipboard.writeText(window.location.href); toast('Event link copied'); } catch { toast('Copy the link from your address bar', 'info'); }
  };

  return (
    <>
      <PageHero image={e.image} eyebrow={e.category} title={e.name} text={e.summary} crumbs={[{ label: 'Events', to: '/events' }, { label: e.name }]}>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span className="glass flex items-center gap-2 rounded-full px-4 py-2"><CalendarDays className="size-4 text-gold" />{e.dateLabel}</span>
          <span className="glass flex items-center gap-2 rounded-full px-4 py-2"><MapPin className="size-4 text-gold" />{e.venue} · {e.city}</span>
          {e.illustrative && <span className="badge bg-gold text-navy">Illustrative listing</span>}
        </div>
      </PageHero>

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-8">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-2xl font-bold">About this event</h2>
              <div className="flex gap-2"><button onClick={share} className="grid size-10 place-items-center rounded-full border border-line hover:border-navy" aria-label="Share"><Share2 className="size-4" /></button><FavoriteButton id={`event:${e.slug}`} label={e.name} className="border border-line" /></div>
            </div>
            <p className="text-lg leading-relaxed text-slate-muted">{e.summary} Prestiva plans the full trip around the event: arrival transfers, accommodation close to venues, match-day or show-day transport, and tours before or after.</p>
            <div className="grid gap-4 sm:grid-cols-3">
              {[{ i: CalendarDays, k: 'Date', v: e.dateLabel }, { i: MapPin, k: 'Venue', v: e.venue }, { i: Users, k: 'City', v: e.city }].map(({ i: I, k, v }) => (
                <div key={k} className="rounded-2xl bg-mist p-4"><I className="size-5 text-royal" /><p className="mt-2 text-xs text-slate-muted">{k}</p><p className="font-semibold text-navy">{v}</p></div>
              ))}
            </div>
            <div className="rounded-3xl border border-gold/40 bg-gold-50 p-6">
              <h3 className="flex items-center gap-2 font-semibold"><Ticket className="size-5 text-gold" />Ticket information</h3>
              <p className="mt-2 text-sm text-ink">{e.ticketInfo}</p>
              <p className="mt-3 flex items-start gap-2 text-xs text-slate-muted"><ShieldAlert className="mt-0.5 size-4 flex-none" />Dates, venues and availability are subject to official confirmation by the organiser.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold">Included in Prestiva travel packages</h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {['Airport meet & greet', 'Hotel near the venue', 'Event-day shuttle', 'Local SIM & travel support', 'City or safari add-ons', '24/7 concierge line'].map((x) => (
                  <li key={x} className="flex gap-2.5 text-sm"><Check className="size-4 flex-none text-forest" />{x}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Registration & booking panel */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="card p-6">
              <p className="text-sm text-slate-muted">Travel packages from</p>
              <p className="font-display text-3xl font-bold text-navy">{money(e.fromPrice)} <span className="text-sm font-normal text-slate-muted">pp</span></p>
              <fieldset className="mt-5 space-y-2">
                <legend className="label">Choose an option</legend>
                {OPTIONS.map((o) => (
                  <label key={o.id} className={cx('flex cursor-pointer items-start gap-3 rounded-2xl border p-3 transition', opt === o.id ? 'border-navy bg-mist' : 'border-line hover:border-navy/40')}>
                    <input type="radio" name="opt" value={o.id} checked={opt === o.id} onChange={() => setOpt(o.id)} className="mt-1 accent-navy" />
                    <span className="flex-1"><b className="block text-sm text-navy">{o.name}</b><span className="text-xs text-slate-muted">{o.text}</span></span>
                    <span className="text-sm font-semibold">{money(Math.round(e.fromPrice * o.factor))}</span>
                  </label>
                ))}
              </fieldset>
              <div className="mt-4 flex items-center justify-between rounded-2xl bg-mist p-3">
                <span className="text-sm font-medium">Travellers</span>
                <div className="flex items-center gap-3">
                  <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid size-8 place-items-center rounded-full border border-line bg-white" aria-label="Fewer travellers">−</button>
                  <span className="w-6 text-center font-semibold">{qty}</span>
                  <button onClick={() => setQty((q) => q + 1)} className="grid size-8 place-items-center rounded-full border border-line bg-white" aria-label="More travellers">+</button>
                </div>
              </div>
              <div className="mt-4 flex justify-between border-t border-line pt-4"><span className="text-slate-muted">Estimated total</span><b className="font-display text-xl text-navy">{money(unit * qty)}</b></div>
              <button onClick={() => openBooking({ title: `${e.name}: ${option.name}`, type: 'Event', price: unit, unit: 'person', instalments: true, image: e.image })} className="btn btn-gold btn-lg mt-5 w-full">Register & request booking</button>
              <p className="mt-3 text-center text-xs text-slate-muted">No payment until partners confirm. Instalments available.</p>
            </div>
          </aside>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-x">
          <SectionHeading eyebrow="Plan the rest of your trip" title="Related accommodation & transport" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{properties.slice(0, 3).map((p) => <PropertyCard key={p.slug} property={p} />)}</div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {transportServices.slice(0, 3).map((t) => (
              <Link key={t.slug} to={`/transport?service=${t.slug}`} className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-soft transition hover:shadow-lift">
                <span className="grid size-12 place-items-center rounded-xl bg-navy text-gold"><Icon name={t.icon} className="size-5" /></span>
                <span><b className="block text-navy">{t.name}</b><span className="text-sm text-slate-muted">From {money(t.from)}</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
