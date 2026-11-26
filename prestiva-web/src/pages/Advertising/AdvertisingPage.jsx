import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Crown } from 'lucide-react';
import PageHero from '../../components/common/PageHero.jsx';
import SectionHeading from '../../components/common/SectionHeading.jsx';
import Icon from '../../components/common/Icon.jsx';
import InquiryForm from '../../components/forms/InquiryForm.jsx';
import { Stagger, staggerItem } from '../../components/common/Reveal.jsx';
import { advertisingProducts, sponsorshipTiers } from '../../data/business.js';
import { bookingService } from '../../services/bookingService.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { useApp } from '../../context/AppContext.jsx';
import { cx } from '../../utils/format.js';

export default function AdvertisingPage() {
  useDocumentTitle('Advertising & Sponsorship');
  const { money } = useApp();
  const [tier, setTier] = useState('Gold');
  const choose = (name) => { setTier(name); document.getElementById('sponsor-form')?.scrollIntoView({ behavior: 'smooth' }); };

  return (
    <>
      <PageHero image="/images/keynote.jpg" eyebrow="Advertising & sponsorship" title="Put your brand in front of the travellers who matter"
        text="Sponsored listings, event advertising and corporate campaigns across Prestiva’s web, newsletter and event channels." crumbs={[{ label: 'Advertising' }]}>
        <a href="#tiers" className="btn btn-gold btn-lg">View sponsorship packages</a>
      </PageHero>

      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Advertise with Prestiva" title="Formats built for tourism brands" />
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {advertisingProducts.map((a) => (
              <motion.div key={a.title} variants={staggerItem} className="rounded-3xl border border-line p-6 transition hover:-translate-y-1 hover:shadow-lift">
                <span className="grid size-12 place-items-center rounded-2xl bg-navy text-gold"><Icon name={a.icon} className="size-5" /></span>
                <h3 className="mt-5 text-lg font-semibold">{a.title}</h3>
                <p className="mt-2 text-sm text-slate-muted">{a.text}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section scroll-mt-20 bg-navy-950 text-white" id="tiers">
        <div className="container-x">
          <SectionHeading light center eyebrow="Sponsorship packages" title="Bronze, Silver, Gold & Platinum" intro="Annual or campaign-based. Prices are indicative and tailored to each partner." />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {sponsorshipTiers.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className={cx('relative flex flex-col rounded-4xl border p-7', t.featured ? 'border-gold bg-white text-ink shadow-glow' : 'border-white/10 bg-white/5')}>
                {t.featured && <span className="absolute -top-3 left-7 badge bg-gold text-navy"><Crown className="size-3.5" />Most popular</span>}
                <span className={cx('h-1.5 w-16 rounded-full bg-gradient-to-r', t.color)} />
                <h3 className={cx('mt-5 text-2xl font-bold', !t.featured && 'text-white')}>{t.name}</h3>
                <p className={cx('mt-2 font-display text-3xl font-bold', t.featured ? 'text-navy' : 'text-gold')}>{money(t.price)}<span className={cx('text-sm font-normal', t.featured ? 'text-slate-muted' : 'text-white/60')}> / year from</span></p>
                <ul className="mt-6 flex-1 space-y-3 text-sm">
                  {t.perks.map((p) => <li key={p} className="flex gap-2.5"><Check className={cx('mt-0.5 size-4 flex-none', t.featured ? 'text-forest' : 'text-gold')} />{p}</li>)}
                </ul>
                <button onClick={() => choose(t.name)} className={cx('btn mt-8 w-full', t.featured ? 'btn-gold' : 'btn-glass')}>Enquire about {t.name}</button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section scroll-mt-20" id="sponsor-form">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading eyebrow="Sponsorship enquiry" title="Let’s design your campaign" intro={`Selected package: ${tier}. Tell us about your goals and audience and we’ll send a proposal.`} />
          <InquiryForm key={tier} initial={{ tier }} submitLabel="Request proposal" onSubmit={bookingService.sponsorshipInquiry}
            fields={[
              { name: 'name', label: 'Full name', required: true, autoComplete: 'name' },
              { name: 'email', label: 'Work email', type: 'email', autoComplete: 'email' },
              { name: 'company', label: 'Company', required: true, autoComplete: 'organization' },
              { name: 'tier', label: 'Package', options: sponsorshipTiers.map((t) => t.name) },
              { name: 'budget', label: 'Campaign budget (USD)' },
              { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel' },
              { name: 'goals', label: 'Campaign goals', as: 'textarea', required: true },
            ]} />
        </div>
      </section>
    </>
  );
}
