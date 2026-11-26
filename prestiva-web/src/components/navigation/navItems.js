/** Main navigation. `key` maps to translated labels in utils/i18n.js. */
export const NAV_ITEMS = [
  { key: 'home', to: '/' },
  { key: 'explore', to: '/explore' },
  { key: 'events', to: '/events' },
  { key: 'accommodation', to: '/accommodation' },
  { key: 'transport', to: '/transport' },
  { key: 'experiences', to: '/experiences' },
  { key: 'investment', to: '/investment' },
  { key: 'business', to: '/business' },
  { key: 'about', to: '/about' },
  { key: 'contact', to: '/contact' },
];

export const dashboardPath = (user) => (user?.role === 'admin' ? '/admin' : user?.role === 'business' ? '/partner' : '/account');
