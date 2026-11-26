import { useState } from 'react';
import { Link } from 'react-router-dom';
import { KeyRound, CheckCircle2 } from 'lucide-react';
import Field from '../../components/common/Field.jsx';
import { Spinner } from '../../components/common/States.jsx';
import PasswordStrength from './PasswordStrength.jsx';
import useForm, { minLength } from '../../hooks/useForm.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { authService } from '../../services/authService.js';

export default function ResetPasswordPage() {
  useDocumentTitle('Reset password');
  const [done, setDone] = useState(false);
  const form = useForm({ password: '', confirm: '' }, {
    password: minLength(8, 'Password'),
    confirm: (v, s) => (v !== s.password ? 'Passwords do not match' : undefined),
  });
  const submit = form.handleSubmit(async (v) => { await authService.resetPassword(v); setDone(true); });

  if (done) {
    return (
      <div className="text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-forest-50 text-forest"><CheckCircle2 className="size-8" /></span>
        <h1 className="mt-5 text-3xl font-bold">Password updated</h1>
        <p className="mt-2 text-slate-muted">You can now sign in with your new password.</p>
        <Link to="/login" className="btn btn-navy btn-lg mt-6 w-full">Sign in</Link>
      </div>
    );
  }
  return (
    <>
      <h1 className="text-3xl font-bold">Set a new password</h1>
      <p className="mt-2 text-slate-muted">Choose a strong password you haven’t used before.</p>
      <form onSubmit={submit} noValidate className="mt-8 space-y-4">
        <div><Field label="New password" type="password" autoComplete="new-password" {...form.bind('password')} error={form.errors.password} /><PasswordStrength value={form.values.password} /></div>
        <Field label="Confirm new password" type="password" autoComplete="new-password" {...form.bind('confirm')} error={form.errors.confirm} />
        <button className="btn btn-navy btn-lg w-full" disabled={form.submitting}>{form.submitting ? <Spinner /> : <KeyRound className="size-4" />}Update password</button>
      </form>
    </>
  );
}
