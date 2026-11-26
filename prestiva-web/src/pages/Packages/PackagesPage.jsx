import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, X, Minus, Plus, Wallet, ShieldCheck, Sparkles, CalendarClock } from 'lucide-react';
import PageHero from '../../components/common/PageHero.jsx';
import SectionHeading from '../../components/common/SectionHeading.jsx';
import PackageCard from '../../components/cards/PackageCard.jsx';
import { DemoNotice } from '../../components/common/States.jsx';
import { packages, packageAddOns } from '../../data/catalog.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { useApp } from '../../context/AppContext.jsx';
import { useBooking } from '../../context/BookingContext.jsx';
import { cx } from '../../utils/format.js';

const COMPARE_ROWS = [
  ['Accommodation', () => true],
  ['Private transport', (p) => !p.includes.join(' ').includes('Shared')],
  ['Guided activities', (p) => p.slug !== 'corporate-delegation'],
  ['Event access (where authorised)', (p) => p.slug === 'football-tourism-experience'],
  ['Domestic / regional flights', (p) => p.slug === 'east-africa-explorer'],
  ['Instalment payments', (p) => p.instalments],
];

function Counter({ label, value, onChange, min = 1, max = 30 }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-line p-3">
      <span className="text-sm font-medium text-navy">{label}</span>
      <span className="flex items-center gap-3">
        <button type="button" onClick={() => onChange(Math.max(min, value - 1))} className="grid size-8 place-items-center rounded-full border border-line hover:border-navy" aria-label={`Decrease ${label}`}><Minus className="size-3.5" /></button>
        <b className="w-6 text-center">{value}</b>
        <button type="button" onClick={() => onChange(Math.min(max, value + 1))} className="grid size-8 place-items-center rounded-full border border-line hover:border-navy" aria-label={`Increase ${label}`}><Plus className="size-3.5" /></button>
      </span>
    </div>
  );
}

