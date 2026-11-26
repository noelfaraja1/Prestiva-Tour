import { useMemo, useState } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, CalendarCheck, Package, Receipt, Wallet, Heart, Bell, UserCog, LifeBuoy, Plane, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout.jsx';
import { Panel, StatCard, DataTable } from '../shared/Widgets.jsx';
import { StatusBadge } from '../../components/common/Badges.jsx';
import Field from '../../components/common/Field.jsx';
import { DemoNotice, EmptyState } from '../../components/common/States.jsx';
import DestinationCard from '../../components/cards/DestinationCard.jsx';
import EventCard from '../../components/cards/EventCard.jsx';
import PropertyCard from '../../components/cards/PropertyCard.jsx';
import PackageCard from '../../components/cards/PackageCard.jsx';
import { customerBookings, instalmentPlans, payments, notifications as seedNotifications, supportTickets } from '../../data/dashboard.js';
import { destinations, events, properties, packages } from '../../data/catalog.js';
import { useApp } from '../../context/AppContext.jsx';
import { useBooking } from '../../context/BookingContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import useForm, { required, email } from '../../hooks/useForm.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { cx, formatDate } from '../../utils/format.js';

const NAV = [
  { to: '/account', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/account/bookings', label: 'My bookings', icon: CalendarCheck },
  { to: '/account/packages', label: 'My packages', icon: Package },
  { to: '/account/payments', label: 'Payment history', icon: Receipt },
  { to: '/account/instalments', label: 'Instalments', icon: Wallet },
  { to: '/account/saved', label: 'Saved', icon: Heart },
  { to: '/account/notifications', label: 'Notifications', icon: Bell, badge: 2 },
  { to: '/account/profile', label: 'Profile settings', icon: UserCog },
  { to: '/account/support', label: 'Support', icon: LifeBuoy },
];

function useAllBookings() {
  const { requests } = useBooking();
  return useMemo(() => [...requests, ...customerBookings], [requests]);
}

function Overview() {
  useDocumentTitle('My dashboard');
  const { user, money, favorites } = useApp();
  const bookings = useAllBookings();
  const plan = instalmentPlans[0];
  const paid = plan.schedule.filter((s) => s.status === 'Paid').reduce((a, s) => a + s.amount, 0);
  const pct = Math.round((paid / plan.total) * 100);
  const next = customerBookings[0];
  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-4xl bg-navy-950 p-7 text-white sm:p-9">
        <img src={next.image} alt="" className="absolute inset-0 size-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/80 to-transparent" />
        <div className="relative">
          <p className="text-sm text-gold-200">Karibu tena, {user.name.split(' ')[0]}</p>
          <h2 className="mt-2 text-3xl font-bold text-white">Your next adventure: {next.item}</h2>
          <p className="mt-2 flex items-center gap-2 text-white/75"><Plane className="size-4" />{next.dates} · {next.guests} travellers</p>
          <div className="mt-6 flex flex-wrap gap-3"><Link to="/account/bookings" className="btn btn-gold">View itinerary</Link><Link to="/explore" className="btn btn-glass">Plan another trip</Link></div>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Active bookings" value={bookings.filter((b) => b.status !== 'Completed').length} icon={CalendarCheck} />
        <StatCard label="Instalment progress" value={`${pct}%`} icon={Wallet} tone="gold" />
        <StatCard label="Total paid" value={money(payments.filter((p) => p.status === 'Succeeded').reduce((a, p) => a + p.amount, 0))} icon={Receipt} tone="green" />
        <StatCard label="Saved items" value={favorites.length} icon={Heart} tone="blue" />
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <Panel title="Recent bookings" action={<Link to="/account/bookings" className="text-sm font-semibold text-royal">View all</Link>} pad={false}>
          <ul className="divide-y divide-line">
            {bookings.slice(0, 4).map((b) => (
              <li key={b.ref} className="flex items-center gap-4 px-6 py-4">
                {b.image ? <img src={b.image} alt="" className="size-14 rounded-2xl object-cover" /> : <span className="size-14 rounded-2xl bg-mist" />}
                <div className="min-w-0 flex-1"><p className="truncate font-semibold text-navy">{b.item}</p><p className="text-sm text-slate-muted">{b.ref} · {b.dates}</p></div>
                <StatusBadge status={b.status} />
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Instalment plan" action={<Link to="/account/instalments" className="text-sm font-semibold text-royal">Details</Link>}>
          <p className="font-semibold text-navy">{plan.item}</p>
          <div className="mt-4 h-3 overflow-hidden rounded-full bg-mist"><motion.div className="h-full rounded-full bg-gradient-to-r from-gold to-gold-400" initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 1.2 }} /></div>
          <div className="mt-2 flex justify-between text-sm text-slate-muted"><span>{money(paid)} paid</span><span>{money(plan.total)}</span></div>
          <div className="mt-5 rounded-2xl bg-gold-50 p-4"><p className="text-sm text-slate-muted">Next payment</p><p className="font-display text-xl font-bold text-navy">{money(plan.schedule.find((s) => s.status === 'Due').amount)} · {formatDate(plan.schedule.find((s) => s.status === 'Due').due)}</p></div>
        </Panel>
      </div>
    </div>
  );
}

function Bookings() {
  useDocumentTitle('My bookings');
  const { money } = useApp();
  const rows = useAllBookings();
  const toast = useToast();
  return (
    <div className="space-y-4">
      <DemoNotice>Bookings include sample data and any demo requests you submitted on the site. Nothing here is a real reservation.</DemoNotice>
      <Panel pad={false}>
        <DataTable rows={rows} searchKeys={['ref', 'item', 'type']}
          columns={[
            { key: 'item', label: 'Booking', render: (b) => <div className="flex items-center gap-3">{b.image && <img src={b.image} alt="" className="size-10 rounded-xl object-cover" />}<div><b className="block text-navy">{b.item}</b><span className="text-xs text-slate-muted">{b.ref}</span></div></div> },
            { key: 'type', label: 'Type' }, { key: 'dates', label: 'Dates' }, { key: 'guests', label: 'Guests' },
            { key: 'total', label: 'Total', render: (b) => money(b.total) }, { key: 'status', label: 'Status', render: (b) => <StatusBadge status={b.status} /> },
          ]}
          actions={(b) => <button onClick={() => toast(`Itinerary for ${b.ref} will download once the API is connected.`, 'info')} className="btn btn-outline btn-sm">Itinerary</button>} />
      </Panel>
    </div>
  );
}

function MyPackages() {
  useDocumentTitle('My packages');
  return (
    <div className="space-y-6">
      <Panel title="Booked packages">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <img src={packages[0].image} alt="" className="h-32 w-full rounded-2xl object-cover sm:w-52" />
          <div className="flex-1"><h3 className="text-xl font-semibold">{packages[0].name}</h3><p className="text-sm text-slate-muted">PRV-7Q2K9A · 12 – 19 Jul 2027 · 2 travellers</p>
            <ol className="mt-3 flex flex-wrap gap-2">{packages[0].itinerary.map((d, i) => <li key={d} className="rounded-full bg-mist px-3 py-1 text-xs"><b className="text-gold">Day {i + 1}</b> {d}</li>)}</ol></div>
          <StatusBadge status="Instalments" />
        </div>
      </Panel>
      <h2 className="text-lg font-semibold">Recommended for you</h2>
      <div className="grid gap-6 md:grid-cols-2 2xl:grid-cols-3">{packages.slice(1, 4).map((p) => <PackageCard key={p.slug} pkg={p} />)}</div>
    </div>
  );
}

function Payments() {
  useDocumentTitle('Payment history');
  const { money } = useApp();
  return (
    <Panel pad={false}>
      <DataTable rows={payments} searchKeys={['id', 'ref', 'method']}
        columns={[{ key: 'id', label: 'Payment' }, { key: 'date', label: 'Date', render: (p) => formatDate(p.date) }, { key: 'ref', label: 'Booking' }, { key: 'method', label: 'Method' },
          { key: 'amount', label: 'Amount', render: (p) => <b className="text-navy">{money(p.amount)}</b> }, { key: 'status', label: 'Status', render: (p) => <StatusBadge status={p.status} /> }]} />
    </Panel>
  );
}

function Instalments() {
  useDocumentTitle('Instalments');
  const { money } = useApp();
  const toast = useToast();
  const [plan, setPlan] = useState(instalmentPlans[0]);
  const paid = plan.schedule.filter((s) => s.status === 'Paid').reduce((a, s) => a + s.amount, 0);
  const pay = () => {
    setPlan((p) => {
      const idx = p.schedule.findIndex((s) => s.status === 'Due');
      return { ...p, schedule: p.schedule.map((s, i) => (i === idx ? { ...s, status: 'Paid' } : i === idx + 1 ? { ...s, status: 'Due' } : s)) };
    });
    toast('Demo payment recorded. No money was charged.');
  };
  const due = plan.schedule.find((s) => s.status === 'Due');
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Plan total" value={money(plan.total)} icon={Package} />
        <StatCard label="Paid so far" value={money(paid)} icon={CheckCircle2} tone="green" />
        <StatCard label="Remaining" value={money(plan.total - paid)} icon={Clock} tone="gold" />
      </div>
      <Panel title={plan.item} action={due && <button onClick={pay} className="btn btn-gold btn-sm">Pay {money(due.amount)} now (demo)</button>}>
        <div className="mb-6 h-3 overflow-hidden rounded-full bg-mist"><motion.div className="h-full rounded-full bg-gradient-to-r from-gold to-gold-400" animate={{ width: `${(paid / plan.total) * 100}%` }} transition={{ duration: 0.8 }} /></div>
        <ol className="relative space-y-4 border-l-2 border-line pl-6">
          {plan.schedule.map((s) => (
            <li key={s.label} className="relative">
              <span className={cx('absolute top-1 -left-[31px] grid size-4 place-items-center rounded-full ring-4 ring-white', s.status === 'Paid' ? 'bg-forest' : s.status === 'Due' ? 'bg-gold' : 'bg-line')} />
              <div className="flex flex-wrap items-center justify-between gap-2"><div><b className="text-navy">{s.label}</b><p className="text-sm text-slate-muted">Due {formatDate(s.due)}</p></div><div className="flex items-center gap-3"><b>{money(s.amount)}</b><StatusBadge status={s.status} /></div></div>
            </li>
          ))}
        </ol>
      </Panel>
      {!due && <DemoNotice>All instalments paid. Your vouchers would now be issued.</DemoNotice>}
    </div>
  );
}

