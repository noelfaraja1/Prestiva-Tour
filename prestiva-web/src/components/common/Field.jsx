import { cx } from '../../utils/format.js';

/** Labelled input / select / textarea with an error message. Pass `as="select"` or `as="textarea"`. */
export default function Field({ label, error, hint, as = 'input', className, children, ...props }) {
  const Cmp = as;
  const id = props.id ?? props.name;
  return (
    <div className={cx('min-w-0', className)}>
      {label && <label htmlFor={id} className="label">{label}</label>}
      <Cmp id={id} className={cx('input', error && 'input-error')} aria-describedby={error ? `${id}-error` : undefined} {...props}>
        {children}
      </Cmp>
      {error ? <p id={`${id}-error`} className="mt-1.5 text-[13px] text-red-600">{error}</p> : hint ? <p className="mt-1.5 text-[13px] text-slate-muted">{hint}</p> : null}
    </div>
  );
}

export function Checkbox({ label, error, ...props }) {
  return (
    <div>
      <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-muted">
        <input type="checkbox" className="mt-0.5 size-4.5 flex-none accent-navy" {...props} />
        <span>{label}</span>
      </label>
      {error && <p className="mt-1.5 text-[13px] text-red-600">{error}</p>}
    </div>
  );
}
