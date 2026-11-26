import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Sparkles, CalendarDays, Users, Search, Minus, Plus } from 'lucide-react';
import { destinations } from '../../data/catalog.js';
import { todayISO, cx } from '../../utils/format.js';
import { useToast } from '../../context/ToastContext.jsx';

const TYPES = [
  { value: 'accommodation', label: 'Accommodation' },
  { value: 'experiences', label: 'Tours & experiences' },
  { value: 'events', label: 'Events' },
  { value: 'packages', label: 'Travel packages' },
  { value: 'transport', label: 'Transport' },
];

function Stepper({ label, value, onChange, min = 0 }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2">
      <span className="text-sm font-medium text-navy">{label}</span>
      <span className="flex items-center gap-3">
        <button type="button" onClick={() => onChange(Math.max(min, value - 1))} className="grid size-8 place-items-center rounded-full border border-line hover:border-navy disabled:opacity-40" disabled={value <= min} aria-label={`Fewer ${label}`}><Minus className="size-3.5" /></button>
        <span className="w-5 text-center font-semibold">{value}</span>
        <button type="button" onClick={() => onChange(value + 1)} className="grid size-8 place-items-center rounded-full border border-line hover:border-navy" aria-label={`More ${label}`}><Plus className="size-3.5" /></button>
      </span>
    </div>
  );
}

/** Premium hero search: destination, experience type, dates and guests. Routes to the right marketplace with filters. */
export default function SearchPanel({ className }) {
  const navigate = useNavigate();
  const toast = useToast();
  const [s, setS] = useState({ destination: '', type: 'accommodation', from: '', to: '', adults: 2, children: 0 });
  const [guestsOpen, setGuestsOpen] = useState(false);
  const up = (k) => (e) => setS((x) => ({ ...x, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (s.from && s.to && s.to < s.from) { toast('Check-out must be after check-in', 'error'); return; }
    const params = new URLSearchParams();
    if (s.destination) params.set('destination', s.destination);
    if (s.from) params.set('from', s.from);
    if (s.to) params.set('to', s.to);
    params.set('guests', String(s.adults + s.children));
    navigate(`/${s.type}?${params}`);
  };

  const cell = 'group relative flex min-w-0 flex-col justify-center gap-0.5 rounded-2xl px-4 py-3 transition hover:bg-mist focus-within:bg-mist';
  const lbl = 'flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-muted';
  const ctl = 'w-full min-w-0 bg-transparent text-[15px] font-medium text-navy outline-none';

  return (
    <form onSubmit={submit} className={cx('grid gap-1 rounded-[28px] bg-white p-2 shadow-lift ring-1 ring-black/5 md:grid-cols-2 lg:grid-cols-[1.3fr_1.2fr_1fr_1fr_1fr_auto]', className)} aria-label="Search trips">
      <label className={cell}><span className={lbl}><MapPin className="size-3.5" />Destination</span>
        <select value={s.destination} onChange={up('destination')} className={ctl}>
          <option value="">All of Tanzania</option>
          {destinations.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}
        </select>
      </label>
      <label className={cell}><span className={lbl}><Sparkles className="size-3.5" />Experience</span>
        <select value={s.type} onChange={up('type')} className={ctl}>{TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}</select>
      </label>
      <label className={cell}><span className={lbl}><CalendarDays className="size-3.5" />Check-in</span>
        <input type="date" min={todayISO()} value={s.from} onChange={up('from')} className={ctl} />
      </label>
      <label className={cell}><span className={lbl}><CalendarDays className="size-3.5" />Check-out</span>
        <input type="date" min={s.from || todayISO()} value={s.to} onChange={up('to')} className={ctl} />
      </label>
      <div className={cell}>
        <span className={lbl}><Users className="size-3.5" />Guests</span>
        <button type="button" onClick={() => setGuestsOpen((o) => !o)} aria-expanded={guestsOpen} className={cx(ctl, 'text-left')}>
          {s.adults} adult{s.adults > 1 ? 's' : ''}{s.children ? `, ${s.children} child${s.children > 1 ? 'ren' : ''}` : ''}
        </button>
        {guestsOpen && (
          <div className="absolute top-full left-0 z-30 mt-2 w-64 rounded-2xl border border-line bg-white p-4 shadow-lift">
            <Stepper label="Adults" min={1} value={s.adults} onChange={(v) => setS((x) => ({ ...x, adults: v }))} />
            <Stepper label="Children" value={s.children} onChange={(v) => setS((x) => ({ ...x, children: v }))} />
            <button type="button" onClick={() => setGuestsOpen(false)} className="btn btn-navy btn-sm mt-3 w-full">Done</button>
          </div>
        )}
      </div>
      <button type="submit" className="btn btn-gold btn-lg h-auto min-h-14 rounded-2xl md:col-span-2 lg:col-span-1"><Search className="size-5" /><span className="lg:sr-only xl:not-sr-only">Search</span></button>
    </form>
  );
}
