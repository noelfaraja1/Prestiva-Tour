import { Link } from 'react-router-dom';
import { Check, Clock, Wallet } from 'lucide-react';
import { FavoriteButton } from '../common/Badges.jsx';
import { useApp } from '../../context/AppContext.jsx';
import { useBooking } from '../../context/BookingContext.jsx';

export default function PackageCard({ pkg: p }) {
  const { money } = useApp();
  const { openBooking } = useBooking();
  const monthly = Math.round((p.price * 0.75) / 6);
  return (
    <article className="card card-hover group relative flex flex-col">
      <div className="relative aspect-[16/11] overflow-hidden">
        <img src={p.image} alt="" loading="lazy" className="size-full object-cover transition duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
        <div className="absolute top-4 left-4 flex gap-1.5">
          <span className="badge bg-gold text-navy">{p.badge}</span>
          <span className="badge bg-navy-950/60 text-white backdrop-blur"><Clock className="size-3" />{p.duration} days</span>
        </div>
        <div className="absolute top-3 right-3"><FavoriteButton id={`pkg:${p.slug}`} label={p.name} className="size-9" /></div>
        <h3 className="absolute inset-x-5 bottom-4 text-xl font-bold text-white">{p.name}</h3>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <ul className="space-y-2 text-sm text-ink">
          {p.includes.map((x) => <li key={x} className="flex gap-2"><Check className="mt-0.5 size-4 flex-none text-forest" />{x}</li>)}
        </ul>
        <div className="mt-auto pt-5">
          <div className="flex items-end justify-between gap-3 border-t border-line pt-4">
            <div>
              <p className="text-xs text-slate-muted">From, per person (indicative)</p>
              <p className="font-display text-2xl font-bold text-navy">{money(p.price)}</p>
              {p.instalments && <p className="flex items-center gap-1 text-xs font-semibold text-forest"><Wallet className="size-3.5" />or {money(monthly)}/mo after deposit</p>}
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Link to={`/packages?package=${p.slug}`} className="btn btn-outline btn-sm">Customise</Link>
            <button onClick={() => openBooking({ title: p.name, type: 'Package', price: p.price, unit: 'person', instalments: p.instalments, image: p.image })} className="btn btn-gold btn-sm">Book package</button>
          </div>
        </div>
      </div>
    </article>
  );
}
