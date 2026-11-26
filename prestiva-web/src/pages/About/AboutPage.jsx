import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, Target, ArrowRight, Layers, Handshake, Globe2, Cpu, UserRound } from 'lucide-react';
import PageHero from '../../components/common/PageHero.jsx';
import SectionHeading from '../../components/common/SectionHeading.jsx';
import { Reveal, Stagger, staggerItem } from '../../components/common/Reveal.jsx';
import { values, leadership } from '../../data/business.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';

const MODEL = [
  { icon: Layers, title: 'Marketplace commissions', text: 'A commission on confirmed bookings across stays, transport, tours and packages.' },
  { icon: Globe2, title: 'Packages & events', text: 'Curated packages and event-travel programmes for individuals, groups and delegations.' },
  { icon: Handshake, title: 'Advertising & sponsorship', text: 'Sponsored listings, campaigns and event partnerships.' },
  { icon: Cpu, title: 'Digital solutions', text: 'Booking, payment and marketing technology for tourism businesses.' },
];
const OBJECTIVES = [
  'Build East Africa’s most trusted integrated travel and events platform',
  'Grow international visitor numbers to Tanzania beyond major one-off events',
  'Help local businesses reach global markets through technology',
  'Channel investment into sustainable tourism infrastructure',
  'Create skilled jobs across hospitality, technology and events',
];

export default function AboutPage() {
  useDocumentTitle('About Prestiva');
  return (
    <>
      <PageHero image="/images/giraffe.jpg" eyebrow="About Prestiva" title="Connecting the world to Tanzania and East Africa"
        text="Prestiva Limited is a technology-driven company integrating tourism, events, hospitality, transport and investment into one ecosystem, powered by Destination Tanzania." crumbs={[{ label: 'About' }]} />

      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">Company overview</span>
            <h2 className="h-section">More than a travel website</h2>
            <p className="lead">Prestiva brings travellers, event organisers, hotels, transport providers, businesses, sponsors and investors onto one platform. Our consumer brand, Destination Tanzania, showcases the country as a year-round destination for tourism, world-class events and business, built to stay relevant long after AFCON 2027 and other headline events.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-navy p-6 text-white"><Eye className="size-6 text-gold" /><h3 className="mt-3 text-lg font-semibold text-white">Vision</h3><p className="mt-2 text-sm text-white/75">To be the leading digital gateway to East Africa’s tourism, events and investment opportunities.</p></div>
              <div className="rounded-3xl bg-gold-50 p-6"><Target className="size-6 text-gold" /><h3 className="mt-3 text-lg font-semibold">Mission</h3><p className="mt-2 text-sm text-slate-muted">To make discovering, booking and investing in Tanzania simple, trusted and world-class, while growing local businesses.</p></div>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="grid grid-cols-2 gap-4">
            <img src="/images/stonetown.jpg" alt="Aerial view of Stone Town, Zanzibar" className="aspect-[3/4] rounded-4xl object-cover" />
            <img src="/images/keynote.jpg" alt="Speaker at a conference" className="mt-12 aspect-[3/4] rounded-4xl object-cover" />
          </Reveal>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-x">
          <SectionHeading center eyebrow="Core values" title="What we stand for" />
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <motion.div key={v.title} variants={staggerItem} className="rounded-3xl bg-white p-6 shadow-soft">
                <span className="font-display text-sm font-bold text-gold">0{i + 1}</span>
                <h3 className="mt-2 text-xl font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm text-slate-muted">{v.text}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Business model" title="How Prestiva creates value" className="!mb-8" />
            <div className="space-y-4">
              {MODEL.map(({ icon: I, title, text }) => (
                <div key={title} className="flex gap-4 rounded-3xl border border-line p-5"><span className="grid size-12 flex-none place-items-center rounded-2xl bg-navy text-gold"><I className="size-5" /></span><div><h3 className="font-semibold">{title}</h3><p className="mt-1 text-sm text-slate-muted">{text}</p></div></div>
              ))}
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Strategic objectives" title="Where we are going" className="!mb-8" />
            <ol className="space-y-4">
              {OBJECTIVES.map((o, i) => (
                <li key={o} className="flex gap-4"><span className="grid size-9 flex-none place-items-center rounded-full bg-gold font-display text-sm font-bold text-navy">{i + 1}</span><p className="pt-1.5">{o}</p></li>
              ))}
            </ol>
            <div className="mt-8 rounded-3xl bg-navy-950 p-6 text-white">
              <h3 className="text-lg font-semibold text-white">Partnership approach</h3>
              <p className="mt-2 text-sm text-white/75">We grow with our partners: transparent commercial terms, shared marketing, quality standards and technology that helps local businesses compete internationally. We announce partnerships only once they are formally agreed.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-x">
          <SectionHeading eyebrow="Leadership" title="The team behind Prestiva" intro="Leadership profiles will be published here. The roles below are shown as placeholders." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {leadership.map((l) => (
              <div key={l.role} className="card p-6 text-center">
                <span className="mx-auto grid size-24 place-items-center rounded-full bg-gradient-to-br from-navy to-royal text-white/80"><UserRound className="size-10" /></span>
                <p className="mt-4 text-xs font-semibold tracking-widest text-slate-muted uppercase">Profile coming soon</p>
                <h3 className="mt-1 font-semibold">{l.role}</h3>
                <p className="mt-1 text-sm text-slate-muted">{l.focus}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            <Link to="/business" className="btn btn-navy btn-lg">Partner with us <ArrowRight className="size-4" /></Link>
            <Link to="/contact" className="btn btn-outline btn-lg">Contact the team</Link>
          </div>
        </div>
      </section>
    </>
  );
}
