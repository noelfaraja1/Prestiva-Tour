import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, CornerDownLeft, ArrowRight } from 'lucide-react';
import { catalogService } from '../../services/catalogService.js';
import { Spinner } from '../common/States.jsx';

const SUGGESTIONS = ['Serengeti', 'Zanzibar', 'AFCON', 'Kilimanjaro', 'Resort', 'Airport transfer', 'Conference'];

/** Site-wide search overlay. Opens with the search button or Ctrl/⌘ + K. */
export default function CommandPalette({ open, onClose }) {
  const [q, setQ] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [active, setActive] = useState(0);
  const input = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return undefined;
    setTimeout(() => input.current?.focus(), 30);
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    if (!q.trim()) { setResults([]); return undefined; }
    setLoading(true);
    const id = setTimeout(() => catalogService.search(q).then((r) => { setResults(r.slice(0, 8)); setActive(0); setLoading(false); }), 180);
    return () => clearTimeout(id);
  }, [q]);

  const go = (to) => { onClose(); setQ(''); navigate(to); };
  const onKey = (e) => {
    if (e.key === 'Escape') onClose();
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    if (e.key === 'Enter') {
      if (results[active]) go(results[active].to);
      else if (q.trim()) go(`/search?q=${encodeURIComponent(q.trim())}`);
    }
  };

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[160] flex items-start justify-center px-4 pt-[12vh]">
          <motion.div className="absolute inset-0 bg-navy-950/70 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.div role="dialog" aria-modal="true" aria-label="Search Prestiva" initial={{ opacity: 0, y: -16, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10 }}
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-lift">
            <div className="flex items-center gap-3 border-b border-line px-5">
              <Search className="size-5 text-slate-muted" />
              <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey} placeholder="Search destinations, events, stays, tours…"
                className="h-16 flex-1 bg-transparent text-lg outline-none placeholder:text-slate-400" aria-label="Search" />
              {loading ? <Spinner className="size-5 text-royal" /> : <kbd className="hidden rounded-md border border-line px-2 py-1 text-xs text-slate-muted sm:block">Esc</kbd>}
            </div>
            <div className="max-h-[55vh] overflow-y-auto p-2">
              {!q.trim() && (
                <div className="p-4">
                  <p className="text-xs font-semibold uppercase tracking-widest text-slate-muted">Popular searches</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {SUGGESTIONS.map((s) => <button key={s} onClick={() => setQ(s)} className="chip">{s}</button>)}
                  </div>
                </div>
              )}
              {q.trim() && !loading && results.length === 0 && (
                <p className="p-6 text-center text-sm text-slate-muted">No results for “{q}”. Try a destination or event type.</p>
              )}
              {results.map((r, i) => (
                <button key={`${r.type}-${r.title}`} onMouseEnter={() => setActive(i)} onClick={() => go(r.to)}
                  className={`flex w-full items-center gap-4 rounded-2xl p-2.5 text-left transition ${i === active ? 'bg-mist' : ''}`}>
                  <img src={r.image} alt="" className="size-14 flex-none rounded-xl object-cover" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold text-navy">{r.title}</span>
                    <span className="block truncate text-sm text-slate-muted">{r.sub}</span>
                  </span>
                  <span className="badge bg-white text-slate-muted shadow-soft">{r.type}</span>
                  {i === active && <CornerDownLeft className="size-4 text-slate-muted" />}
                </button>
              ))}
              {q.trim() && results.length > 0 && (
                <button onClick={() => go(`/search?q=${encodeURIComponent(q.trim())}`)} className="mt-1 flex w-full items-center justify-center gap-2 rounded-2xl p-3 text-sm font-semibold text-royal hover:bg-mist">
                  See all results <ArrowRight className="size-4" />
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