export default function PackagesPage() {
  useDocumentTitle('Travel Packages');
  const [params] = useSearchParams();
  const { money } = useApp();
  const { openBooking } = useBooking();

  const [base, setBase] = useState(params.get('package') ?? packages[0].slug);
  const pkg = packages.find((p) => p.slug === base) ?? packages[0];
  const [nights, setNights] = useState(pkg.duration - 1);
  const [travellers, setTravellers] = useState(2);
  const [stay, setStay] = useState('premium');
  const [transport, setTransport] = useState('private');
  const [activities, setActivities] = useState(['safari']);
  const [assist, setAssist] = useState(['insurance']);
  const [plan, setPlan] = useState('instalments');
  const [months, setMonths] = useState(6);

  useEffect(() => { setNights(pkg.duration - 1); }, [pkg]);
  useEffect(() => {
    if (params.get('package')) document.getElementById('builder')?.scrollIntoView({ behavior: 'smooth' });
  }, [params]);

  const quote = useMemo(() => {
    const stayLine = packageAddOns.stay.find((s) => s.id === stay).perNight * nights;
    const transportLine = packageAddOns.transport.find((t) => t.id === transport).price;
    const days = nights + 1;
    const activityLine = packageAddOns.activities.filter((a) => activities.includes(a.id)).reduce((sum, a) => sum + (a.perDay ? a.price * Math.max(1, days - 2) : a.price), 0);
    const assistLine = packageAddOns.assistance.filter((a) => assist.includes(a.id)).reduce((s, a) => s + a.price, 0);
    const perPerson = stayLine + transportLine + activityLine + assistLine;
    const subtotal = perPerson * travellers;
    const groupDiscount = travellers >= 6 ? subtotal * 0.08 : 0;
    const total = Math.round(subtotal - groupDiscount);
    return { stayLine, transportLine, activityLine, assistLine, perPerson, groupDiscount, total };
  }, [stay, transport, activities, assist, nights, travellers]);

  const deposit = Math.round(quote.total * 0.25);
  const monthly = Math.round((quote.total - deposit) / months);
  const toggle = (list, setList, id) => setList(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

  return (
    <>
      <PageHero image="/images/resort-pool.jpg" eyebrow="Travel packages" title="Build the perfect trip, your way"
        text="Start from a curated package or design your own: accommodation, transport, activities, event access where authorised and travel assistance." crumbs={[{ label: 'Packages' }]} />

      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Curated packages" title="Start from a favourite" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{packages.map((p) => <PackageCard key={p.slug} pkg={p} />)}</div>
        </div>
      </section>

      {/* Comparison */}
      <section className="section bg-mist">
        <div className="container-x">
          <SectionHeading eyebrow="Package comparison" title="Compare at a glance" />
          <div className="overflow-x-auto rounded-3xl border border-line bg-white shadow-soft">
            <table className="w-full min-w-[860px] text-sm">
              <thead>
                <tr className="border-b border-line">
                  <th className="p-5 text-left font-display text-navy">Feature</th>
                  {packages.map((p) => <th key={p.slug} className="p-5 text-center font-display text-navy"><span className="block text-[13px]">{p.name}</span><span className="mt-1 block font-sans text-xs font-normal text-slate-muted">{p.duration} days · {money(p.price)}</span></th>)}
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map(([label, test]) => (
                  <tr key={label} className="border-b border-line last:border-0">
                    <td className="p-4 pl-5 font-medium">{label}</td>
                    {packages.map((p) => <td key={p.slug} className="p-4 text-center">{test(p) ? <Check className="mx-auto size-5 text-forest" aria-label="Included" /> : <X className="mx-auto size-5 text-slate-300" aria-label="Not included" />}</td>)}
                  </tr>
                ))}
                <tr>
                  <td className="p-4 pl-5" />
                  {packages.map((p) => <td key={p.slug} className="p-4 text-center"><button onClick={() => { setBase(p.slug); document.getElementById('builder')?.scrollIntoView({ behavior: 'smooth' }); }} className="btn btn-outline btn-sm">Customise</button></td>)}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Builder */}
      <section className="section scroll-mt-20" id="builder">
        <div className="container-x">
          <SectionHeading eyebrow="Customise package" title="Design your trip with live pricing" intro="Every change updates your total instantly. Prices are indicative and confirmed by partners." />
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
            <div className="space-y-8">
              <div>
                <p className="label">Base package</p>
                <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
                  {packages.map((p) => <button key={p.slug} onClick={() => setBase(p.slug)} aria-pressed={base === p.slug} className={cx('chip', base === p.slug && 'chip-active')}>{p.name}</button>)}
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Counter label="Nights" value={nights} onChange={setNights} />
                <Counter label="Travellers" value={travellers} onChange={setTravellers} max={60} />
              </div>
              {[
                ['Accommodation level', packageAddOns.stay, stay, setStay, (s) => `${money(s.perNight)}/night`],
                ['Transport', packageAddOns.transport, transport, setTransport, (t) => money(t.price)],
              ].map(([label, opts, val, setVal, price]) => (
                <div key={label}>
                  <p className="label">{label}</p>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {opts.map((o) => (
                      <button key={o.id} onClick={() => setVal(o.id)} aria-pressed={val === o.id}
                        className={cx('rounded-2xl border p-4 text-left transition', val === o.id ? 'border-navy bg-mist ring-1 ring-navy' : 'border-line hover:border-navy/40')}>
                        <b className="block text-sm text-navy">{o.name}</b><span className="text-xs text-slate-muted">{price(o)} pp</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              {[
                ['Activities & tickets', packageAddOns.activities, activities, setActivities],
                ['Travel assistance', packageAddOns.assistance, assist, setAssist],
              ].map(([label, opts, list, setList]) => (
                <div key={label}>
                  <p className="label">{label}</p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {opts.map((o) => {
                      const on = list.includes(o.id);
                      return (
                        <button key={o.id} onClick={() => toggle(list, setList, o.id)} aria-pressed={on}
                          className={cx('flex items-center gap-3 rounded-2xl border p-3.5 text-left transition', on ? 'border-gold bg-gold-50' : 'border-line hover:border-navy/40')}>
                          <span className={cx('grid size-6 flex-none place-items-center rounded-md border-2', on ? 'border-gold bg-gold text-navy' : 'border-line')}>{on && <Check className="size-3.5" />}</span>
                          <span className="flex-1 text-sm font-medium text-navy">{o.name}</span>
                          <span className="text-xs text-slate-muted">{money(o.price)}{o.perDay ? '/day' : ''}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
              {activities.includes('event') && <DemoNotice>Event tickets are only included where Prestiva is authorised by the organiser. Otherwise we link you to the official seller.</DemoNotice>}
            </div>

            {/* Summary + checkout */}
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <motion.div layout className="overflow-hidden rounded-4xl bg-navy-950 text-white shadow-lift">
                <div className="relative h-32"><img src={pkg.image} alt="" className="size-full object-cover opacity-60" /><div className="absolute inset-0 bg-gradient-to-t from-navy-950 to-transparent" />
                  <p className="absolute inset-x-6 bottom-4 font-display text-lg font-semibold">{pkg.name} · custom</p></div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-white">Booking summary</h3>
                  <dl className="mt-4 space-y-2.5 text-sm">
                    {[['Accommodation', quote.stayLine], ['Transport', quote.transportLine], ['Activities', quote.activityLine], ['Assistance', quote.assistLine]].map(([k, v]) => (
                      <div key={k} className="flex justify-between text-white/75"><dt>{k}</dt><dd>{money(v)} pp</dd></div>
                    ))}
                    <div className="flex justify-between text-white/75"><dt>Travellers</dt><dd>× {travellers}</dd></div>
                    {quote.groupDiscount > 0 && <div className="flex justify-between text-gold-200"><dt>Group saving (6+)</dt><dd>−{money(quote.groupDiscount)}</dd></div>}
                    <div className="flex items-end justify-between border-t border-white/10 pt-4"><dt className="font-semibold">Total</dt>
                      <motion.dd key={quote.total} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="font-display text-3xl font-bold text-gold">{money(quote.total)}</motion.dd></div>
                  </dl>

                  <div className="mt-5 grid grid-cols-2 gap-2 rounded-2xl bg-white/5 p-1">
                    {['full', 'instalments'].map((p) => <button key={p} onClick={() => setPlan(p)} aria-pressed={plan === p} className={cx('rounded-xl py-2.5 text-sm font-semibold capitalize', plan === p ? 'bg-white text-navy' : 'text-white/70')}>{p === 'full' ? 'Pay in full' : 'Instalments'}</button>)}
                  </div>
                  {plan === 'instalments' && (
                    <div className="mt-4 space-y-3 rounded-2xl border border-white/10 p-4 text-sm">
                      <label className="block"><span className="flex justify-between text-white/70"><span>Months</span><b className="text-white">{months}</b></span>
                        <input type="range" min="2" max="12" value={months} onChange={(e) => setMonths(Number(e.target.value))} className="mt-2 w-full accent-gold" /></label>
                      <div className="flex justify-between"><span className="flex items-center gap-2 text-white/70"><Wallet className="size-4" />25% deposit</span><b>{money(deposit)}</b></div>
                      <div className="flex justify-between"><span className="flex items-center gap-2 text-white/70"><CalendarClock className="size-4" />{months} monthly payments</span><b>{money(monthly)}</b></div>
                      <p className="text-xs text-white/50">Your trip is confirmed in full once the final instalment is paid. Track every payment in your dashboard.</p>
                    </div>
                  )}
                  <button onClick={() => openBooking({ title: `${pkg.name} (custom, ${nights} nights)`, type: 'Package', price: Math.round(quote.total / travellers), unit: 'person', instalments: true, image: pkg.image })}
                    className="btn btn-gold btn-lg mt-5 w-full"><Sparkles className="size-4" />Proceed to checkout</button>
                  <p className="mt-3 flex items-center justify-center gap-2 text-xs text-white/50"><ShieldCheck className="size-4" />Secure checkout · demo mode, no charge</p>
                </div>
              </motion.div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
