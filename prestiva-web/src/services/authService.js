import { USE_MOCK, delay, request, setToken } from './api.js';

/**
 * Authentication. Mock mode accepts any valid email/password and derives the role from the
 * chosen account type. Planned Laravel endpoints (Sanctum):
 *   POST /api/login, /api/register, /api/forgot-password, /api/reset-password, /api/email/verify
 */
const ROLE_BY_TYPE = { customer: 'customer', investor: 'customer', business: 'business', organizer: 'business', accommodation: 'business', transport: 'business' };

export const DEMO_ACCOUNTS = {
  customer: { name: 'Amina Hassan', email: 'customer@demo.prestiva', role: 'customer', accountType: 'customer' },
  business: { name: 'Coral Bay Beach Resort', email: 'partner@demo.prestiva', role: 'business', accountType: 'accommodation' },
  admin: { name: 'Prestiva Admin', email: 'admin@demo.prestiva', role: 'admin', accountType: 'admin' },
};

export const authService = {
  async login({ email, password }) {
    if (!USE_MOCK) {
      const res = await request('/login', { method: 'POST', body: { email, password } });
      setToken(res.token);
      return res.user;
    }
    const demo = Object.values(DEMO_ACCOUNTS).find((a) => a.email === email);
    const user = demo ?? { name: email.split('@')[0].replace(/[._-]/g, ' '), email, role: 'customer', accountType: 'customer' };
    return delay({ ...user, demo: true }, 700);
  },
  async register(data) {
    if (!USE_MOCK) {
      const res = await request('/register', { method: 'POST', body: data });
      setToken(res.token);
      return res.user;
    }
    return delay({ name: data.name, email: data.email, role: ROLE_BY_TYPE[data.accountType] ?? 'customer', accountType: data.accountType, verified: false, demo: true }, 800);
  },
  forgotPassword: (email) => (USE_MOCK ? delay({ ok: true }, 700) : request('/forgot-password', { method: 'POST', body: { email } })),
  resetPassword: (data) => (USE_MOCK ? delay({ ok: true }, 700) : request('/reset-password', { method: 'POST', body: data })),
  verifyEmail: (code) => (USE_MOCK ? delay({ ok: code.length === 6 }, 600) : request('/email/verify', { method: 'POST', body: { code } })),
  logout: () => { setToken(null); return USE_MOCK ? Promise.resolve() : request('/logout', { method: 'POST' }); },
};
