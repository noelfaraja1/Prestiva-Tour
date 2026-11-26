import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, UserPlus } from 'lucide-react';
import Field, { Checkbox } from '../../components/common/Field.jsx';
import Icon from '../../components/common/Icon.jsx';
import { Spinner } from '../../components/common/States.jsx';
import PasswordStrength from './PasswordStrength.jsx';
import useForm, { email, required, minLength, checked } from '../../hooks/useForm.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { authService } from '../../services/authService.js';
import { accountTypes } from '../../data/business.js';
import { useApp } from '../../context/AppContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { cx } from '../../utils/format.js';

export default function RegisterPage() {
  useDocumentTitle('Create account');
  const [params] = useSearchParams();
  const { setUser } = useApp();
  const toast = useToast();
  const navigate = useNavigate();
  const [step, setStep] = useState(params.get('type') ? 1 : 0);
  const form = useForm(
    { accountType: accountTypes.some((a) => a.id === params.get('type')) ? params.get('type') : 'customer', name: '', company: '', email: '', password: '', confirm: '', terms: false },
    {
      name: required('Full name'), email, password: minLength(8, 'Password'),
      confirm: (v, s) => (v !== s.password ? 'Passwords do not match' : undefined),
      company: (v, s) => (s.accountType !== 'customer' && s.accountType !== 'investor' && !v ? 'Business name is required' : undefined),
      terms: checked('Please accept the terms'),
    },
  );
  const type = accountTypes.find((a) => a.id === form.values.accountType);
  const isBusiness = !['customer', 'investor'].includes(type.id);

  const submit = form.handleSubmit(async (v) => {
    const user = await authService.register(v);
    setUser(user);
    toast('Account created (demo). Check your email for a verification code.');
    navigate('/verify-email', { state: { email: v.email } });
  });

  return (
    <>
      <h1 className="text-3xl font-bold">Create your account</h1>
      <p className="mt-2 text-slate-muted">{step === 0 ? 'Choose the account that fits you.' : `Registering as: ${type.label}`}</p>
      <AnimatePresence mode="wait">
        {step === 0 ? (
          <motion.div key="type" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="mt-8">
            <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Account type">
              {accountTypes.map((a) => (
                <button key={a.id} type="button" role="radio" aria-checked={form.values.accountType === a.id} onClick={() => form.set('accountType', a.id)}
                  className={cx('rounded-2xl border p-4 text-left transition', form.values.accountType === a.id ? 'border-navy bg-mist ring-1 ring-navy' : 'border-line hover:border-navy/40')}>
                  <Icon name={a.icon} className="size-5 text-royal" />
                  <b className="mt-2 block font-display text-sm text-navy">{a.label}</b>
                  <span className="text-xs text-slate-muted">{a.text}</span>
                </button>
              ))}
            </div>
            <button onClick={() => setStep(1)} className="btn btn-navy btn-lg mt-6 w-full">Continue <ArrowRight className="size-4" /></button>
          </motion.div>
        ) : (
          <motion.form key="details" onSubmit={submit} noValidate initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 16 }} className="mt-8 space-y-4">
            <Field label="Full name" autoComplete="name" {...form.bind('name')} error={form.errors.name} />
            {isBusiness && <Field label="Business name" autoComplete="organization" {...form.bind('company')} error={form.errors.company} />}
            <Field label="Email" type="email" autoComplete="email" {...form.bind('email')} error={form.errors.email} />
            <div>
              <Field label="Password" type="password" autoComplete="new-password" {...form.bind('password')} error={form.errors.password} />
              <PasswordStrength value={form.values.password} />
            </div>
            <Field label="Confirm password" type="password" autoComplete="new-password" {...form.bind('confirm')} error={form.errors.confirm} />
            <Checkbox {...form.bindCheck('terms')} error={form.errors.terms} label={<>I agree to the <Link to="/terms" className="font-semibold text-royal">terms</Link> and <Link to="/privacy" className="font-semibold text-royal">privacy policy</Link>.</>} />
            <div className="flex gap-3">
              <button type="button" onClick={() => setStep(0)} className="btn btn-outline btn-lg"><ArrowLeft className="size-4" /></button>
              <button className="btn btn-gold btn-lg flex-1" disabled={form.submitting}>{form.submitting ? <Spinner /> : <UserPlus className="size-4" />}Create account</button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
      <p className="mt-8 text-center text-sm text-slate-muted">Already have an account? <Link to="/login" className="font-semibold text-royal hover:underline">Sign in</Link></p>
    </>
  );
}
