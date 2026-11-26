import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, LogIn } from 'lucide-react';
import PageHero from '../../components/common/PageHero.jsx';
import SectionHeading from '../../components/common/SectionHeading.jsx';
import Icon from '../../components/common/Icon.jsx';
import InquiryForm from '../../components/forms/InquiryForm.jsx';
import { Stagger, staggerItem } from '../../components/common/Reveal.jsx';
import { partnerBenefits } from '../../data/business.js';
import { bookingService } from '../../services/bookingService.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { cx } from '../../utils/format.js';

const TRACKS = [
  { type: 'Business', icon: 'Briefcase', title: 'Register your business', text: 'Create a verified business profile on Prestiva.' },
  { type: 'Accommodation', icon: 'Hotel', title: 'List accommodation', text: 'Hotels, lodges, resorts, apartments and guest houses.' },
  { type: 'Transport', icon: 'Bus', title: 'Register transport services', text: 'Transfers, rentals, safari fleets, coaches and boats.' },
  { type: 'Tours', icon: 'Compass', title: 'List tourism packages', text: 'Safaris, climbs, cultural tours and excursions.' },
  { type: 'Events', icon: 'Ticket', title: 'Promote events', text: 'Reach travellers planning trips around your event.' },
  { type: 'Partnership', icon: 'Handshake', title: 'Partnership opportunities', text: 'Co-marketing, distribution and technology.' },
];
const STEPS = ['Apply online', 'Verification & documents', 'Listing set-up', 'Go live & receive requests'];

export default function PartnershipsPage() {
  useDocumentTitle('Business & Partnerships');
  const [params] = useSearchParams();
  const [track, setTrack] = useState(params.get('type') ?? 'Business');
  useEffect(() => { if (params.get('type')) setTimeout(() => document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' }), 300); }, [params]);

  return (
    <>
      <PageHero image="/images/conference.jpg" eyebrow="Business & partnership portal" title="Grow your tourism business with Prestiva"
        text="List your property, fleet, tours or events and connect with travellers, delegations and event visitors from around the world." crumbs={[{ label: 'Business' }]}>
        <div className="flex flex-wrap gap-3">
          <a href="#register" className="btn btn-gold btn-lg">Register your business</a>
          <Link to="/login" className="btn btn-glass btn-lg"><LogIn className="size-4" />Partner login</Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Get started" title="What would you like to do?" />
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TRACKS.map((t) => (
              <motion.button key={t.type} variants={staggerItem} onClick={() => { setTrack(t.type); document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' }); }}
                className={cx('group rounded-3xl border p-6 text-left transition hover:-translate-y-1 hover:shadow-lift', track === t.type ? 'border-gold bg-gold-50' : 'border-line bg-white')}>
                <span className="grid size-12 place-items-center rounded-2xl bg-navy text-gold"><Icon name={t.icon} className="size-5" /></span>
                <h3 className="mt-5 text-lg font-semibold">{t.title}</h3>
                <p className="mt-1 text-sm text-slate-muted">{t.text}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-royal">Start <ArrowRight className="size-4 transition group-hover:translate-x-1" /></span>
              </motion.button>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section bg-navy-950 text-white">
        <div className="container-x">
          <SectionHeading light eyebrow="Business benefits" title="Everything you need to win more bookings" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {partnerBenefits.map((b) => (
              <div key={b.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <Icon name={b.icon} className="size-6 text-gold" />
                <h3 className="mt-4 font-semibold text-white">{b.title}</h3>
                <p className="mt-1 text-sm text-white/65">{b.text}</p>
              </div>
            ))}
          </div>
          <ol className="mt-14 grid gap-4 md:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s} className="relative rounded-3xl bg-white/5 p-5">
                <span className="font-display text-4xl font-bold text-gold/40">0{i + 1}</span>
                <p className="mt-2 font-semibold text-white">{s}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section scroll-mt-20" id="register">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHeading eyebrow="Partner registration" title={TRACKS.find((t) => t.type === track)?.title ?? 'Register'} intro="Applications are reviewed within three business days." className="!mb-6" />
            <ul className="space-y-3 text-sm">
              {['No set-up fee during the launch phase', 'Commission only on confirmed bookings', 'Dedicated onboarding support', 'Partner dashboard with analytics'].map((x) => (
                <li key={x} className="flex gap-2.5"><Check className="size-4 flex-none text-forest" />{x}</li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-slate-muted">Commercial terms shown are indicative for the prototype.</p>
          </div>
          <InquiryForm key={track} initial={{ category: track }} submitLabel="Submit application" onSubmit={bookingService.registerBusiness}
            successTitle="Application received" successText="Our partner team will review your details and contact you within three business days."
            fields={[
              { name: 'business', label: 'Business name', required: true, autoComplete: 'organization' },
              { name: 'category', label: 'Category', options: ['Business', 'Accommodation', 'Transport', 'Tours', 'Events', 'Partnership'] },
              { name: 'name', label: 'Contact person', required: true, autoComplete: 'name' },
              { name: 'email', label: 'Business email', type: 'email', autoComplete: 'email' },
              { name: 'phone', label: 'Phone / WhatsApp', type: 'tel', required: true, autoComplete: 'tel' },
              { name: 'city', label: 'City / region', required: true },
              { name: 'license', label: 'Licence or registration number' },
              { name: 'website', label: 'Website or social link' },
              { name: 'about', label: 'Tell us about your business', as: 'textarea', required: true },
            ]} />
        </div>
      </section>
    </>
  );
}