function Saved() {
  useDocumentTitle('Saved');
  const { favorites } = useApp();
  const savedDest = destinations.filter((d) => favorites.includes(`dest:${d.slug}`));
  const savedEvents = events.filter((e) => favorites.includes(`event:${e.slug}`));
  const savedStays = properties.filter((p) => favorites.includes(`stay:${p.slug}`));
  const savedPkgs = packages.filter((p) => favorites.includes(`pkg:${p.slug}`));
  if (!favorites.length) return <EmptyState icon={Heart} title="Nothing saved yet" text="Tap the heart on any destination, event, stay or package to save it here." action={<Link to="/explore" className="btn btn-navy">Start exploring <ArrowRight className="size-4" /></Link>} />;
  return (
    <div className="space-y-8">
      {[['Saved destinations', savedDest, (d) => <DestinationCard key={d.slug} destination={d} />], ['Saved events', savedEvents, (e) => <EventCard key={e.slug} event={e} />],
        ['Saved stays', savedStays, (p) => <PropertyCard key={p.slug} property={p} />], ['Saved packages', savedPkgs, (p) => <PackageCard key={p.slug} pkg={p} />]].map(([title, list, render]) => list.length > 0 && (
        <section key={title}><h2 className="mb-4 text-lg font-semibold">{title}</h2><div className="grid gap-6 md:grid-cols-2 2xl:grid-cols-3">{list.map(render)}</div></section>
      ))}
    </div>
  );
}

