import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { FavoriteButton, Rating } from '../common/Badges.jsx';
import { useApp } from '../../context/AppContext.jsx';

export default function PropertyCard({ property: p }) {
  const { money } = useApp();
  return (
    <article className="card card-hover group relative flex flex-col">
      <Link to={`/accommodation/${p.slug}`} className="relative block aspect-[4/3] overflow-hidden">
        <img src={p.image} alt={p.name} loading="lazy" className="size-full object-cover transition duration-700 group-hover:scale-105" />
        <span className="absolute top-4 left-4 badge bg-white/90 text-navy backdrop-blur">{p.type}</span>
      </Link>
      <div className="absolute top-3 right-3"><FavoriteButton id={`stay:${p.slug}`} label={p.name} className="size-9" /></div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <p className="flex min-w-0 items-center gap-1.5 truncate text-sm text-slate-muted"><MapPin className="size-4 flex-none" />{p.location}</p>
          <Rating value={p.rating} />
        </div>
        <h3 className="mt-2 text-lg font-semibold"><Link to={`/accommodation/${p.slug}`} className="hover:text-royal">{p.name}</Link></h3>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {p.amenities.slice(0, 3).map((a) => <span key={a} className="rounded-lg bg-mist px-2 py-1 text-xs text-slate-muted">{a}</span>)}
        </div>
        <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-4 mt-5">
          <p><span className="font-display text-xl font-bold text-navy">{money(p.price)}</span><span className="text-xs text-slate-muted"> / night · indicative</span></p>
          <Link to={`/accommodation/${p.slug}`} className="btn btn-navy btn-sm">View details</Link>
        </div>
      </div>
    </article>
  );
}
