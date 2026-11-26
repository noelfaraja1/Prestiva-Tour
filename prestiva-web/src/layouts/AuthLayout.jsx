import { Link, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import Logo from '../components/common/Logo.jsx';

const IMAGES = { '/register': '/images/resort-deck.jpg', '/forgot-password': '/images/hero-kilimanjaro.jpg', '/reset-password': '/images/hero-kilimanjaro.jpg', '/verify-email': '/images/hero-zanzibar.jpg' };

/** Split-screen layout for login, registration and password screens. */
export default function AuthLayout() {
  const { pathname } = useLocation();
  const image = IMAGES[pathname] ?? '/images/hero-safari.jpg';
  return (
    <div className="grid min-h-svh lg:grid-cols-[1fr_1.05fr]">
      <div className="flex flex-col px-5 py-6 sm:px-10 lg:px-16">
        <div className="flex items-center justify-between">
          <Link to="/" aria-label="Prestiva home"><Logo /></Link>
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-muted hover:text-navy"><ArrowLeft className="size-4" />Back to site</Link>
        </div>
        <div className="flex flex-1 items-center py-10">
          <AnimatePresence mode="wait">
            <motion.div key={pathname} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }} className="mx-auto w-full max-w-md">
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </div>
        <p className="flex items-center gap-2 text-xs text-slate-muted"><ShieldCheck className="size-4 text-forest" />Demonstration sign-in. No real accounts or personal data are stored on a server.</p>
      </div>
      <div className="relative hidden overflow-hidden lg:block">
        <AnimatePresence mode="wait">
          <motion.img key={image} src={image} alt="" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1 }} className="absolute inset-0 size-full object-cover" />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy/40 to-transparent" />
        <div className="absolute inset-x-12 bottom-12 text-white">
          <p className="eyebrow">Prestiva · Destination Tanzania</p>
          <p className="mt-4 max-w-lg font-display text-4xl leading-tight font-bold">Explore East Africa. <span className="text-gold">Experience World-Class Events.</span></p>
          <p className="mt-4 max-w-md text-white/75">One account for trips, events, bookings, instalments and business partnerships.</p>
        </div>
      </div>
    </div>
  );
}
