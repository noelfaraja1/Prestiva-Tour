import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Star, Car, MapPin, ArrowRight, Clock, ShieldCheck, Route } from 'lucide-react';
import PageHero from '../../components/common/PageHero.jsx';
import SectionHeading from '../../components/common/SectionHeading.jsx';
import Field from '../../components/common/Field.jsx';
import Icon from '../../components/common/Icon.jsx';
import { DemoNotice } from '../../components/common/States.jsx';
import { airports, transportProviders, transportServices, vehicleClasses } from '../../data/catalog.js';
import useForm, { required } from '../../hooks/useForm.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { useApp } from '../../context/AppContext.jsx';
import { useBooking } from '../../context/BookingContext.jsx';
import { cx, todayISO } from '../../utils/format.js';

export default function TransportPage() {
  useDocumentTitle('Transportation');
  const [params, setParams] = useSearchParams();
  const { money } = useApp();
  const { openBooking } = useBooking();
  const active = params.get('service') ?? 'airport-transfers';
  const service = transportServices.find((s) => s.slug === active) ?? transportServices[0];
  const providers = useMemo(() => transportProviders.filter((p) => p.services.includes(service.slug)), [service]);

  const form = useForm({ pickup: 'DAR', dropoff: '', date: '', time: '', passengers: 2, vehicle: 'suv' }, {
    dropoff: required('Drop-off location'), date: required('Date'), time: required('Pickup time'),
    passengers: (v, s) => (Number(v) < 1 ? 'At least 1 passenger' : Number(v) > vehicleClasses.find((c) => c.id === s.vehicle).seats ? 'Too many passengers for this vehicle' : undefined),
  });
  const vehicle = vehicleClasses.find((c) => c.id === form.values.vehicle);
  const base = service.slug === 'airport-transfers' ? airports.find((a) => a.code === form.values.pickup)?.base ?? 40 : service.from;
  const estimate = Math.round((base * vehicle.factor) / 5) * 5;

  const submit = form.handleSubmit((v) => openBooking({ title: `${service.name}: ${v.pickup} → ${v.dropoff} (${vehicle.name}, ${v.date} ${v.time})`, type: 'Transport', price: estimate, unit: 'trip', instalments: false, image: service.image }));

  return (
    <>
      <PageHero image="/images/safari-road.jpg" eyebrow="Transportation & mobility" title="Move across Tanzania with confidence"
        text="Airport transfers, private drivers, car rental, safari vehicles, group coaches, rail and marine travel, all with vetted operators." crumbs={[{ label: 'Transport' }]} />

      <section className="section pt-0">
        <div className="container-x">
          <div className="no-scrollbar sticky top-[76px] z-30 -mt-10 mb-10 flex gap-2 overflow-x-auto rounded-3xl border border-line bg-white/95 p-3 shadow-lift backdrop-blur-xl" role="tablist">
            {transportServices.map((s) => (
              <button key={s.slug} role="tab" aria-selected={s.slug === service.slug} onClick={() => setParams({ service: s.slug }, { replace: true })}
                className={cx('flex flex-none items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition', s.slug === service.slug ? 'bg-navy text-white' : 'text-slate-muted hover:bg-mist')}>
                <Icon name={s.icon} className="size-4" />{s.name}
              </button>
            ))}
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
            <AnimatePresence mode="wait">
              <motion.div key={service.slug} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-6">
                <div className="relative overflow-hidden rounded-4xl">
                  <img src={service.image} alt="" className="aspect-[16/8] w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 to-transparent" />
                  <div className="absolute inset-x-6 bottom-6 text-white">
                    <h2 className="text-3xl font-bold text-white">{service.name}</h2>
                    <p className="mt-2 max-w-xl text-white/80">{service.summary}</p>
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {[{ i: ShieldCheck, t: 'Licensed & insured' }, { i: Clock, t: 'Flight & delay tracking' }, { i: Route, t: 'Fixed, upfront prices' }].map(({ i: I, t }) => (
                    <div key={t} className="flex items-center gap-3 rounded-2xl bg-mist p-4 text-sm font-medium"><I className="size-5 text-forest" />{t}</div>
                  ))}
                </div>
                <div>
                  <h3 className="text-xl font-bold">Vehicle classes</h3>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {vehicleClasses.map((c) => (
                      <button key={c.id} onClick={() => form.set('vehicle', c.id)} className={cx('flex items-center gap-4 rounded-2xl border p-4 text-left transition', form.values.vehicle === c.id ? 'border-navy bg-mist ring-1 ring-navy' : 'border-line hover:border-navy/40')}>
                        <span className="grid size-12 place-items-center rounded-xl bg-navy text-gold"><Car className="size-5" /></span>
                        <span className="flex-1"><b className="block text-navy">{c.name}</b><span className="text-sm text-slate-muted">Up to {c.seats} passengers</span></span>
                        <span className="text-sm font-semibold">{money(Math.round((base * c.factor) / 5) * 5)}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <form onSubmit={submit} noValidate className="card space-y-4 self-start p-6 lg:sticky lg:top-44">
              <h2 className="text-xl font-bold">Request {service.name.toLowerCase()}</h2>
              {service.slug === 'airport-transfers'
                ? <Field as="select" label="Pickup airport" {...form.bind('pickup')}>{airports.map((a) => <option key={a.code} value={a.code}>{a.name}</option>)}</Field>
                : <Field label="Pickup location" placeholder="Hotel, address or city" {...form.bind('pickup')} />}
              <Field label="Drop-off location" placeholder="Hotel, address or city" {...form.bind('dropoff')} error={form.errors.dropoff} />
              <div className="grid grid-cols-2 gap-3">
                <Field label="Date" type="date" min={todayISO()} {...form.bind('date')} error={form.errors.date} />
                <Field label="Time" type="time" {...form.bind('time')} error={form.errors.time} />
              </div>
              <Field label="Passengers" type="number" min="1" {...form.bind('passengers')} error={form.errors.passengers} hint={`${vehicle.name} seats up to ${vehicle.seats}`} />
              <div className="flex items-end justify-between rounded-2xl bg-mist p-4">
                <span className="text-sm text-slate-muted">Indicative fare</span>
                <b className="font-display text-2xl text-navy">{money(estimate)}</b>
              </div>
              <button className="btn btn-gold btn-lg w-full">Continue to booking <ArrowRight className="size-4" /></button>
            </form>
          </div>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-x">
          <SectionHeading eyebrow="Transport providers" title={`Operators offering ${service.name.toLowerCase()}`} intro="Sample operator profiles for the prototype." />
          <div className="grid gap-6 md:grid-cols-2">
            {(providers.length ? providers : transportProviders).map((p) => (
              <article key={p.id} className="card p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className="grid size-14 place-items-center rounded-2xl bg-navy font-display text-lg font-bold text-gold">{p.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}</span>
                    <div><h3 className="text-lg font-semibold">{p.name}</h3><p className="flex items-center gap-1.5 text-sm text-slate-muted"><MapPin className="size-3.5" />{p.base} · {p.fleet} vehicles</p></div>
                  </div>
                  <span className="flex items-center gap-1 text-sm font-semibold"><Star className="size-4 fill-gold text-gold" />{p.rating} <span className="font-normal text-slate-muted">demo</span></span>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">{p.vehicles.map((v) => <span key={v} className="rounded-lg bg-mist px-2.5 py-1 text-xs font-medium text-navy">{v}</span>)}</div>
                <div className="mt-5 flex flex-wrap gap-2">{p.services.map((s) => <button key={s} onClick={() => setParams({ service: s })} className="chip">{transportServices.find((x) => x.slug === s)?.name}</button>)}</div>
              </article>
            ))}
          </div>
          <DemoNotice className="mt-8">Operator names, fleets and ratings are sample data. Real operators are verified before listing.</DemoNotice>
        </div>
      </section>
    </>
  );
}
