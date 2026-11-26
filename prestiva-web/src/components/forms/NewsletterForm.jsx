import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { bookingService } from '../../services/bookingService.js';
import { Spinner } from '../common/States.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { cx } from '../../utils/format.js';

const TOPICS = ['Travel updates', 'Upcoming events', 'Special offers', 'Investment opportunities'];

export default function NewsletterForm({ dark = true }) {
  const toast = useToast();
  const [email, setEmail] = useState('');
  const [topics, setTopics] = useState(['Travel updates', 'Upcoming events']);
  const [state, setState] = useState('idle');
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { setError('Enter a valid email address'); return; }
    if (!topics.length) { setError('Choose at least one topic'); return; }
    setError(''); setState('loading');
    await bookingService.subscribe({ email, topics });
    setState('done');
    toast('Subscribed (demo). Karibu to the Prestiva community!');
  };

  if (state === 'done') {
    return (
      <div className={cx('flex items-center gap-3 rounded-2xl p-5', dark ? 'bg-white/10 text-white' : 'bg-forest-50 text-forest')}>
        <CheckCircle2 className="size-6 flex-none" />
        <p>You’re on the list for <b>{topics.join(', ').toLowerCase()}</b>. (Demo: no email will be sent.)</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <fieldset className="flex flex-wrap gap-2">
        <legend className="sr-only">Topics</legend>
        {TOPICS.map((t) => {
          const on = topics.includes(t);
          return (
            <button key={t} type="button" aria-pressed={on} onClick={() => setTopics((x) => (on ? x.filter((y) => y !== t) : [...x, t]))}
              className={cx('rounded-full border px-4 py-2 text-sm font-medium transition', on ? 'border-gold bg-gold text-navy' : dark ? 'border-white/25 text-white/80 hover:border-white' : 'border-line text-slate-muted hover:border-navy')}>
              {t}
            </button>
          );
        })}
      </fieldset>
      <div className={cx('mt-5 flex flex-col gap-2 rounded-[22px] p-2 sm:flex-row', dark ? 'bg-white/10 ring-1 ring-white/15' : 'bg-mist')}>
        <label htmlFor="nl-email" className="sr-only">Email address</label>
        <input id="nl-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" autoComplete="email"
          className={cx('h-12 min-w-0 flex-1 bg-transparent px-4 outline-none', dark ? 'text-white placeholder:text-white/50' : 'text-ink')} aria-invalid={!!error} />
        <button className="btn btn-gold h-12 rounded-2xl" disabled={state === 'loading'}>{state === 'loading' ? <Spinner /> : <Send className="size-4" />}Subscribe</button>
      </div>
      {error && <p className="mt-2 text-sm text-red-300" role="alert">{error}</p>}
      <p className={cx('mt-3 text-xs', dark ? 'text-white/50' : 'text-slate-muted')}>Unsubscribe anytime. We never share your details.</p>
    </form>
  );
}
