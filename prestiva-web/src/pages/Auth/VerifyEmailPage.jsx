import { useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { MailOpen, ShieldCheck } from 'lucide-react';
import { DemoNotice, Spinner } from '../../components/common/States.jsx';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { authService } from '../../services/authService.js';
import { useApp } from '../../context/AppContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { dashboardPath } from '../../components/navigation/navItems.js';

export default function VerifyEmailPage() {
  useDocumentTitle('Verify email');
  const { state } = useLocation();
  const { user, setUser } = useApp();
  const toast = useToast();
  const navigate = useNavigate();
  const [digits, setDigits] = useState(Array(6).fill(''));
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const refs = useRef([]);

  const setDigit = (i, v) => {
    const d = v.replace(/\D/g, '');
    if (d.length > 1) { // pasted code
      const next = d.slice(0, 6).split('');
      setDigits([...next, ...Array(6 - next.length).fill('')]);
      refs.current[Math.min(5, next.length)]?.focus();
      return;
    }
    setDigits((arr) => arr.map((x, j) => (j === i ? d : x)));
    if (d && i < 5) refs.current[i + 1]?.focus();
  };

  const verify = async (e) => {
    e.preventDefault();
    const code = digits.join('');
    if (code.length < 6) { setError('Enter all 6 digits'); return; }
    setBusy(true); setError('');
    const res = await authService.verifyEmail(code);
    setBusy(false);
    if (!res.ok) { setError('That code is not valid'); return; }
    if (user) setUser({ ...user, verified: true });
    toast('Email verified');
    navigate(user ? dashboardPath(user) : '/login');
  };

  return (
    <>
      <span className="grid size-14 place-items-center rounded-2xl bg-gold-50 text-gold"><MailOpen className="size-7" /></span>
      <h1 className="mt-5 text-3xl font-bold">Verify your email</h1>
      <p className="mt-2 text-slate-muted">Enter the 6-digit code sent to <b>{state?.email ?? user?.email ?? 'your email'}</b>.</p>
      <form onSubmit={verify} className="mt-8">
        <div className="flex justify-between gap-2" role="group" aria-label="Verification code">
          {digits.map((d, i) => (
            <input key={i} ref={(el) => { refs.current[i] = el; }} value={d} inputMode="numeric" maxLength={6} aria-label={`Digit ${i + 1}`}
              onChange={(e) => setDigit(i, e.target.value)} onKeyDown={(e) => e.key === 'Backspace' && !d && i > 0 && refs.current[i - 1]?.focus()}
              className="input h-14 w-full text-center font-display text-2xl font-bold" />
          ))}
        </div>
        {error && <p className="mt-2 text-sm text-red-600" role="alert">{error}</p>}
        <button className="btn btn-navy btn-lg mt-6 w-full" disabled={busy}>{busy ? <Spinner /> : <ShieldCheck className="size-4" />}Verify email</button>
      </form>
      <DemoNotice className="mt-6">Demo: any 6 digits will verify, for example 123456.</DemoNotice>
      <p className="mt-6 text-center text-sm text-slate-muted">Didn’t get it? <button onClick={() => toast('A new code would be sent (demo).', 'info')} className="font-semibold text-royal">Resend code</button> · <Link to="/" className="font-semibold text-royal">Skip for now</Link></p>
    </>
  );
}
