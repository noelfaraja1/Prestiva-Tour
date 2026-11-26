import { Search, X, SlidersHorizontal } from 'lucide-react';
import { cx } from '../../utils/format.js';

/**
 * Sticky search + category chips + sort/extra controls used by every marketplace page.
 * chips: string[] · active: string · children: extra controls (selects, range sliders)
 */
export default function FilterBar({ query, onQuery, placeholder = 'Search…', chips, active, onChip, children, count }) {
  return (
    <div className="sticky top-[76px] z-30 -mt-10 mb-10 rounded-3xl border border-line bg-white/95 p-3 shadow-lift backdrop-blur-xl sm:p-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <label className="relative min-w-0 flex-1">
          <Search className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-slate-muted" />
          <input value={query} onChange={(e) => onQuery(e.target.value)} placeholder={placeholder} className="input h-12 rounded-2xl pl-11" aria-label="Search" />
          {query && <button onClick={() => onQuery('')} className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-slate-muted hover:bg-mist" aria-label="Clear search"><X className="size-4" /></button>}
        </label>
        {children && <div className="flex flex-wrap items-center gap-2"><SlidersHorizontal className="hidden size-4 text-slate-muted sm:block" />{children}</div>}
      </div>
      {chips && (
        <div className="no-scrollbar mt-3 flex items-center gap-2 overflow-x-auto" role="group" aria-label="Categories">
          {chips.map((c) => <button key={c} onClick={() => onChip(c)} aria-pressed={active === c} className={cx('chip', active === c && 'chip-active')}>{c}</button>)}
          {count != null && <span className="ml-auto flex-none pl-3 text-sm whitespace-nowrap text-slate-muted">{count} result{count === 1 ? '' : 's'}</span>}
        </div>
      )}
    </div>
  );
}

export function SelectControl({ label, value, onChange, options }) {
  return (
    <label className="flex items-center">
      <span className="sr-only">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="input h-12 w-auto rounded-2xl pr-8 text-sm" aria-label={label}>
        {options.map((o) => (typeof o === 'string' ? <option key={o}>{o}</option> : <option key={o.value} value={o.value}>{o.label}</option>))}
      </select>
    </label>
  );
}
