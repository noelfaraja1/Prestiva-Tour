import { cx } from '../../utils/format.js';

/**
 * PRESTIVA logo: a "P" monogram whose bowl rises into a mountain-and-route line (Kilimanjaro
 * and the journey), set on a navy tile, beside the wordmark.
 * variant: 'dark' (navy text, light backgrounds) | 'light' (white text, dark backgrounds)
 */
export function LogoMark({ className = 'size-10' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Prestiva">
      <defs>
        <linearGradient id="prv-tile" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#123D70" />
          <stop offset="1" stopColor="#0A2342" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill="url(#prv-tile)" />
      <path d="M21 49V15h13.5C42.5 15 47 19.6 47 26.2S42.5 37.4 34.5 37.4H27" fill="none" stroke="#fff" strokeWidth="6.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M27 37.4l7.2-8.6 4.8 4.8 6.4-7.4" fill="none" stroke="#D4AF37" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="47.5" cy="16.5" r="3.2" fill="#D4AF37" />
    </svg>
  );
}

export default function Logo({ variant = 'dark', className, showTag = true, compactAtXl = false }) {
  const light = variant === 'light';
  return (
    <span className={cx('inline-flex items-center gap-3', className)}>
      <LogoMark className="size-10 flex-none drop-shadow-sm" />
      <span className={cx('leading-none', compactAtXl && 'xl:max-2xl:sr-only')}>
        <span className={cx('block font-display text-[21px] font-bold tracking-[0.14em]', light ? 'text-white' : 'text-navy')}>PRESTIVA</span>
        {showTag && <span className={cx('mt-1 block text-[9.5px] font-semibold uppercase tracking-[0.2em]', light ? 'text-gold-200' : 'text-gold')}>Destination Tanzania</span>}
      </span>
    </span>
  );
}
