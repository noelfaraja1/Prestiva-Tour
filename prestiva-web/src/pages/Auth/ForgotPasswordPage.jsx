import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MailCheck, Send } from 'lucide-react';
import Field from '../../components/common/Field.jsx';
import { DemoNotice, Spinner } from '../../components/common/States.jsx';
import useForm, { email } from '../../hooks/useForm.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { authService } from '../../services/authService.js';

export default function ForgotPasswordPage() {
  useDocumentTitle('Forgot password');
  const [sent, setSent] = useState('');
  const form = useForm({ email: '' }, { email });
  const submit = form.handleSubmit(async (v) => { await authService.forgotPassword(v.email); setSent(v.email); });

  if (sent) {
    return (
      <div className="text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-forest-50 text-forest"><MailCheck className="size-8" /></span>
        <h1 className="mt-5 text-3xl font-bold">Check your inbox</h1>
        <p className="mt-2 text-slate-muted">If an account exists for <b>{sent}</b>, we’ve sent a link to reset your password.</p>
        <DemoNotice className="mt-6 text-left">Demo: no email is sent. Continue to the reset screen below.</DemoNotice>
        <Link to="/reset-password" className="btn btn-navy btn-lg mt-6 w-full">Open reset screen</Link>
        <Link to="/login" className="mt-4 inline-block text-sm font-semibold text-royal">Back to sign in</Link>
      </div>
    );
  }
  return (
    <>
      <h1 className="text-3xl font-bold">Forgot your password?</h1>
      <p className="mt-2 text-slate-muted">Enter your email and we’ll send you a reset link.</p>
      <form onSubmit={submit} noValidate className="mt-8 space-y-4">
        <Field label="Email" type="email" autoComplete="email" {...form.bind('email')} error={form.errors.email} />
        <button className="btn btn-navy btn-lg w-full" disabled={form.submitting}>{form.submitting ? <Spinner /> : <Send className="size-4" />}Send reset link</button>
      </form>
      <p className="mt-8 text-center text-sm text-slate-muted">Remembered it? <Link to="/login" className="font-semibold text-royal">Sign in</Link></p>
    </>
  );
}
