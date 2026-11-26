import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';

export default function NotFoundPage() {
  useDocumentTitle('Page not found');
  return (
    <section className="relative isolate grid min-h-[80svh] place-items-center overflow-hidden bg-navy-950 px-6 pt-24 text-center text-white">
      <img src="/images/safari-road.jpg" alt="" className="absolute inset-0 -z-10 size-full object-cover opacity-25" />
      <div>
        <Compass className="mx-auto size-14 animate-float text-gold" />
        <p className="mt-6 font-display text-8xl font-bold text-white/90">404</p>
        <h1 className="mt-2 text-3xl font-bold text-white">This trail doesn’t lead anywhere</h1>
        <p className="mx-auto mt-3 max-w-md text-white/70">The page you’re looking for may have moved. Let’s get you back on the map.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3"><Link to="/" className="btn btn-gold btn-lg">Back to home</Link><Link to="/explore" className="btn btn-glass btn-lg">Explore destinations</Link></div>
      </div>
    </section>
  );
}
