import { cx } from '../../utils/format.js';

/** Simple strength meter: length, mixed case, digits and symbols. */
export default function PasswordStrength({ value = '' }) {
  const score = [value.length >= 8, /[a-z]/.test(value) && /[A-Z]/.test(value), /\d/.test(value), /[^A-Za-z0-9]/.test(value)].filter(Boolean).length;
  const labels = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong'];
  const colors = ['bg-line', 'bg-red-400', 'bg-gold', 'bg-royal-500', 'bg-forest'];
  if (!value) return null;
  return (
    <div className="mt-2" aria-live="polite">
      <div className="grid grid-cols-4 gap-1">{[1, 2, 3, 4].map((i) => <span key={i} className={cx('h-1.5 rounded-full transition', i <= score ? colors[score] : 'bg-line')} />)}</div>
      <p className="mt-1 text-xs text-slate-muted">Strength: <b>{labels[score]}</b> · use 8+ characters with upper/lower case, a number and a symbol.</p>
    </div>
  );
}