function Notifications() {
  useDocumentTitle('Notifications');
  const [items, setItems] = useState(seedNotifications);
  return (
    <Panel title="Notifications" action={<button onClick={() => setItems((n) => n.map((x) => ({ ...x, unread: false })))} className="text-sm font-semibold text-royal">Mark all as read</button>} pad={false}>
      {items.length === 0 ? <div className="p-6"><EmptyState icon={Bell} title="You’re all caught up" text="New updates will appear here." /></div> : (
        <ul className="divide-y divide-line">
          {items.map((n) => (
            <li key={n.id} className={cx('flex gap-4 px-6 py-4', n.unread && 'bg-gold-50/50')}>
              <span className={cx('mt-1.5 size-2.5 flex-none rounded-full', n.unread ? 'bg-gold' : 'bg-line')} />
              <div className="flex-1"><p className="font-semibold text-navy">{n.title}</p><p className="text-sm text-slate-muted">{n.text}</p><p className="mt-1 text-xs text-slate-muted">{n.time}</p></div>
              <button onClick={() => setItems((all) => all.filter((x) => x.id !== n.id))} className="self-start text-xs text-slate-muted hover:text-red-600">Dismiss</button>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}

function Profile() {
  useDocumentTitle('Profile settings');
  const { user, setUser, currency, setCurrency, lang, setLang } = useApp();
  const toast = useToast();
  const form = useForm({ name: user.name, email: user.email, phone: '', country: '', marketing: true }, { name: required('Name'), email });
  const save = form.handleSubmit(async (v) => { setUser({ ...user, name: v.name, email: v.email }); toast('Profile saved (stored in this browser only)'); });
  return (
    <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
      <Panel title="Personal details">
        <form onSubmit={save} noValidate className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name" {...form.bind('name')} error={form.errors.name} />
          <Field label="Email" type="email" {...form.bind('email')} error={form.errors.email} />
          <Field label="Phone" type="tel" {...form.bind('phone')} />
          <Field label="Country" {...form.bind('country')} />
          <button className="btn btn-navy sm:col-span-2 sm:justify-self-start">Save changes</button>
        </form>
      </Panel>
      <Panel title="Preferences">
        <div className="space-y-4">
          <Field as="select" label="Language" value={lang} onChange={(e) => setLang(e.target.value)}><option value="en">English</option><option value="sw">Kiswahili</option><option value="fr">Français</option></Field>
          <Field as="select" label="Currency" value={currency} onChange={(e) => setCurrency(e.target.value)}>{['USD', 'TZS', 'EUR', 'GBP', 'KES'].map((c) => <option key={c}>{c}</option>)}</Field>
          <button onClick={() => toast('Password changes use the reset flow in demo mode.', 'info')} className="btn btn-outline w-full">Change password</button>
        </div>
      </Panel>
    </div>
  );
}

function Support() {
  useDocumentTitle('Support');
  const toast = useToast();
  const [tickets, setTickets] = useState(supportTickets);
  const form = useForm({ subject: '', message: '' }, { subject: required('Subject'), message: required('Message') });
  const submit = form.handleSubmit(async (v) => {
    setTickets((t) => [{ id: `SUP-${200 + t.length + 5}`, subject: v.subject, status: 'Open', updated: new Date().toISOString().slice(0, 10) }, ...t]);
    form.reset(); toast('Support request created (demo)');
  });
  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_1.2fr]">
      <Panel title="New support request">
        <form onSubmit={submit} noValidate className="space-y-4">
          <Field label="Subject" {...form.bind('subject')} error={form.errors.subject} />
          <Field as="textarea" rows="5" label="How can we help?" {...form.bind('message')} error={form.errors.message} />
          <button className="btn btn-gold">Submit request</button>
        </form>
      </Panel>
      <Panel title="Your requests" pad={false}>
        <ul className="divide-y divide-line">{tickets.map((t) => <li key={t.id} className="flex items-center justify-between gap-4 px-6 py-4"><div><b className="text-navy">{t.subject}</b><p className="text-xs text-slate-muted">{t.id} · updated {formatDate(t.updated)}</p></div><StatusBadge status={t.status} /></li>)}</ul>
      </Panel>
    </div>
  );
}

export default function CustomerDashboard() {
  return (
    <Routes>
      <Route element={<DashboardLayout nav={NAV} title="Customer dashboard" accent="Customer" />}>
        <Route index element={<Overview />} />
        <Route path="bookings" element={<Bookings />} />
        <Route path="packages" element={<MyPackages />} />
        <Route path="payments" element={<Payments />} />
        <Route path="instalments" element={<Instalments />} />
        <Route path="saved" element={<Saved />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="profile" element={<Profile />} />
        <Route path="support" element={<Support />} />
        <Route path="*" element={<EmptyState title="Page not found" action={<Link to="/account" className="btn btn-navy">Back to overview</Link>} />} />
      </Route>
    </Routes>
  );
}
