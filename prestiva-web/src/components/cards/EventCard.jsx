import { Link } from 'react-router-dom';
import { CalendarDays, MapPin, ArrowRight } from 'lucide-react';
import Icon, { CATEGORY_ICONS } from '../common/Icon.jsx';
import { FavoriteButton } from '../common/Badges.jsx';
import { formatDate } from '../../utils/format.js';

export default function EventCard({ event: e }) {
  const d = new Date(e.date);
  return (
    <article className="card card-hover group flex flex-col">
      <div className="relative aspect-[16/10] overflow-hidden">
        <img src={e.image} alt="" loading="lazy" className="size-full object-cover transition duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/50 to-transparent" />
        <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
          <span className="badge bg-gold text-navy"><Icon name={CATEGORY_ICONS[e.category]} className="size-3.5" />{e.category}</span>
          {e.illustrative && <span className="badge bg-navy-950/60 text-white backdrop-blur">Illustrative</span>}
        </div>
        <div className="absolute right-4 bottom-4 grid min-w-16 place-items-center rounded-2xl bg-white px-3 py-2 text-center shadow-soft">
          <b className="font-display text-xl leading-none text-navy">{d.toLocaleDateString('en-GB', { month: 'short' })}</b>
          <span className="mt-1 text-[11px] font-semibold tracking-wider text-slate-muted">{d.getFullYear()}</span>
        </div>
        <div className="absolute top-3 right-3"><FavoriteButton id={`event:${e.slug}`} label={e.name} className="size-9" /></div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg leading-snug font-semibold">{e.name}</h3>
        <div className="mt-3 space-y-1.5 text-sm text-slate-muted">
          <p className="flex items-center gap-2"><CalendarDays className="size-4 text-royal" />{e.dateLabel ?? formatDate(e.date)}</p>
          <p className="flex items-center gap-2"><MapPin className="size-4 text-royal" />{e.city}</p>
        </div>
        <Link to={`/events/${e.slug}`} className="btn btn-outline mt-5 w-full group-hover:border-navy group-hover:bg-navy group-hover:text-white">
          View details <ArrowRight className="size-4" />
        </Link>
      </div>
    </article>
  );
}
