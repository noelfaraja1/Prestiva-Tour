import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

/** Banner for inner pages: photo, gradient overlay, breadcrumb, title and optional children (search, CTAs). */
export default function PageHero({ image, eyebrow, title, text, crumbs = [], children }) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 pt-28 pb-16 text-white sm:pt-36 sm:pb-24">
      <motion.img src={image} alt="" aria-hidden="true" initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease: 'easeOut' }}
        className="absolute inset-0 -z-20 size-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/90 via-navy/70 to-navy/30" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-navy-950/60 to-transparent" />
      <div className="container-x">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-white/70">
          <Link to="/" className="hover:text-white">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-1.5">
              <ChevronRight className="size-3.5" />
              {c.to ? <Link to={c.to} className="hover:text-white">{c.label}</Link> : <span className="text-white">{c.label}</span>}
            </span>
          ))}
        </nav>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          {eyebrow && <span className="eyebrow mt-6">{eyebrow}</span>}
          <h1 className="mt-3 max-w-3xl text-balance text-4xl font-bold text-white sm:text-5xl lg:text-6xl">{title}</h1>
          {text && <p className="mt-5 max-w-2xl text-lg text-white/80">{text}</p>}
        </motion.div>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
