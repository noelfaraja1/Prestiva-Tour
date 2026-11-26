import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown } from 'lucide-react';
import { cx } from '../../utils/format.js';

/** Small accessible menu used for language, currency and the account menu. */
export default function Dropdown({ label, icon: IconCmp, options, value, onChange, buttonClass, align = 'right', ariaLabel, children }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', esc); };
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-haspopup="menu" aria-label={ariaLabel}
        className={cx('inline-flex h-10 items-center gap-1.5 rounded-full border px-3 text-[13px] font-semibold transition', buttonClass)}>
        {IconCmp && <IconCmp className="size-4" />}
        {label}
        <ChevronDown className={cx('size-3.5 transition', open && 'rotate-180')} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div role="menu" initial={{ opacity: 0, y: -6, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.15 }}
            className={cx('absolute top-full z-50 mt-2 min-w-52 overflow-hidden rounded-2xl border border-line bg-white p-1.5 text-ink shadow-lift', align === 'right' ? 'right-0' : 'left-0')}>
            {children ? children(() => setOpen(false)) : options.map((o) => (
              <button key={o.value} role="menuitemradio" aria-checked={o.value === value} type="button"
                onClick={() => { onChange(o.value); setOpen(false); }}
                className={cx('flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm hover:bg-mist', o.value === value && 'font-semibold text-navy')}>
                <span>{o.label}{o.hint && <span className="ml-2 text-xs text-slate-muted">{o.hint}</span>}</span>
                {o.value === value && <Check className="size-4 text-forest" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
