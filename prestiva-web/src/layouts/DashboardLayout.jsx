import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Bell, LogOut, Menu, Search, X, ExternalLink } from 'lucide-react';
import { LogoMark } from '../components/common/Logo.jsx';
import { useApp } from '../context/AppContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { cx } from '../utils/format.js';

/**
 * Shared shell for the customer, partner and admin dashboards.
 * nav: [{ to, label, icon, end?, badge? }]
 */
export default function DashboardLayout({ nav, title, accent = 'Customer' }) {
  const { user, signOut } = useApp();
  const toast = useToast();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  const current = [...nav].sort((a, b) => b.to.length - a.to.length).find((n) => pathname.startsWith(n.to)) ?? nav[0];

  const Sidebar = (
    <div className="flex h-full flex-col">
      <Link to="/" className="flex items-center gap-3 px-6 py-6">
        <LogoMark className="size-9" />
        <span className="leading-none"><b className="block font-display tracking-[0.14em] text-white">PRESTIVA</b><span className="text-[10px] font-semibold tracking-[0.2em] text-gold-200 uppercase">{accent} portal</span></span>
      </Link>
      <nav className="flex-1 space-y-1 overflow-y-auto px-3" aria-label={`${accent} dashboard`}>
        {nav.map(({ to, label, icon: I, end, badge }) => (
          <NavLink key={to} to={to} end={end}
            className={({ isActive }) => cx('relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition', isActive ? 'text-navy' : 'text-white/70 hover:bg-white/5 hover:text-white')}>
            {({ isActive }) => (
              <>
                {isActive && <motion.span layoutId={`dash-active-${accent}`} className="absolute inset-0 rounded-xl bg-white" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                <I className="relative size-[18px]" />
                <span className="relative flex-1">{label}</span>
                {badge ? <span className="relative rounded-full bg-gold px-2 text-[11px] font-bold text-navy">{badge}</span> : null}
              </>
            )}
          </NavLink>
        ))}
      </nav>
      <div className="m-3 rounded-2xl bg-white/5 p-4">
        <p className="truncate text-sm font-semibold text-white">{user?.name}</p>
        <p className="truncate text-xs text-white/60">{user?.email}</p>
        <div className="mt-3 flex gap-2">
          <Link to="/" className="btn btn-glass btn-sm flex-1"><ExternalLink className="size-3.5" />Site</Link>
          <button onClick={() => { signOut(); navigate('/'); toast('Signed out', 'info'); }} className="btn btn-glass btn-sm flex-1"><LogOut className="size-3.5" />Sign out</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-svh bg-mist">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 bg-navy-950 lg:block">{Sidebar}</aside>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-navy-950/60" onClick={() => setOpen(false)} />
            <motion.aside initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', damping: 30, stiffness: 280 }} className="absolute inset-y-0 left-0 w-72 bg-navy-950">
              <button onClick={() => setOpen(false)} className="absolute top-5 right-4 text-white/70" aria-label="Close menu"><X className="size-5" /></button>
              {Sidebar}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-line bg-white/85 px-4 backdrop-blur-xl sm:px-8">
          <button onClick={() => setOpen(true)} className="grid size-10 place-items-center rounded-xl border border-line lg:hidden" aria-label="Open menu"><Menu className="size-5" /></button>
          <div className="min-w-0">
            <p className="truncate text-xs text-slate-muted">{title}</p>
            <h1 className="truncate text-lg font-semibold">{current.label}</h1>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <label className="relative hidden md:block">
              <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-muted" />
              <input placeholder="Search…" className="input h-10 min-h-10 w-64 pl-9 text-sm" aria-label="Search dashboard"
                onKeyDown={(e) => e.key === 'Enter' && toast(`Search for “${e.currentTarget.value}” runs against the API once connected.`, 'info')} />
            </label>
            <span className="badge hidden bg-gold-50 text-[#8a6d12] sm:inline-flex">Demo data</span>
            <button onClick={() => navigate(nav.find((n) => n.label === 'Notifications')?.to ?? pathname)} className="relative grid size-10 place-items-center rounded-xl border border-line bg-white" aria-label="Notifications">
              <Bell className="size-[18px]" /><span className="absolute top-2 right-2 size-2 rounded-full bg-red-500" />
            </button>
            <span className="grid size-10 place-items-center rounded-xl bg-navy font-display text-sm font-bold text-gold">{user?.name?.split(' ').map((w) => w[0]).slice(0, 2).join('')}</span>
          </div>
        </header>
        <AnimatePresence mode="wait">
          <motion.main key={pathname} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="p-4 sm:p-8">
            <Outlet />
          </motion.main>
        </AnimatePresence>
      </div>
    </div>
  );
}
