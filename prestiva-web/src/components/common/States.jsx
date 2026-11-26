import { Link } from 'react-router-dom';
import { SearchX, AlertTriangle, Loader2, Info } from 'lucide-react';
import { cx } from '../../utils/format.js';

export function EmptyState({ title = 'Nothing found', text = 'Try adjusting your search or filters.', action, icon: IconCmp = SearchX, className }) {
  return (
    <div className={cx('col-span-full flex flex-col items-center rounded-3xl border border-dashed border-line bg-mist/50 px-6 py-14 text-center', className)}>
      <span className="grid size-14 place-items-center rounded-2xl bg-white text-royal shadow-soft"><IconCmp className="size-6" /></span>
      <h3 className="mt-4 text-lg font-semibold">{title}</h3>
      <p className="mt-1 max-w-md text-sm text-slate-muted">{text}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function ErrorState({ title = 'Something went wrong', text = 'We could not load this content. Please try again.', backTo }) {
  return (
    <EmptyState icon={AlertTriangle} title={title} text={text}
      action={backTo && <Link to={backTo} className="btn btn-navy">Go back</Link>} />
  );
}

export function CardSkeleton({ count = 6, className = 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3' }) {
  return (
    <div className={className} aria-busy="true" aria-label="Loading">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="overflow-hidden rounded-3xl border border-line bg-white">
          <div className="skeleton aspect-[16/11] rounded-none" />
          <div className="space-y-3 p-5"><div className="skeleton h-4 w-2/3" /><div className="skeleton h-3 w-1/2" /><div className="skeleton h-9 w-full" /></div>
        </div>
      ))}
    </div>
  );
}

export function Spinner({ className = 'size-4' }) {
  return <Loader2 className={cx('animate-spin', className)} aria-hidden="true" />;
}

/** Visible label for demonstration content, so mock data is never mistaken for live data. */
export function DemoNotice({ children, className }) {
  return (
    <p className={cx('flex items-start gap-2.5 rounded-2xl border border-gold/30 bg-gold-50 px-4 py-3 text-[13px] text-ink', className)}>
      <Info className="mt-0.5 size-4 flex-none text-gold" />
      <span>{children}</span>
    </p>
  );
}
