import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ShieldCheck, FileSearch, Handshake, LineChart, BadgeCheck } from 'lucide-react';
import PageHero from '../../components/common/PageHero.jsx';
import SectionHeading from '../../components/common/SectionHeading.jsx';
import InvestmentCard from '../../components/cards/InvestmentCard.jsx';
import InquiryForm from '../../components/forms/InquiryForm.jsx';
import { DemoNotice, EmptyState } from '../../components/common/States.jsx';
import { investments, investmentCategories } from '../../data/business.js';
import { bookingService } from '../../services/bookingService.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { cx } from '../../utils/format.js';

const FORMS = {
  proposal: {
    label: 'Submit a proposal',
    fields: [
      { name: 'name', label: 'Full name', required: true, autoComplete: 'name' },
      { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
      { name: 'company', label: 'Company / organisation', required: true },
      { name: 'category', label: 'Sector', options: investmentCategories },
      { name: 'amount', label: 'Capital sought (USD)', placeholder: 'e.g. 2,500,000' },
      { name: 'location', label: 'Project location' },
      { name: 'summary', label: 'Project summary', as: 'textarea', required: true, placeholder: 'Describe the project, stage, team and expected returns' },
    ],
    submit: 'Submit proposal',
  },
  investor: {
    label: 'Register as investor',
    fields: [
      { name: 'name', label: 'Full name', required: true, autoComplete: 'name' },
      { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
      { name: 'type', label: 'Investor type', options: ['Individual', 'Family office', 'Fund / institution', 'Corporate', 'Development finance'] },
      { name: 'country', label: 'Country', required: true, autoComplete: 'country-name' },
      { name: 'ticket', label: 'Typical ticket size', options: ['Under $500k', '$500k – $2M', '$2M – $10M', '$10M+'] },
      { name: 'interests', label: 'Sectors of interest', as: 'textarea', placeholder: 'Hospitality, real estate, infrastructure…' },
    ],
    submit: 'Register interest',
  },
  partnership: {
    label: 'Partnership request',
    fields: [
      { name: 'name', label: 'Full name', required: true, autoComplete: 'name' },
      { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
      { name: 'company', label: 'Organisation', required: true },
      { name: 'type', label: 'Partnership type', options: ['Strategic / joint venture', 'Technology', 'Distribution', 'Financing', 'Sponsorship'] },
      { name: 'message', label: 'What would you like to explore?', as: 'textarea', required: true },
    ],
    submit: 'Send request',
  },
};

export default function InvestmentPage() {
  useDocumentTitle('Investment Marketplace');
  const { hash } = useLocation();
  const [cat, setCat] = useState('All');
  const [status, setStatus] = useState('Illustrative');
  const [form, setForm] = useState('proposal');
  const [interest, setInterest] = useState(null);

  useEffect(() => {
    if (hash === '#proposal') setTimeout(() => document.getElementById('proposal')?.scrollIntoView({ behavior: 'smooth' }), 300);
  }, [hash]);

  const list = useMemo(() => investments.filter((p) => (cat === 'All' || p.category === cat) && p.status === status), [cat, status]);
  const inquire = (p) => { setInterest(p); setForm('investor'); document.getElementById('proposal')?.scrollIntoView({ behavior: 'smooth' }); };

  return (
    <>
      <PageHero image="/images/dar-aerial.jpg" eyebrow="Investment marketplace" title="Invest in Tanzania. Discover opportunities. Build the future."
        text="Tourism, hospitality, real estate, infrastructure and strategic partnerships, presented transparently and connected to our investment team." crumbs={[{ label: 'Investment' }]}>
        <div className="flex flex-wrap gap-3">
          <a href="#opportunities" className="btn btn-gold btn-lg">Explore opportunities</a>
          <button onClick={() => { setForm('investor'); document.getElementById('proposal')?.scrollIntoView({ behavior: 'smooth' }); }} className="btn btn-glass btn-lg">Become an investor</button>
          <button onClick={() => { setForm('proposal'); document.getElementById('proposal')?.scrollIntoView({ behavior: 'smooth' }); }} className="btn btn-glass btn-lg">Submit a proposal</button>
        </div>
      </PageHero>

      <section className="section" id="opportunities">
        <div className="container-x">
          <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[{ i: FileSearch, t: 'Screened concepts', d: 'Each opportunity is described with stage, ticket and horizon.' },
              { i: ShieldCheck, t: 'Clear labelling', d: 'Illustrative concepts are never presented as verified offers.' },
              { i: Handshake, t: 'Direct introductions', d: 'We connect investors with project owners and partners.' },
              { i: LineChart, t: 'Growing sector', d: 'Tourism and events are long-term growth drivers for the region.' }].map(({ i: I, t, d }) => (
              <div key={t} className="rounded-3xl border border-line p-5"><I className="size-6 text-royal" /><h3 className="mt-3 font-semibold">{t}</h3><p className="mt-1 text-sm text-slate-muted">{d}</p></div>
            ))}
          </div>

          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="no-scrollbar flex gap-2 overflow-x-auto">
              {['All', ...investmentCategories].map((c) => <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={cx('chip', cat === c && 'chip-active')}>{c}</button>)}
            </div>
            <div className="flex rounded-full bg-mist p-1" role="tablist" aria-label="Verification status">
              {['Illustrative', 'Verified'].map((s) => (
                <button key={s} role="tab" aria-selected={status === s} onClick={() => setStatus(s)} className={cx('flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold', status === s ? 'bg-white text-navy shadow-soft' : 'text-slate-muted')}>
                  {s === 'Verified' && <BadgeCheck className="size-4" />}{s} ({investments.filter((p) => p.status === s).length})
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {list.map((p) => <motion.div key={p.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><InvestmentCard project={p} onInquire={inquire} /></motion.div>)}
            </AnimatePresence>
            {list.length === 0 && (
              <EmptyState icon={BadgeCheck} title={status === 'Verified' ? 'No verified projects yet' : 'No opportunities in this category'}
                text={status === 'Verified' ? 'Projects appear here only after due diligence and documentation are complete. Register to be notified.' : 'Try another sector.'}
                action={<button onClick={() => { setForm('investor'); document.getElementById('proposal')?.scrollIntoView({ behavior: 'smooth' }); }} className="btn btn-navy">Get notified</button>} />
            )}
          </motion.div>
          <DemoNotice className="mt-8">Opportunities marked “Illustrative” are concept examples prepared for this prototype. They are not offers to sell or solicitations to buy securities. Investment decisions require independent due diligence and professional advice.</DemoNotice>
        </div>
      </section>

      <section className="section scroll-mt-24 bg-mist" id="proposal">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHeading eyebrow="Work with us" title="Investors, project owners & partners" intro="Choose a form. Our investment team replies within two business days." className="!mb-6" />
            <div className="space-y-2" role="tablist">
              {Object.entries(FORMS).map(([k, f]) => (
                <button key={k} role="tab" aria-selected={form === k} onClick={() => setForm(k)} className={cx('flex w-full items-center justify-between rounded-2xl border p-4 text-left font-semibold transition', form === k ? 'border-navy bg-white text-navy shadow-soft' : 'border-transparent text-slate-muted hover:bg-white')}>
                  {f.label}<span className={cx('size-2 rounded-full', form === k ? 'bg-gold' : 'bg-line')} />
                </button>
              ))}
            </div>
            {interest && form === 'investor' && <p className="mt-5 rounded-2xl bg-white p-4 text-sm">Expressing interest in <b className="text-navy">{interest.title}</b>.</p>}
          </div>
          <motion.div key={form} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <InquiryForm fields={FORMS[form].fields} submitLabel={FORMS[form].submit} onSubmit={(v) => bookingService.submitProposal({ form, project: interest?.id, ...v })}
              initial={interest ? { interests: interest.title } : {}} successTitle="Received. Thank you." successText="Our investment team will review and reply within two business days." />
          </motion.div>
        </div>
      </section>
    </>
  );
}
