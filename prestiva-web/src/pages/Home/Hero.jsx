import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { MapPin, Pause, Play, CalendarDays, ArrowRight } from 'lucide-react';
import SearchPanel from '../../components/forms/SearchPanel.jsx';
import { useApp } from '../../context/AppContext.jsx';
import { useBooking } from '../../context/BookingContext.jsx';

const SLIDES = [
  { image: '/images/hero-safari.jpg', caption: 'Serengeti National Park · Safari at golden hour' },
  { image: '/images/hero-zanzibar.jpg', caption: 'Zanzibar · Sandbanks of the Indian Ocean' },
  { image: '/images/hero-kilimanjaro.jpg', caption: 'Mount Kilimanjaro · 5,895 m, the Roof of Africa' },
  { image: '/images/hero-stadium.jpg', caption: 'Football · Fan travel for continental tournaments' },
  { image: '/images/keynote.jpg', caption: 'International events · Conferences and summits' },
  { image: '/images/resort-deck.jpg', caption: 'Luxury accommodation · Beach resorts and lodges' },
];
const SLIDE_MS = 7000;
const VIDEO = import.meta.env.VITE_HERO_VIDEO;

export default function Hero() {
  const { t } = useApp();
  const { openBooking } = useBooking();
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 140]);
  const fade = useTransform(scrollY, [0, 450], [1, 0]);

  useEffect(() => {
    if (paused || reduce) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), SLIDE_MS);
    return () => clearInterval(id);
  }, [paused, reduce, index]);

  const words = `${t.tagline1} ${t.tagline2}`.split(' ');
  const split = t.tagline1.split(' ').length;

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-navy-950 text-white" aria-roledescription="carousel" aria-label="Prestiva highlights">
      {/* Background: optional video, otherwise rotating photography with a slow Ken Burns zoom */}
      <motion.div style={{ y: reduce ? 0 : y }} className="absolute inset-0 -z-20">
        {VIDEO ? (
          <video src={VIDEO} autoPlay muted loop playsInline poster={SLIDES[0].image} className="size-full object-cover" />
        ) : (
          <AnimatePresence initial={false}>
            <motion.img key={SLIDES[index].image} src={SLIDES[index].image} alt="" aria-hidden="true"
              initial={{ opacity: 0, scale: 1.15 }} animate={{ opacity: 1, scale: 1.02 }} exit={{ opacity: 0 }}
              transition={{ opacity: { duration: 1.4 }, scale: { duration: SLIDE_MS / 1000 + 1.5, ease: 'linear' } }}
              className="absolute inset-0 size-full object-cover" fetchPriority={index === 0 ? 'high' : 'auto'} />
          </AnimatePresence>
        )}
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(5_20_39/0.88)_0%,rgb(10_35_66/0.62)_45%,rgb(10_35_66/0.15)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-gradient-to-t from-navy-950 via-navy-950/50 to-transparent" />
      {/* Preload the next slide */}
      <link rel="preload" as="image" href={SLIDES[(index + 1) % SLIDES.length].image} />

      <motion.div style={{ opacity: reduce ? 1 : fade }} className="container-x flex flex-1 flex-col justify-center pt-32 pb-10">
        <motion.p initial={{ opacity: 0, letterSpacing: '0.6em' }} animate={{ opacity: 1, letterSpacing: '0.42em' }} transition={{ duration: 1.2 }}
          className="font-display text-sm font-bold text-gold sm:text-base">PRESTIVA</motion.p>
        <h1 className="mt-5 max-w-4xl text-[2.6rem] leading-[1.04] font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl" key={t.tagline1}>
          {words.map((w, i) => (
            <motion.span key={`${w}-${i}`} className={`mr-[0.25em] inline-block ${i >= split ? 'text-gold-200' : ''}`}
              initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ delay: 0.15 + i * 0.07, duration: 0.6 }}>
              {w}
            </motion.span>
          ))}
        </h1>
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="mt-6 max-w-2xl text-lg text-white/80 sm:text-xl">
          “{t.heroText}”
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} className="mt-9 flex flex-wrap gap-3">
          <Link to="/explore" className="btn btn-gold btn-lg">{t.exploreDest}<ArrowRight className="size-4" /></Link>
          <Link to="/events" className="btn btn-glass btn-lg">{t.discoverEvents}</Link>
          <button onClick={() => openBooking()} className="btn btn-glass btn-lg">{t.planTrip}</button>
        </motion.div>

        {/* Glass highlight card */}
        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.3 }}
          className="glass absolute right-8 bottom-44 hidden w-80 rounded-3xl p-5 xl:block">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-gold-200 uppercase">Featured event travel</p>
          <p className="mt-2 font-display text-lg font-semibold">AFCON 2027 fan travel planning</p>
          <p className="mt-1 flex items-center gap-2 text-sm text-white/70"><CalendarDays className="size-4" />Jun – Jul 2027 · dates TBC</p>
          <Link to="/events/afcon-2027-fan-travel" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-200 hover:text-white">See travel options <ArrowRight className="size-4" /></Link>
          <p className="mt-3 text-[11px] text-white/50">Illustrative listing. Not affiliated with CAF.</p>
        </motion.div>
      </motion.div>

      <div className="container-x relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5">
          <p className="flex min-h-5 items-center gap-2 text-sm text-white/80" aria-live="polite"><MapPin className="size-4 text-gold" />{VIDEO ? 'Tanzania' : SLIDES[index].caption}</p>
          {!VIDEO && (
            <div className="flex items-center gap-3">
              <div className="flex gap-2" role="tablist" aria-label="Choose slide">
                {SLIDES.map((s, i) => (
                  <button key={s.image} role="tab" aria-selected={i === index} aria-label={s.caption} onClick={() => setIndex(i)} className="relative h-1 w-8 overflow-hidden rounded-full bg-white/25 sm:w-12">
                    {i === index && <motion.span key={`${index}-${paused}`} className="absolute inset-0 origin-left bg-gold" initial={{ scaleX: 0 }} animate={{ scaleX: paused || reduce ? 1 : 1 }} transition={{ duration: paused || reduce ? 0 : SLIDE_MS / 1000, ease: 'linear' }} />}
                  </button>
                ))}
              </div>
              <button onClick={() => setPaused((p) => !p)} className="grid size-9 place-items-center rounded-full border border-white/30 hover:bg-white/10" aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}>
                {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
              </button>
            </div>
          )}
        </div>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.7 }} className="translate-y-1/2">
          <SearchPanel />
        </motion.div>
      </div>
    </section>
  );
}
