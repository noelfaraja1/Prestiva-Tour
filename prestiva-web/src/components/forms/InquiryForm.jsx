import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Send } from 'lucide-react';
import Field, { Checkbox } from '../common/Field.jsx';
import { DemoNotice, Spinner } from '../common/States.jsx';
import useForm, { required, email, checked, phone } from '../../hooks/useForm.js';
import { useToast } from '../../context/ToastContext.jsx';

/**
 * Configurable enquiry form, reused for contact, investor, sponsorship and partner registration.
 * fields: [{ name, label, type?, as?, options?, required?, span? }]
 * onSubmit: service function returning { reference }
 */
export default function InquiryForm({ fields, onSubmit, submitLabel = 'Send enquiry', successTitle = 'Thank you!', successText, initial = {}, consentLabel }) {
  const toast = useToast();
  const [done, setDone] = useState(null);

  const rules = { consent: checked('Please accept to continue') };
  fields.forEach((f) => {
    if (f.type === 'email') rules[f.name] = email;
    else if (f.type === 'tel') rules[f.name] = f.required ? (v) => required(f.label)(v) || phone(v) : phone;
    else if (f.required) rules[f.name] = required(f.label);
  });
  const initValues = Object.fromEntries(fields.map((f) => [f.name, initial[f.name] ?? (f.options ? f.options[0] : '')]));
  const form = useForm({ ...initValues, consent: false }, rules);

  const submit = form.handleSubmit(async (values) => {
    const res = await onSubmit(values);
    setDone(res.reference);
    toast('Submitted successfully (demo)');
  });

  if (done) {
    return (
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-line bg-white p-8 text-center shadow-soft">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-forest-50 text-forest"><CheckCircle2 className="size-8" /></span>
        <h3 className="mt-4 text-2xl font-bold">{successTitle}</h3>
        <p className="mx-auto mt-2 max-w-md text-slate-muted">{successText ?? 'Our team will reply within one business day.'}</p>
        <p className="mt-4 inline-block rounded-xl bg-mist px-4 py-2 font-display text-sm font-semibold tracking-widest text-navy">Reference {done}</p>
        <DemoNotice className="mx-auto mt-5 max-w-md text-left">Demonstration mode: this form was not sent anywhere.</DemoNotice>
        <button onClick={() => { setDone(null); form.reset(); }} className="btn btn-outline mt-5">Submit another</button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-4 rounded-3xl border border-line bg-white p-6 shadow-soft sm:grid-cols-2 sm:p-8">
      {fields.map((f) => (
        <Field key={f.name} className={f.span === 2 || f.as === 'textarea' ? 'sm:col-span-2' : ''} label={`${f.label}${f.required || f.type === 'email' ? '' : ' (optional)'}`}
          as={f.options ? 'select' : f.as ?? 'input'} type={f.options || f.as ? undefined : f.type ?? 'text'} rows={f.as === 'textarea' ? 4 : undefined}
          placeholder={f.placeholder} autoComplete={f.autoComplete} {...form.bind(f.name)} error={form.errors[f.name]}>
          {f.options?.map((o) => <option key={o}>{o}</option>)}
        </Field>
      ))}
      <div className="sm:col-span-2">
        <Checkbox {...form.bindCheck('consent')} error={form.errors.consent} label={consentLabel ?? 'I agree to be contacted about this enquiry and accept the privacy policy.'} />
      </div>
      <button className="btn btn-gold btn-lg sm:col-span-2 sm:justify-self-start" disabled={form.submitting}>
        {form.submitting ? <Spinner /> : <Send className="size-4" />}{submitLabel}
      </button>
    </form>
  );
}
