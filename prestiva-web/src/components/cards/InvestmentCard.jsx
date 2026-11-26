import { MapPin, Clock, BadgeDollarSign, Download, ArrowRight } from 'lucide-react';
import { StatusBadge } from '../common/Badges.jsx';
import { useToast } from '../../context/ToastContext.jsx';

/** Builds a plain-text project summary so "Download" produces a real file in the prototype. */
function downloadBrief(p) {
  const text = [
    `PRESTIVA LIMITED: PROJECT INFORMATION SHEET`,
    `STATUS: ${p.status.toUpperCase()} (not a verified offer or solicitation)`,
    '', `Project: ${p.title}`, `Category: ${p.category}`, `Location: ${p.location}`, `Indicative ticket: ${p.ticket}`,
    `Horizon: ${p.horizon}`, `Stage: ${p.stage}`, '', p.summary, '', 'Highlights:', ...p.highlights.map((h) => ` - ${h}`),
    '', 'Contact: invest@prestiva.co.tz',
  ].join('\n');
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: `prestiva-${p.id}.txt` });
  a.click();
  URL.revokeObjectURL(url);
}

export default function InvestmentCard({ project: p, onInquire, dark = false }) {
  const toast = useToast();
  return (
    <article className={dark ? 'group overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur transition hover:border-gold/50 hover:bg-white/[.08]' : 'card card-hover group'}>
      <div className="relative aspect-[16/9] overflow-hidden">
        <img src={p.image} alt="" loading="lazy" className="size-full object-cover transition duration-700 group-hover:scale-105" />
        <div className="absolute top-4 left-4 flex gap-1.5"><span className="badge bg-white/90 text-navy">{p.category}</span><StatusBadge status={p.status} /></div>
      </div>
      <div className="p-5">
        <h3 className={dark ? 'text-lg font-semibold text-white' : 'text-lg font-semibold'}>{p.title}</h3>
        <p className={dark ? 'mt-2 text-sm text-white/70' : 'mt-2 text-sm text-slate-muted'}>{p.summary}</p>
        <dl className={`mt-4 grid grid-cols-3 gap-2 text-xs ${dark ? 'text-white/70' : 'text-slate-muted'}`}>
          <div><dt className="flex items-center gap-1"><BadgeDollarSign className="size-3.5" />Ticket</dt><dd className={dark ? 'mt-0.5 font-semibold text-white' : 'mt-0.5 font-semibold text-navy'}>{p.ticket}</dd></div>
          <div><dt className="flex items-center gap-1"><Clock className="size-3.5" />Horizon</dt><dd className={dark ? 'mt-0.5 font-semibold text-white' : 'mt-0.5 font-semibold text-navy'}>{p.horizon}</dd></div>
          <div><dt className="flex items-center gap-1"><MapPin className="size-3.5" />Stage</dt><dd className={dark ? 'mt-0.5 font-semibold text-white' : 'mt-0.5 font-semibold text-navy'}>{p.stage}</dd></div>
        </dl>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <button onClick={() => { downloadBrief(p); toast('Project information sheet downloaded'); }} className={dark ? 'btn btn-glass btn-sm' : 'btn btn-outline btn-sm'}><Download className="size-4" />Project info</button>
          <button onClick={() => onInquire?.(p)} className="btn btn-gold btn-sm">Express interest <ArrowRight className="size-4" /></button>
        </div>
      </div>
    </article>
  );
}
