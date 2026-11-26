import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, Globe, UserRound, LayoutDashboard, LogOut, Heart } from 'lucide-react';
import Logo from '../common/Logo.jsx';
import Dropdown from './Dropdown.jsx';
import CommandPalette from './CommandPalette.jsx';
import { NAV_ITEMS, dashboardPath } from './navItems.js';
import { useApp } from '../../context/AppContext.jsx';
import { useBooking } from '../../context/BookingContext.jsx';
import { LANGUAGES } from '../../utils/i18n.js';
import { CURRENCIES, cx } from '../../utils/format.js';
import SocialIcons from '../common/SocialIcons.jsx';

export default function Navbar() {
  const { t, lang, setLang, currency, setCurrency, user, signOut, favorites } = useApp();
  const { openBooking } = useBooking();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  // Transparent over the home hero, solid everywhere else or after scrolling.
  const overHero = pathname === '/' || ['/explore', '/events', '/accommodation', '/transport', '/experiences', '/packages', '/investment', '/advertising', '/business', '/about', '/contact'].some((p) => pathname.startsWith(p));
  const solid = scrolled || !overHero || menu;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenu(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : '';
  }, [menu]);
  useEffect(() => {
    const onKey = (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setSearch(true); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const pill = solid ? 'border-line text-navy hover:border-navy' : 'border-white/30 text-white hover:bg-white/10';

  return (
    <>
      <header className={cx('fixed inset-x-0 top-0 z-50 transition-all duration-500', solid ? 'bg-white/90 shadow-[0_1px_0_#E3E8EF,0_8px_30px_rgb(10_35_66/0.06)] backdrop-blur-xl' : 'bg-gradient-to-b from-navy-950/60 to-transparent')}>
        <div className="mx-auto flex h-[76px] max-w-[1600px] items-center gap-4 px-4 sm:px-6 lg:px-8">
          <Link to="/" aria-label="Prestiva home" className="flex-none"><Logo variant={solid ? 'dark' : 'light'} compactAtXl /></Link>

          <nav className="mx-auto hidden xl:block" aria-label="Main">
            <ul className="flex items-center gap-0.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} end={item.to === '/'}
                    className={({ isActive }) => cx('relative block rounded-full px-3 py-2 text-[13.5px] font-medium transition 2xl:px-3.5',
                      solid ? (isActive ? 'text-navy' : 'text-slate-muted hover:text-navy') : (isActive ? 'text-white' : 'text-white/80 hover:text-white'))}>
                    {({ isActive }) => (
                      <>
                        {t.nav[item.key]}
                        {isActive && <motion.span layoutId="nav-underline" className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gold" />}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2 xl:ml-0">
            <button onClick={() => setSearch(true)} className={cx('hidden h-10 items-center gap-2 rounded-full border px-3 text-[13px] sm:inline-flex', pill)} aria-label="Search (Ctrl+K)">
              <Search className="size-4" /><kbd className="hidden font-sans text-[11px] opacity-70 2xl:inline">Ctrl K</kbd>
            </button>
            <div className="hidden lg:block">
              <Dropdown ariaLabel="Language and currency" icon={Globe} label={`${lang.toUpperCase()} · ${currency}`} buttonClass={pill}>
                {() => (
                  <div className="w-64 p-1">
                    <p className="px-3 pt-2 pb-1 text-[11px] font-semibold uppercase tracking-widest text-slate-muted">Language</p>
                    {LANGUAGES.map((l) => (
                      <button key={l.code} role="menuitemradio" aria-checked={lang === l.code} onClick={() => setLang(l.code)}
                        className={cx('flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm hover:bg-mist', lang === l.code && 'font-semibold text-navy')}>
                        {l.label}{lang === l.code && <span className="size-2 rounded-full bg-forest" />}
                      </button>
                    ))}
                    <p className="mt-2 border-t border-line px-3 pt-3 pb-1 text-[11px] font-semibold uppercase tracking-widest text-slate-muted">Currency</p>
                    <div className="grid grid-cols-3 gap-1 p-1">
                      {Object.keys(CURRENCIES).map((c) => (
                        <button key={c} role="menuitemradio" aria-checked={currency === c} onClick={() => setCurrency(c)}
                          className={cx('rounded-lg px-2 py-2 text-sm font-semibold', currency === c ? 'bg-navy text-white' : 'hover:bg-mist')}>{c}</button>
                      ))}
                    </div>
                    <p className="px-3 pb-2 text-[11px] text-slate-muted">Prices converted at indicative rates.</p>
                  </div>
                )}
              </Dropdown>
            </div>
            {user ? (
              <div className="hidden sm:block">
                <Dropdown ariaLabel="Account menu" icon={UserRound} label={<span className="max-w-24 truncate">{user.name.split(' ')[0]}</span>} buttonClass={pill}>
                  {(close) => (
                    <div className="w-60">
                      <div className="px-3 py-2.5"><p className="truncate font-semibold text-navy">{user.name}</p><p className="truncate text-xs text-slate-muted">{user.email}</p></div>
                      <button onClick={() => { close(); navigate(dashboardPath(user)); }} className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm hover:bg-mist"><LayoutDashboard className="size-4" />Dashboard</button>
                      <button onClick={() => { close(); navigate('/account/saved'); }} className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm hover:bg-mist"><Heart className="size-4" />Saved ({favorites.length})</button>
                      <button onClick={() => { close(); signOut(); navigate('/'); }} className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-red-600 hover:bg-red-50"><LogOut className="size-4" />Sign out</button>
                    </div>
                  )}
                </Dropdown>
              </div>
            ) : (
              <Link to="/login" className={cx('hidden h-10 items-center gap-2 rounded-full border px-4 text-[13px] font-semibold sm:inline-flex', pill)}><UserRound className="size-4" />{t.signIn}</Link>
            )}
            <button onClick={() => openBooking()} className="btn btn-gold hidden md:inline-flex">{t.bookNow}</button>

            {/* Animated hamburger */}
            <button onClick={() => setMenu((m) => !m)} aria-expanded={menu} aria-controls="mobile-menu" aria-label={menu ? 'Close menu' : 'Open menu'}
              className={cx('relative grid size-11 place-items-center rounded-2xl border xl:hidden', menu ? 'border-white/30 text-white' : pill)}>
              {[0, 1, 2].map((i) => (
                <motion.span key={i} className="absolute h-0.5 w-5 rounded-full bg-current"
                  animate={menu ? { y: 0, rotate: i === 1 ? 0 : i === 0 ? 45 : -45, opacity: i === 1 ? 0 : 1 } : { y: (i - 1) * 6, rotate: 0, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 28 }} />
              ))}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-out panel */}
      <AnimatePresence>
        {menu && (
          <motion.div id="mobile-menu" className="fixed inset-0 z-40 xl:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-navy-950/50 backdrop-blur-sm" onClick={() => setMenu(false)} />
            <motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 30, stiffness: 260 }}
              className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col overflow-y-auto bg-navy-950 px-6 pt-24 pb-8 text-white">
              <button onClick={() => { setMenu(false); setSearch(true); }} className="flex h-12 w-full items-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-4 text-left text-white/70">
                <Search className="size-4" /> Search destinations, events, stays…
              </button>
              <nav className="mt-6" aria-label="Mobile">
                {NAV_ITEMS.map((item, i) => (
                  <motion.div key={item.to} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + i * 0.035 }}>
                    <NavLink to={item.to} end={item.to === '/'}
                      className={({ isActive }) => cx('flex items-center justify-between border-b border-white/10 py-3.5 font-display text-xl font-semibold', isActive ? 'text-gold' : 'text-white')}>
                      {t.nav[item.key]}<span className="text-xs font-medium text-white/40">0{i}</span>
                    </NavLink>
                  </motion.div>
                ))}
              </nav>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <select value={lang} onChange={(e) => setLang(e.target.value)} className="h-12 rounded-2xl border border-white/15 bg-white/5 px-3 text-sm" aria-label="Language">
                  {LANGUAGES.map((l) => <option key={l.code} value={l.code} className="text-ink">{l.label}</option>)}
                </select>
                <select value={currency} onChange={(e) => setCurrency(e.target.value)} className="h-12 rounded-2xl border border-white/15 bg-white/5 px-3 text-sm" aria-label="Currency">
                  {Object.keys(CURRENCIES).map((c) => <option key={c} value={c} className="text-ink">{c}</option>)}
                </select>
              </div>
              <div className="mt-4 grid gap-3">
                <button onClick={() => { setMenu(false); openBooking(); }} className="btn btn-gold btn-lg w-full">{t.bookNow}</button>
                {user
                  ? <Link to={dashboardPath(user)} className="btn btn-glass btn-lg w-full"><LayoutDashboard className="size-4" />My dashboard</Link>
                  : <Link to="/login" className="btn btn-glass btn-lg w-full"><UserRound className="size-4" />Login / Register</Link>}
              </div>
              <SocialIcons className="mt-auto flex gap-2.5 pt-8" />
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <CommandPalette open={search} onClose={() => setSearch(false)} />
    </>
  );
}
