import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, ChevronLeft, ChevronRight, ChevronsUpDown, Search } from 'lucide-react';
import { EmptyState } from '../../components/common/States.jsx';
import { cx } from '../../utils/format.js';

export function Panel({ title, action, children, className, pad = true }) {
  return (
    <section className={cx('rounded-3xl border border-line bg-white shadow-soft', className)}>
      {title && <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-6 py-4"><h2 className="text-base font-semibold">{title}</h2>{action}</div>}
      <div className={pad ? 'p-6' : ''}>{children}</div>
    </section>
  );
}

export function StatCard({ label, value, delta, icon: I, tone = 'navy' }) {
  const tones = { navy: 'bg-navy text-gold', gold: 'bg-gold-50 text-gold', green: 'bg-forest-50 text-forest', blue: 'bg-mist text-royal-500' };
  const up = delta == null || delta >= 0;
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-line bg-white p-5 shadow-soft">
      <div className="flex items-start justify-between">
        <span className={cx('grid size-11 place-items-center rounded-2xl', tones[tone])}>{I && <I className="size-5" />}</span>
        {delta != null && <span className={cx('flex items-center gap-0.5 rounded-full px-2 py-1 text-xs font-semibold', up ? 'bg-forest-50 text-forest' : 'bg-red-50 text-red-600')}>{up ? <ArrowUpRight className="size-3.5" /> : <ArrowDownRight className="size-3.5" />}{Math.abs(delta)}%</span>}
      </div>
      <p className="mt-4 font-display text-2xl font-bold text-navy sm:text-3xl">{value}</p>
      <p className="mt-1 text-sm text-slate-muted">{label}</p>
    </motion.div>
  );
}

/** Animated bar chart (SVG). data: number[] · labels: string[] */
export function BarChart({ data, labels, format = (v) => v, height = 220, color = '#0A2342', highlight = '#D4AF37' }) {
  const [hover, setHover] = useState(null);
  const max = Math.max(...data) * 1.1;
  const w = 100 / data.length;
  const last = data.length - 1;
  return (
    <div className="relative">
      <svg viewBox={`0 0 100 ${height / 3}`} preserveAspectRatio="none" className="w-full" style={{ height }} role="img" aria-label="Bar chart">
        {[0.25, 0.5, 0.75].map((g) => <line key={g} x1="0" x2="100" y1={(height / 3) * g} y2={(height / 3) * g} stroke="#E3E8EF" strokeWidth="0.2" />)}
        {data.map((v, i) => {
          const h = (v / max) * (height / 3);
          return (
            <motion.rect key={i} x={i * w + w * 0.18} width={w * 0.64} rx="0.8" fill={i === hover || (hover == null && i === last) ? highlight : color}
              initial={{ y: height / 3, height: 0 }} whileInView={{ y: height / 3 - h, height: h }} viewport={{ once: true }} transition={{ delay: i * 0.04, duration: 0.6 }}
              onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} className="cursor-pointer" />
          );
        })}
      </svg>
      <div className="mt-2 flex text-[11px] text-slate-muted">{labels.map((l) => <span key={l} className="flex-1 text-center">{l}</span>)}</div>
      <p className="mt-3 text-sm text-slate-muted" aria-live="polite">{labels[hover ?? last]}: <b className="text-navy">{format(data[hover ?? last])}</b></p>
    </div>
  );
}

/** Smooth area/line chart (SVG). */
export function AreaChart({ data, labels, height = 200, color = '#123D70', format = (v) => v }) {
  const [hover, setHover] = useState(data.length - 1);
  const W = 600; const H = height;
  const max = Math.max(...data) * 1.15; const min = 0;
  const pts = data.map((v, i) => [(i / (data.length - 1)) * W, H - ((v - min) / (max - min)) * H]);
  const line = pts.reduce((d, [x, y], i) => {
    if (i === 0) return `M${x},${y}`;
    const [px, py] = pts[i - 1];
    const cx1 = px + (x - px) / 2;
    return `${d} C${cx1},${py} ${cx1},${y} ${x},${y}`;
  }, '');
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full overflow-visible" style={{ height }} role="img" aria-label="Trend chart"
        onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setHover(Math.round(((e.clientX - r.left) / r.width) * (data.length - 1))); }}>
        <defs><linearGradient id={`area-${color.slice(1)}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={color} stopOpacity=".28" /><stop offset="1" stopColor={color} stopOpacity="0" /></linearGradient></defs>
        <motion.path d={`${line} L${W},${H} L0,${H}Z`} fill={`url(#area-${color.slice(1)})`} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1 }} />
        <motion.path d={line} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: 'easeInOut' }} />
        <line x1={pts[hover][0]} x2={pts[hover][0]} y1="0" y2={H} stroke="#D4AF37" strokeDasharray="4 4" />
        <circle cx={pts[hover][0]} cy={pts[hover][1]} r="6" fill="#D4AF37" stroke="#fff" strokeWidth="3" />
      </svg>
      <div className="mt-2 flex text-[11px] text-slate-muted">{labels.map((l) => <span key={l} className="flex-1 text-center">{l}</span>)}</div>
      <p className="mt-3 text-sm text-slate-muted" aria-live="polite">{labels[hover]}: <b className="text-navy">{format(data[hover])}</b></p>
    </div>
  );
}

