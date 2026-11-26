import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, LogIn, UserRound, Building2, ShieldCheck } from 'lucide-react';
import Field, { Checkbox } from '../../components/common/Field.jsx';
import { Spinner } from '../../components/common/States.jsx';
import useForm, { email, required } from '../../hooks/useForm.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { authService, DEMO_ACCOUNTS } from '../../services/authService.js';
import { useApp } from '../../context/AppContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { dashboardPath } from '../../components/navigation/navItems.js';

export default function LoginPage() {
  useDocumentTitle('Sign in');
  const { setUser } = useApp();
  const toast = useToast();
  const navigate = useNavigate();
  const { state } = useLocation();
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const form = useForm({ email: '', password: '', remember: true }, { email, password: required('Password') });

  const finish = (user) => {
    setUser(user);
    toast(`Welcome, ${user.name.split(' ')[0]}! (demo session)`);
    navigate(state?.from ?? dashboardPath(user), { replace: true });
  };
  const submit = form.handleSubmit(async (v) => {
    setError('');
    try { finish(await authService.login(v)); } catch (e) { setError(e.message || 'Sign-in failed'); }
  });
  const demo = async (key) => finish(await authService.login({ email: DEMO_ACCOUNTS[key].email, password: 'demo' }));

  return (
    <>
      <h1 className="text-3xl font-bold">Welcome back</h1>
      <p className="mt-2 text-slate-muted">Sign in to manage bookings, instalments and saved trips.</p>
      <form onSubmit={submit} noValidate className="mt-8 space-y-4">
        <Field label="Email" type="email" autoComplete="email" {...form.bind('email')} error={form.errors.email} />
        <div className="relative">
          <Field label="Password" type={show ? 'text' : 'password'} autoComplete="current-password" {...form.bind('password')} error={form.errors.password} />
          <button type="button" onClick={() => setShow((s) => !s)} className="absolute top-9 right-3 p-1 text-slate-muted hover:text-navy" aria-label={show ? 'Hide password' : 'Show password'}>{show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</button>
        </div>
        <div className="flex items-center justify-between">
          <Checkbox {...form.bindCheck('remember')} label="Remember me" />
          <Link to="/forgot-password" className="text-sm font-semibold text-royal hover:underline">Forgot password?</Link>
        </div>
        {error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600" role="alert">{error}</p>}
        <button className="btn btn-navy btn-lg w-full" disabled={form.submitting}>{form.submitting ? <Spinner /> : <LogIn className="size-4" />}Sign in</button>
      </form>

      <div className="mt-8">
        <p className="relative text-center text-xs font-semibold tracking-widest text-slate-muted uppercase before:absolute before:top-1/2 before:left-0 before:h-px before:w-[28%] before:bg-line after:absolute after:top-1/2 after:right-0 after:h-px after:w-[28%] after:bg-line">Try a demo account</p>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {[['customer', UserRound, 'Customer'], ['business', Building2, 'Partner'], ['admin', ShieldCheck, 'Admin']].map(([k, I, label]) => (
            <button key={k} type="button" onClick={() => demo(k)} className="flex flex-col items-center gap-1.5 rounded-2xl border border-line p-3 text-sm font-semibold text-navy transition hover:border-gold hover:bg-gold-50"><I className="size-5 text-royal" />{label}</button>
          ))}
        </div>
      </div>
      <p className="mt-8 text-center text-sm text-slate-muted">New to Prestiva? <Link to="/register" className="font-semibold text-royal hover:underline">Create an account</Link></p>
    </>
  );
}
