import { Mail, Phone, MapPin, MessageCircle, Clock, Navigation } from 'lucide-react';
import PageHero from '../../components/common/PageHero.jsx';
import InquiryForm from '../../components/forms/InquiryForm.jsx';
import SocialIcons from '../../components/common/SocialIcons.jsx';
import { company } from '../../data/business.js';
import { bookingService } from '../../services/bookingService.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { useToast } from '../../context/ToastContext.jsx';

export default function ContactPage() {
  useDocumentTitle('Contact Us');
  const toast = useToast();
  const items = [
    { icon: Mail, label: 'General enquiries', value: company.email, href: `mailto:${company.email}` },
    { icon: Mail, label: 'Partnerships', value: company.partnersEmail, href: `mailto:${company.partnersEmail}` },
    { icon: Phone, label: 'Phone', value: company.phone },
    { icon: MessageCircle, label: 'WhatsApp', value: company.whatsapp, action: () => toast('WhatsApp chat opens once the business number is confirmed.', 'info') },
    { icon: Clock, label: 'Support hours', value: company.hours },
  ];

  return (
    <>
      <PageHero image="/images/shore.jpg" eyebrow="Contact us" title="Let’s plan something unforgettable"
        text="Travellers, organisers, partners and investors: our team in Dar es Salaam replies within one business day." crumbs={[{ label: 'Contact' }]} />

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-4">
            {items.map(({ icon: I, label, value, href, action }) => {
              const body = (<><span className="grid size-12 flex-none place-items-center rounded-2xl bg-navy text-gold"><I className="size-5" /></span><span className="min-w-0"><span className="block text-xs text-slate-muted">{label}</span><b className="block break-words text-navy">{value}</b></span></>);
              const cls = 'flex w-full items-center gap-4 rounded-3xl border border-line p-4 text-left transition hover:border-navy';
              return href ? <a key={label} href={href} className={cls}>{body}</a> : action ? <button key={label} onClick={action} className={cls}>{body}</button> : <div key={label} className={cls}>{body}</div>;
            })}
            <div className="rounded-3xl bg-navy-950 p-5"><p className="mb-3 text-sm text-white/70">Follow Prestiva</p><SocialIcons /></div>
          </div>
          <InquiryForm onSubmit={bookingService.sendInquiry}
            fields={[
              { name: 'name', label: 'Full name', required: true, autoComplete: 'name' },
              { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
              { name: 'phone', label: 'Phone / WhatsApp', type: 'tel', autoComplete: 'tel' },
              { name: 'topic', label: 'Topic', options: ['Planning a trip', 'Event travel', 'Group or corporate booking', 'Partnership', 'Investment', 'Advertising & sponsorship', 'Support with a booking'] },
              { name: 'subject', label: 'Subject', required: true, span: 2 },
              { name: 'message', label: 'Message', as: 'textarea', required: true },
            ]} />
        </div>
      </section>

      <section className="pb-20">
        <div className="container-x">
          {/* Map placeholder: replace with a Google Maps embed once the office address is confirmed. */}
          <div className="relative grid h-80 place-items-center overflow-hidden rounded-4xl bg-navy-950 text-center text-white">
            <img src="/images/dar-aerial.jpg" alt="" className="absolute inset-0 size-full object-cover opacity-30" />
            <div className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />
            <div className="relative px-6">
              <span className="mx-auto grid size-16 animate-float place-items-center rounded-full bg-gold text-navy shadow-glow"><MapPin className="size-7" /></span>
              <h2 className="mt-4 text-2xl font-bold text-white">Prestiva office, Dar es Salaam</h2>
              <p className="mt-1 text-white/70">Interactive map (Google Maps) will appear here once the office address is confirmed.</p>
              <a href="https://www.google.com/maps/search/?api=1&query=Dar+es+Salaam" target="_blank" rel="noreferrer" className="btn btn-glass mt-5"><Navigation className="size-4" />Open Dar es Salaam in Maps</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