/** Donut chart with legend. data: [{label, value, color}] */
export function DonutChart({ data, centerLabel = 'Total' }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  const R = 42; const C = 2 * Math.PI * R;
  let offset = 0;
  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row">
      <svg viewBox="0 0 100 100" className="size-44 flex-none -rotate-90" role="img" aria-label="Distribution chart">
        <circle cx="50" cy="50" r={R} fill="none" stroke="#F5F7FA" strokeWidth="12" />
        {data.map((d, i) => {
          const len = (d.value / total) * C;
          const el = <motion.circle key={d.label} cx="50" cy="50" r={R} fill="none" stroke={d.color} strokeWidth="12" strokeDasharray={`${len} ${C - len}`} strokeDashoffset={-offset}
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }} />;
          offset += len;
          return el;
        })}
        <text x="50" y="47" textAnchor="middle" className="rotate-90" transform="rotate(90 50 50)" fontSize="7" fill="#5E6C84">{centerLabel}</text>
        <text x="50" y="58" textAnchor="middle" transform="rotate(90 50 50)" fontSize="11" fontWeight="700" fill="#0A2342">{total}%</text>
      </svg>
      <ul className="w-full space-y-2.5">
        {data.map((d) => (
          <li key={d.label} className="flex items-center gap-3 text-sm"><span className="size-3 rounded-full" style={{ background: d.color }} /><span className="flex-1 text-slate-muted">{d.label}</span><b className="text-navy">{d.value}%</b></li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Data table with search, status filter, sorting and pagination.
 * columns: [{ key, label, render?, sortable?, className? }]
 */
export function DataTable({ columns, rows, searchKeys = [], statusKey = 'status', pageSize = 6, actions, emptyText = 'No records found' }) {
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('All');
  const [sort, setSort] = useState(null);
  const [page, setPage] = useState(0);
  const statuses = ['All', ...new Set(rows.map((r) => r[statusKey]).filter(Boolean))];

  const filtered = useMemo(() => {
    let out = rows.filter((r) => (status === 'All' || r[statusKey] === status) && (!q || searchKeys.some((k) => String(r[k]).toLowerCase().includes(q.toLowerCase()))));
    if (sort) out = [...out].sort((a, b) => (a[sort.key] > b[sort.key] ? 1 : -1) * (sort.dir === 'asc' ? 1 : -1));
    return out;
  }, [rows, q, status, sort, searchKeys, statusKey]);

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = filtered.slice(page * pageSize, page * pageSize + pageSize);

  return (
    <div>
      <div className="flex flex-col gap-3 border-b border-line p-4 sm:flex-row sm:items-center">
        <label className="relative flex-1"><Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-muted" />
          <input value={q} onChange={(e) => { setQ(e.target.value); setPage(0); }} placeholder="Search…" className="input h-10 min-h-10 pl-9 text-sm" aria-label="Search table" /></label>
        <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(0); }} className="input h-10 min-h-10 w-auto text-sm" aria-label="Filter by status">
          {statuses.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="bg-mist/70 text-left text-xs tracking-wider text-slate-muted uppercase">
            <tr>
              {columns.map((c) => (
                <th key={c.key} className={cx('px-4 py-3 font-semibold', c.className)}>
                  {c.sortable !== false ? (
                    <button onClick={() => setSort((s) => ({ key: c.key, dir: s?.key === c.key && s.dir === 'asc' ? 'desc' : 'asc' }))} className="inline-flex items-center gap-1 uppercase hover:text-navy">
                      {c.label}<ChevronsUpDown className="size-3" />
                    </button>
                  ) : c.label}
                </th>
              ))}
              {actions && <th className="px-4 py-3 text-right">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {current.map((r, i) => (
              <motion.tr key={r.id ?? r.ref ?? i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }} className="border-t border-line hover:bg-mist/40">
                {columns.map((c) => <td key={c.key} className={cx('px-4 py-3.5', c.className)}>{c.render ? c.render(r) : r[c.key]}</td>)}
                {actions && <td className="px-4 py-3.5 text-right">{actions(r)}</td>}
              </motion.tr>
            ))}
          </tbody>
        </table>
        {current.length === 0 && <div className="p-6"><EmptyState title={emptyText} text="Try a different search or filter." /></div>}
      </div>
      <div className="flex items-center justify-between border-t border-line px-4 py-3 text-sm text-slate-muted">
        <span>{filtered.length} record{filtered.length === 1 ? '' : 's'}</span>
        <div className="flex items-center gap-2">
          <button onClick={() => setPage((p) => Math.max(0, p - 1))} disabled={page === 0} className="grid size-8 place-items-center rounded-lg border border-line disabled:opacity-40" aria-label="Previous page"><ChevronLeft className="size-4" /></button>
          <span>{page + 1} / {pages}</span>
          <button onClick={() => setPage((p) => Math.min(pages - 1, p + 1))} disabled={page >= pages - 1} className="grid size-8 place-items-center rounded-lg border border-line disabled:opacity-40" aria-label="Next page"><ChevronRight className="size-4" /></button>
        </div>
      </div>
    </div>
  );
}
