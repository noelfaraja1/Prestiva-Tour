import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, MessageCircle, ArrowUpRight } from 'lucide-react';
import Logo from '../common/Logo.jsx';
import SocialIcons from '../common/SocialIcons.jsx';
import { company } from '../../data/business.js';

const COLS = [
  { title: 'Quick links', links: [['Explore Tanzania', '/explore'], ['Events', '/events'], ['Travel packages', '/packages'], ['About us', '/about'], ['Contact', '/contact']] },
  { title: 'Services', links: [['Accommodation', '/accommodation'], ['Transport', '/transport'], ['Experiences & tours', '/experiences'], ['Investment', '/investment'], ['Advertising & sponsorship', '/advertising']] },
  { title: 'Partners', links: [['Register your business', '/business'], ['List accommodation', '/business?type=Accommodation'], ['Register transport', '/business?type=Transport'], ['Promote events', '/business?type=Events'], ['Partner login', '/login']] },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white/70">
      <div className="pointer-events-none absolute -top-40 right-0 size-[520px] rounded-full bg-royal/30 blur-3xl" />
      <div className="container-x relative grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr] lg:py-20">
        <div>
          <Logo variant="light" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            Prestiva Limited is a technology-driven tourism, events, hospitality, transport and investment company connecting the world to Tanzania and East Africa.
          </p>
          <p className="mt-4 font-display text-sm font-semibold text-gold-200">Explore East Africa. Experience World-Class Events.</p>
          <SocialIcons className="mt-6 flex gap-2.5" />
        </div>
        {COLS.map((c) => (
          <div key={c.title}>
            <h3 className="text-xs font-semibold tracking-[0.18em] text-white uppercase">{c.title}</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {c.links.map(([label, to]) => <li key={label}><Link to={to} className="transition hover:text-gold-200">{label}</Link></li>)}
            </ul>
          </div>
        ))}
        <div>
          <h3 className="text-xs font-semibold tracking-[0.18em] text-white uppercase">Contact</h3>
          <ul className="mt-5 space-y-3.5 text-sm">
            <li className="flex gap-3"><MapPin className="mt-0.5 size-4 flex-none text-gold" />{company.address}</li>
            <li className="flex gap-3"><Mail className="mt-0.5 size-4 flex-none text-gold" /><a href={`mailto:${company.email}`} className="hover:text-gold-200">{company.email}</a></li>
            <li className="flex gap-3"><Phone className="mt-0.5 size-4 flex-none text-gold" />{company.phone}</li>
            <li className="flex gap-3"><MessageCircle className="mt-0.5 size-4 flex-none text-gold" />WhatsApp {company.whatsapp}</li>
          </ul>
          <Link to="/business" className="btn btn-glass btn-sm mt-6">Become a partner <ArrowUpRight className="size-4" /></Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Prestiva Limited. All rights reserved. <span className="text-white/50">Powered by Destination Tanzania.</span></p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link to="/privacy" className="hover:text-white">Privacy policy</Link>
            <Link to="/terms" className="hover:text-white">Terms &amp; conditions</Link>
            <span className="text-white/40">Photography: Unsplash contributors</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
