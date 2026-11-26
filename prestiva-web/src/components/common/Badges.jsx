import { Star, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { cx } from '../../utils/format.js';

const STATUS = {
  green: ['Confirmed', 'Completed', 'Paid', 'Succeeded', 'Live', 'Active', 'Verified', 'Accepted', 'Published', 'Running', 'Resolved'],
  gold: ['Instalments', 'Due', 'Pending', 'Awaiting partner', 'Under review', 'Pending review', 'Quote sent', 'Scheduled', 'Pending verification', 'Open', 'Illustrative', 'Documents required'],
  red: ['Cancelled', 'Declined', 'Suspended', 'Refunded', 'Failed', 'Overdue'],
};

export function StatusBadge({ status }) {
  const tone = STATUS.green.includes(status) ? 'bg-forest-50 text-forest' : STATUS.gold.includes(status) ? 'bg-gold-50 text-[#8a6d12]' : STATUS.red.includes(status) ? 'bg-red-50 text-red-600' : 'bg-mist text-slate-muted';
  return <span className={cx('badge normal-case tracking-normal', tone)}><span className="size-1.5 rounded-full bg-current" />{status}</span>;
}

/** Star rating. Ratings in this prototype are demonstration data and say so. */
export function Rating({ value, reviews, light = false }) {
  return (
    <span className={cx('inline-flex items-center gap-1 text-sm', light ? 'text-white' : 'text-ink')} title="Demonstration rating">
      <Star className="size-4 fill-gold text-gold" aria-hidden="true" />
      <b className="font-semibold">{value.toFixed(1)}</b>
      {reviews != null && <span className={light ? 'text-white/70' : 'text-slate-muted'}>({reviews} · demo)</span>}
    </span>
  );
}

export function FavoriteButton({ id, label, className }) {
  const { isFavorite, toggleFavorite } = useApp();
  const toast = useToast();
  const on = isFavorite(id);
  return (
    <motion.button whileTap={{ scale: 0.85 }} type="button"
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleFavorite(id); toast(on ? `Removed ${label} from favourites` : `Saved ${label} to favourites`, 'info'); }}
      className={cx('grid size-10 place-items-center rounded-full bg-white/90 text-navy shadow-soft backdrop-blur transition hover:scale-105', className)}
      aria-pressed={on} aria-label={on ? `Remove ${label} from favourites` : `Save ${label} to favourites`}>
      <Heart className={cx('size-[18px] transition', on && 'fill-red-500 text-red-500')} />
    </motion.button>
  );
}
