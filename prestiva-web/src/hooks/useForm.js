import { useState } from 'react';

/**
 * Minimal form state + validation.
 * rules: { field: (value, values) => 'error message' | undefined }
 */
export default function useForm(initial, rules = {}) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  /** Validate every rule, or only the listed fields (for multi-step forms). */
  const validate = (only) => {
    const next = {};
    Object.entries(rules).forEach(([field, rule]) => {
      if (only && !only.includes(field)) return;
      const msg = rule(values[field], values);
      if (msg) next[field] = msg;
    });
    setErrors((prev) => {
      if (!only) return next;
      const kept = Object.fromEntries(Object.entries(prev).filter(([k]) => !only.includes(k)));
      return { ...kept, ...next };
    });
    return Object.keys(next).length === 0;
  };

  const set = (name, v) => {
    setValues((s) => ({ ...s, [name]: v }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const bind = (name) => ({
    name,
    id: name,
    value: values[name] ?? '',
    onChange: (e) => set(name, e.target.value),
    'aria-invalid': errors[name] ? 'true' : undefined,
  });

  const bindCheck = (name) => ({
    name,
    id: name,
    checked: Boolean(values[name]),
    onChange: (e) => set(name, e.target.checked),
  });

  const handleSubmit = (onValid) => async (e) => {
    e?.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try { await onValid(values); } finally { setSubmitting(false); }
  };

  const reset = () => { setValues(initial); setErrors({}); };

  return { values, setValues, set, errors, bind, bindCheck, validate, handleSubmit, submitting, reset };
}

export const required = (label = 'This field') => (v) => (!v || (typeof v === 'string' && !v.trim()) ? `${label} is required` : undefined);
export const email = (v) => (!v ? 'Email is required' : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? 'Enter a valid email address' : undefined);
export const minLength = (n, label = 'This field') => (v) => (!v || v.length < n ? `${label} must be at least ${n} characters` : undefined);
export const checked = (msg) => (v) => (!v ? msg : undefined);
export const phone = (v) => (v && !/^\+?[\d\s()-]{7,}$/.test(v) ? 'Enter a valid phone number' : undefined);
