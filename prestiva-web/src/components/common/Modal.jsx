import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { cx } from '../../utils/format.js';

/** Accessible modal: Escape closes, focus moves inside and is restored, background scroll locks. */
export default function Modal({ open, onClose, title, subtitle, children, size = 'md', footer }) {
  const panel = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const previous = document.activeElement;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && panel.current) {
        const f = panel.current.querySelectorAll('a[href],button:not([disabled]),input,select,textarea,[tabindex="0"]');
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    setTimeout(() => panel.current?.querySelector('input,select,textarea,button:not([data-close])')?.focus(), 50);
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', onKey); previous?.focus?.(); };
  }, [open, onClose]);

  const widths = { sm: 'max-w-md', md: 'max-w-xl', lg: 'max-w-3xl', xl: 'max-w-5xl' };

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[150] flex items-end justify-center sm:items-center sm:p-6">
          <motion.div className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.div ref={panel} role="dialog" aria-modal="true" aria-label={title}
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 30 }} transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className={cx('relative flex max-h-[92svh] w-full flex-col overflow-hidden rounded-t-4xl bg-white shadow-lift sm:rounded-4xl', widths[size])}>
            <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5 sm:px-8">
              <div>
                <h2 className="text-xl font-bold">{title}</h2>
                {subtitle && <p className="mt-1 text-sm text-slate-muted">{subtitle}</p>}
              </div>
              <button data-close onClick={onClose} className="grid size-10 flex-none place-items-center rounded-full border border-line hover:border-navy" aria-label="Close"><X className="size-4" /></button>
            </div>
            <div className="overflow-y-auto px-6 py-6 sm:px-8">{children}</div>
            {footer && <div className="border-t border-line bg-mist/60 px-6 py-4 sm:px-8">{footer}</div>}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
