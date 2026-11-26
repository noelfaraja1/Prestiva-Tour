import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CalendarDays, CheckCircle2, CreditCard, Users, UserRound, Briefcase, Wallet } from 'lucide-react';
import Modal from '../common/Modal.jsx';
import Field, { Checkbox } from '../common/Field.jsx';
import { DemoNotice, Spinner } from '../common/States.jsx';
import useForm, { required, email, checked, phone } from '../../hooks/useForm.js';
import { useApp } from '../../context/AppContext.jsx';
import { bookingService } from '../../services/bookingService.js';
import { cx, nightsBetween, todayISO } from '../../utils/format.js';
import { packages } from '../../data/catalog.js';

const STEPS = ['Trip details', 'Payment plan', 'Your details', 'Review'];
const BOOKING_TYPES = [
  { id: 'Individual', icon: UserRound, text: '1 – 2 travellers' },
  { id: 'Group', icon: Users, text: '3+ travellers' },
  { id: 'Corporate', icon: Briefcase, text: 'Delegations & teams' },
];

const CUSTOM = { title: 'Custom trip (our team will plan it)', type: 'Custom', price: 0, unit: 'trip', instalments: false };

export default function BookingModal({ open, onClose, item, onSubmitted }) {
  const { money, user, currency } = useApp();
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(null);
  const [selected, setSelected] = useState(item ?? CUSTOM);

  const form = useForm({
    from: '', to: '', adults: 2, children: 0, bookingType: 'Individual',
    plan: 'full', deposit: 25, months: 6,
    name: user?.name ?? '', email: user?.email ?? '', phone: '', country: '', notes: '', terms: false,
  }, {
    from: required('Start date'),
    to: (v, s) => (!v ? 'End date is required' : s.from && v < s.from ? 'End date must be after the start date' : undefined),
    adults: (v) => (Number(v) < 1 ? 'At least one adult is required' : undefined),
    name: required('Full name'), email, phone,
    terms: checked('Please accept the booking terms'),
  });
  const { values: v, set, bind, errors } = form;

  useEffect(() => {
    if (!open) return;
    setSelected(item ?? CUSTOM);
    setStep(0); setDone(null);
    form.reset();
    if (user) form.setValues((s) => ({ ...s, name: user.name, email: user.email }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, item]);

  const guests = Number(v.adults || 0) + Number(v.children || 0);
  const nights = nightsBetween(v.from, v.to);
  const total = useMemo(() => {
    if (!selected.price) return 0;
    if (selected.unit === 'night') return selected.price * Math.max(1, nights);
    if (selected.unit === 'person') return selected.price * (Number(v.adults || 0) + Number(v.children || 0) * 0.7);
    return selected.price;
  }, [selected, nights, v.adults, v.children]);
  const deposit = Math.round((total * v.deposit) / 100);
  const monthly = Math.round((total - deposit) / v.months);

  const stepFields = [['from', 'to', 'adults'], [], ['name', 'email', 'phone'], ['terms']];
  const next = () => { if (form.validate(stepFields[step])) setStep((s) => s + 1); };

  const submit = async () => {
    if (!form.validate()) return;
    const res = await bookingService.createBooking({ item: selected, ...v, total, currency });
    const record = { ref: res.reference, item: selected.title, type: selected.type, image: selected.image, dates: `${v.from} → ${v.to}`, guests, total, paid: 0, status: 'Demo request', createdAt: new Date().toISOString() };
    onSubmitted?.(record);
    setDone(record);
  };

  const bookable = [CUSTOM, ...packages.map((p) => ({ title: p.name, type: 'Package', price: p.price, unit: 'person', instalments: p.instalments, image: p.image }))];

  return (
    <Modal open={open} onClose={onClose} size="lg" title={done ? 'Request received' : 'Book with Prestiva'} subtitle={done ? null : selected.title}
      footer={!done && (
        <div className="flex items-center justify-between gap-3">
          <button className="btn btn-ghost" onClick={() => (step === 0 ? onClose() : setStep((s) => s - 1))}>
            {step === 0 ? 'Cancel' : <><ArrowLeft className="size-4" />Back</>}
          </button>
          <div className="hidden text-right sm:block">
            <p className="text-xs text-slate-muted">Estimated total</p>
            <p className="font-display text-lg font-bold text-navy">{total ? money(total) : 'Quoted on request'}</p>
          </div>
          {step < 3
            ? <button className="btn btn-navy" onClick={next}>Continue <ArrowRight className="size-4" /></button>
            : <button className="btn btn-gold" onClick={submit} disabled={form.submitting}>{form.submitting ? <Spinner /> : <CheckCircle2 className="size-4" />}Submit request</button>}
        </div>
      )}>
      {done ? (
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="py-4 text-center">
          <span className="mx-auto grid size-20 place-items-center rounded-full bg-forest-50 text-forest"><CheckCircle2 className="size-10" /></span>
          <h3 className="mt-5 text-2xl font-bold">Asante! Your request is in.</h3>
          <p className="mx-auto mt-2 max-w-md text-slate-muted">Partners confirm availability before any payment is requested. You will receive updates by email and in your dashboard.</p>
          <p className="mt-5 inline-block rounded-xl bg-navy px-4 py-2 font-display font-bold tracking-widest text-gold">{done.ref}</p>
          <DemoNotice className="mx-auto mt-6 max-w-md text-left">This is a demonstration. No booking has been made and no payment has been taken.</DemoNotice>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to={user ? '/account/bookings' : '/login'} onClick={onClose} className="btn btn-navy">{user ? 'View in dashboard' : 'Sign in to track it'}</Link>
            <button onClick={onClose} className="btn btn-outline">Continue exploring</button>
          </div>
        </motion.div>
      ) : (
        <>
          {/* Progress */}
          <ol className="mb-7 grid grid-cols-4 gap-2">
            {STEPS.map((s, i) => (
              <li key={s}>
                <div className={cx('h-1.5 rounded-full transition-colors duration-500', i <= step ? 'bg-gold' : 'bg-line')} />
                <p className={cx('mt-2 hidden text-xs font-semibold sm:block', i <= step ? 'text-navy' : 'text-slate-muted')}>{s}</p>
              </li>
            ))}
          </ol>

          <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
            {step === 0 && (
              <div className="grid gap-5">
                {(!item || item.type === 'Custom') && (
                  <Field as="select" label="What would you like to book?" value={selected.title}
                    onChange={(e) => setSelected(bookable.find((b) => b.title === e.target.value) ?? CUSTOM)}>
                    {bookable.map((b) => <option key={b.title}>{b.title}</option>)}
                  </Field>
                )}
                <div>
                  <p className="label">Booking type</p>
                  <div className="grid grid-cols-3 gap-3">
                    {BOOKING_TYPES.map(({ id, icon: I, text }) => (
                      <button key={id} type="button" onClick={() => set('bookingType', id)} aria-pressed={v.bookingType === id}
                        className={cx('rounded-2xl border p-3 text-left transition', v.bookingType === id ? 'border-navy bg-mist ring-1 ring-navy' : 'border-line hover:border-navy/40')}>
                        <I className="size-5 text-royal" />
                        <b className="mt-2 block font-display text-sm text-navy">{id}</b>
                        <span className="text-xs text-slate-muted">{text}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Start date" type="date" min={todayISO()} {...bind('from')} error={errors.from} />
                  <Field label="End date" type="date" min={v.from || todayISO()} {...bind('to')} error={errors.to} hint={nights ? `${nights} night${nights > 1 ? 's' : ''}` : undefined} />
                  <Field label="Adults" type="number" min="1" max="500" {...bind('adults')} error={errors.adults} />
                  <Field label="Children (under 12)" type="number" min="0" max="200" {...bind('children')} />
                </div>
                {v.bookingType !== 'Individual' && (
                  <DemoNotice>Group and corporate requests receive a tailored quotation with partner rates and a dedicated coordinator.</DemoNotice>
                )}
              </div>
            )}

            {step === 1 && (
              <div className="grid gap-5">
                <div className="grid gap-3 sm:grid-cols-2">
                  {[{ id: 'full', icon: CreditCard, title: 'Pay in full', text: 'After partners confirm' },
                    { id: 'instalments', icon: Wallet, title: 'Instalments', text: selected.instalments ? 'Deposit + monthly payments' : 'Not available for this item' }].map(({ id, icon: I, title, text }) => {
                    const disabled = id === 'instalments' && !selected.instalments;
                    return (
                      <button key={id} type="button" disabled={disabled} onClick={() => set('plan', id)} aria-pressed={v.plan === id}
                        className={cx('rounded-2xl border p-4 text-left transition disabled:cursor-not-allowed disabled:opacity-50', v.plan === id ? 'border-navy bg-mist ring-1 ring-navy' : 'border-line hover:border-navy/40')}>
                        <I className="size-5 text-royal" /><b className="mt-2 block font-display text-navy">{title}</b><span className="text-sm text-slate-muted">{text}</span>
                      </button>
                    );
                  })}
                </div>
                {v.plan === 'instalments' && (
                  <div className="rounded-3xl border border-line p-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <label className="block"><span className="label">Deposit: {v.deposit}%</span>
                        <input type="range" min="20" max="60" step="5" value={v.deposit} onChange={(e) => set('deposit', Number(e.target.value))} className="w-full accent-gold" /></label>
                      <label className="block"><span className="label">Monthly instalments: {v.months}</span>
                        <input type="range" min="2" max="12" value={v.months} onChange={(e) => set('months', Number(e.target.value))} className="w-full accent-gold" /></label>
                    </div>
                    <div className="mt-4 grid grid-cols-3 divide-x divide-line rounded-2xl bg-mist text-center">
                      <div className="p-3"><p className="text-xs text-slate-muted">Total</p><p className="font-display font-bold text-navy">{money(total)}</p></div>
                      <div className="p-3"><p className="text-xs text-slate-muted">Deposit</p><p className="font-display font-bold text-navy">{money(deposit)}</p></div>
                      <div className="p-3"><p className="text-xs text-slate-muted">Per month</p><p className="font-display font-bold text-navy">{money(monthly)}</p></div>
                    </div>
                    <p className="mt-3 text-xs text-slate-muted">Your trip is confirmed in full once the final instalment is paid.</p>
                  </div>
                )}
                <p className="flex items-center gap-2 text-sm text-slate-muted"><CalendarDays className="size-4" />Payment is only requested after every partner confirms availability.</p>
              </div>
            )}

            {step === 2 && (
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Full name" autoComplete="name" {...bind('name')} error={errors.name} />
                <Field label="Email" type="email" autoComplete="email" {...bind('email')} error={errors.email} />
                <Field label="Phone / WhatsApp (optional)" type="tel" autoComplete="tel" {...bind('phone')} error={errors.phone} />
                <Field label="Country of residence" autoComplete="country-name" {...bind('country')} />
                <Field as="textarea" rows="3" className="sm:col-span-2" label="Special requests (optional)" placeholder="Dietary needs, accessibility, celebrations…" {...bind('notes')} />
              </div>
            )}

            {step === 3 && (
              <div className="grid gap-5">
                <div className="overflow-hidden rounded-3xl border border-line">
                  {selected.image && <img src={selected.image} alt="" className="h-36 w-full object-cover" />}
                  <dl className="divide-y divide-line text-sm">
                    {[
                      ['Booking', selected.title], ['Type', `${v.bookingType} · ${selected.type}`], ['Dates', `${v.from} → ${v.to}${nights ? ` (${nights} nights)` : ''}`],
                      ['Travellers', `${v.adults} adults${Number(v.children) ? `, ${v.children} children` : ''}`],
                      ['Payment', v.plan === 'instalments' ? `${v.deposit}% deposit + ${v.months} × ${money(monthly)}` : 'Pay in full after confirmation'],
                      ['Lead traveller', `${v.name} · ${v.email}`],
                    ].map(([k, val]) => <div key={k} className="flex justify-between gap-4 px-5 py-3"><dt className="text-slate-muted">{k}</dt><dd className="text-right font-medium text-navy">{val}</dd></div>)}
                    <div className="flex justify-between gap-4 bg-mist px-5 py-4"><dt className="font-semibold">Estimated total</dt><dd className="font-display text-lg font-bold text-navy">{total ? money(total) : 'Quoted on request'}</dd></div>
                  </dl>
                </div>
                <Checkbox {...form.bindCheck('terms')} error={errors.terms} label={<>I accept the booking terms and understand this is a <b>request</b>, confirmed by partners before payment.</>} />
                <DemoNotice>Demonstration mode: submitting creates a sample request only. Nothing is reserved or charged.</DemoNotice>
              </div>
            )}
          </motion.div>
        </>
      )}
    </Modal>
  );
}

