import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import { catalogService } from '../../services/catalogService.js';
import { EmptyState, CardSkeleton } from '../../components/common/States.jsx';
import useAsync from '../../hooks/useAsync.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { cx } from '../../utils/format.js';

export default function SearchPage() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const [input, setInput] = useState(q);
  const [type, setType] = useState('All');
  useEffect(() => setInput(q), [q]);
  useDocumentTitle(q ? `Search: ${q}` : 'Search');
  const { data, loading } = useAsync(() => catalogService.search(q), [q]);
  const types = ['All', ...new Set((data ?? []).map((r) => r.type))];
  const list = (data ?? []).filter((r) => type === 'All' || r.type === type);

  return (
    <div className="container-x pt-32 pb-20">
      <h1 className="text-3xl font-bold sm:text-4xl">Search Prestiva</h1>
      <form onSubmit={(e) => { e.preventDefault(); setParams(input.trim() ? { q: input.trim() } : {}); setType('All'); }} className="mt-6 flex max-w-2xl gap-2">
        <label className="relative flex-1"><Search className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-slate-muted" />
          <input value={input} onChange={(e) => setInput(e.target.value)} className="input h-13 rounded-2xl pl-11" placeholder="Destinations, events, stays, tours…" aria-label="Search" autoFocus /></label>
        <button className="btn btn-navy h-13 rounded-2xl">Search</button>
      </form>
      {q && !loading && <p className="mt-4 text-slate-muted">{list.length} result{list.length === 1 ? '' : 's'} for “{q}”</p>}
      {data?.length > 0 && <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto">{types.map((t) => <button key={t} onClick={() => setType(t)} aria-pressed={type === t} className={cx('chip', type === t && 'chip-active')}>{t}</button>)}</div>}
      <div className="mt-8">
        {loading ? <CardSkeleton count={3} /> : !q ? (
          <EmptyState icon={Search} title="What are you looking for?" text="Try “Zanzibar”, “safari”, “AFCON” or “resort”." />
        ) : list.length === 0 ? (
          <EmptyState title={`No results for “${q}”`} text="Check the spelling or try a broader term." action={<Link to="/explore" className="btn btn-navy">Browse destinations</Link>} />
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {list.map((r) => (
              <Link key={`${r.type}-${r.title}`} to={r.to} className="group flex items-center gap-4 rounded-3xl border border-line bg-white p-3 transition hover:border-navy hover:shadow-soft">
                <img src={r.image} alt="" className="size-24 flex-none rounded-2xl object-cover" />
                <span className="min-w-0 flex-1"><span className="badge bg-mist text-slate-muted">{r.type}</span><b className="mt-1.5 block truncate text-lg text-navy">{r.title}</b><span className="block truncate text-sm text-slate-muted">{r.sub}</span></span>
                <ArrowRight className="mr-2 size-5 text-slate-muted transition group-hover:translate-x-1 group-hover:text-navy" />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
