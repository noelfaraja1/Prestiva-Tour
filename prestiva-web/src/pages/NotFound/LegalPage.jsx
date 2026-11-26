import { Link } from 'react-router-dom';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { DemoNotice } from '../../components/common/States.jsx';

const CONTENT = {
  privacy: {
    title: 'Privacy policy',
    sections: [
      ['What we collect', 'Contact details you provide in forms and bookings, account information, and basic usage analytics.'],
      ['How we use it', 'To respond to enquiries, process booking requests with partners, send updates you opted into and improve the platform.'],
      ['Sharing', 'Only with the partners needed to fulfil your request, and with service providers under contract. We never sell personal data.'],
      ['Your rights', 'You can access, correct or delete your data and unsubscribe at any time by contacting hello@prestiva.co.tz.'],
    ],
  },
  terms: {
    title: 'Terms & conditions',
    sections: [
      ['Booking requests', 'Requests are confirmed only after each partner accepts. Prices shown are indicative until confirmation.'],
      ['Payments & instalments', 'Payment is requested after confirmation. Instalment bookings are confirmed in full when the final payment is received.'],
      ['Events', 'Prestiva arranges travel around events and is not an official ticket seller unless explicitly stated for a specific event.'],
      ['Cancellations', 'Cancellation terms depend on each partner and are shown before you pay.'],
    ],
  },
};

export default function LegalPage({ kind }) {
  const c = CONTENT[kind];
  useDocumentTitle(c.title);
  return (
    <div className="container-x max-w-3xl pt-32 pb-20">
      <p className="eyebrow">Legal</p>
      <h1 className="mt-3 text-4xl font-bold">{c.title}</h1>
      <DemoNotice className="mt-6">Draft summary for the prototype. The final policy will be reviewed by legal counsel before launch.</DemoNotice>
      <div className="mt-10 space-y-8">
        {c.sections.map(([h, t]) => <section key={h}><h2 className="text-xl font-semibold">{h}</h2><p className="mt-2 leading-relaxed text-slate-muted">{t}</p></section>)}
      </div>
      <Link to="/contact" className="btn btn-navy mt-10">Questions? Contact us</Link>
    </div>
  );
}
