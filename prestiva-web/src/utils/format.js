/** Currency and formatting helpers. Rates are indicative (per 1 USD) and for display only. */
export const CURRENCIES = {
  USD: { rate: 1, symbol: '$', label: 'US Dollar' },
  TZS: { rate: 2550, symbol: 'TSh', label: 'Tanzanian Shilling' },
  EUR: { rate: 0.92, symbol: '€', label: 'Euro' },
  GBP: { rate: 0.79, symbol: '£', label: 'British Pound' },
  KES: { rate: 129, symbol: 'KSh', label: 'Kenyan Shilling' },
};

export function formatMoney(usd, currency = 'USD') {
  const c = CURRENCIES[currency] ?? CURRENCIES.USD;
  let value = usd * c.rate;
  if (currency === 'TZS' || currency === 'KES') value = Math.round(value / 100) * 100;
  try {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency, minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(value);
  } catch {
    return `${c.symbol} ${Math.round(value).toLocaleString()}`;
  }
}

export const formatNumber = (n) => new Intl.NumberFormat('en-US').format(n);
export const compact = (n) => new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(n);

export function formatDate(iso, opts = { day: 'numeric', month: 'short', year: 'numeric' }) {
  if (!iso) return 'Dates TBC';
  return new Date(iso).toLocaleDateString('en-GB', opts);
}

export const todayISO = () => new Date().toISOString().slice(0, 10);

export function nightsBetween(from, to) {
  if (!from || !to) return 0;
  return Math.max(0, Math.round((new Date(to) - new Date(from)) / 86400000));
}

export const cx = (...classes) => classes.filter(Boolean).join(' ');

export const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const demoRef = (prefix = 'PRV') => `${prefix}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
