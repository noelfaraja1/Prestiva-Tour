import { Clock, MapPin } from 'lucide-react';
import Icon, { CATEGORY_ICONS } from '../common/Icon.jsx';
import { FavoriteButton, Rating } from '../common/Badges.jsx';
import { useApp } from '../../context/AppContext.jsx';
import { useBooking } from '../../context/BookingContext.jsx';

const durationLabel = (d) => (d < 1 ? 'Half day' : d === 1 ? 'Full day' : `${d} days`);

export default function ExperienceCard({ experience: x }) {
  const { money } = useApp();
  const { openBooking } = useBooking();
  return (
    <article className="card card-hover group flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img src={x.image} alt="" loading="lazy" className="size-full object-cover transition duration-700 group-hover:scale-105" />
        <span className="absolute top-4 left-4 badge bg-white/90 text-navy"><Icon name={CATEGORY_ICONS[x.category]} className="size-3.5" />{x.category}</span>
        <div className="absolute top-3 right-3"><FavoriteButton id={`exp:${x.slug}`} label={x.name} className="size-9" /></div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between text-sm text-slate-muted">
          <span className="flex items-center gap-1.5"><MapPin className="size-4" />{x.location}</span>
          <span className="flex items-center gap-1.5"><Clock className="size-4" />{durationLabel(x.duration)}</span>
        </div>
        <h3 className="mt-2 text-lg font-semibold">{x.name}</h3>
        <p className="mt-2 text-sm text-slate-muted">Includes: {x.includes.join(' · ')}</p>
        <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-4 mt-5">
          <div><Rating value={x.rating} /><p className="mt-1 font-display text-xl font-bold text-navy">{money(x.price)} <span className="text-xs font-normal text-slate-muted">pp</span></p></div>
          <button onClick={() => openBooking({ title: x.name, type: 'Experience', price: x.price, unit: 'person', instalments: x.price > 1000, image: x.image })} className="btn btn-navy btn-sm">Book</button>
        </div>
      </div>
    </article>
  );
}
