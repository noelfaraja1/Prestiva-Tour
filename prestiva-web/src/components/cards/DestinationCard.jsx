import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { FavoriteButton } from '../common/Badges.jsx';
import { useApp } from '../../context/AppContext.jsx';
import { cx } from '../../utils/format.js';

export default function DestinationCard({ destination: d, tall = false, className }) {
  const { money } = useApp();
  return (
    <motion.div whileHover="hover" className={cx('group relative isolate overflow-hidden rounded-3xl bg-navy', tall ? 'min-h-[420px]' : 'min-h-[300px]', className)}>
      <Link to={`/explore/${d.slug}`} className="absolute inset-0 z-10" aria-label={`Explore ${d.name}`} />
      <motion.img src={d.image} alt={d.name} loading="lazy" variants={{ hover: { scale: 1.08 } }} transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
        className="absolute inset-0 -z-10 size-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950/95 via-navy-950/30 to-transparent" />
      <div className="absolute top-4 right-4 z-20"><FavoriteButton id={`dest:${d.slug}`} label={d.name} /></div>
      <span className="absolute top-4 left-4 badge bg-white/15 text-white backdrop-blur-md">{d.category}</span>
      <div className="flex h-full flex-col justify-end p-6 text-white">
        <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-200"><MapPin className="size-3.5" />{d.region}</p>
        <h3 className="mt-2 text-2xl font-bold text-white">{d.name}</h3>
        <motion.p variants={{ hover: { opacity: 1, height: 'auto' } }} initial={{ opacity: 0.85 }} className="mt-2 line-clamp-2 text-sm text-white/80">{d.summary}</motion.p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-sm text-white/80">Trips from <b className="text-white">{money(d.fromPrice)}</b></span>
          <motion.span variants={{ hover: { rotate: -45, backgroundColor: '#D4AF37', color: '#0A2342' } }}
            className="grid size-11 place-items-center rounded-full border border-white/30 bg-white/10 backdrop-blur"><ArrowUpRight className="size-5 rotate-45" /></motion.span>
        </div>
      </div>
    </motion.div>
  );
}
