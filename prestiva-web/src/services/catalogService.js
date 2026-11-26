import { USE_MOCK, delay, request } from './api.js';
import { destinations, events, experiences, packages, properties, transportProviders, transportServices } from '../data/catalog.js';
import { investments } from '../data/business.js';

/**
 * Catalogue reads. Each function maps 1:1 to a planned Laravel endpoint:
 *   GET /api/destinations, /api/destinations/{slug}, /api/events, /api/properties, ...
 */
const pick = (list, slug) => list.find((x) => x.slug === slug) ?? null;
const notFound = (x) => (x ? x : Promise.reject(Object.assign(new Error('Not found'), { status: 404 })));

export const catalogService = {
  destinations: () => (USE_MOCK ? delay(destinations) : request('/destinations')),
  destination: (slug) => (USE_MOCK ? delay(pick(destinations, slug)).then(notFound) : request(`/destinations/${slug}`)),
  events: () => (USE_MOCK ? delay(events) : request('/events')),
  event: (slug) => (USE_MOCK ? delay(pick(events, slug)).then(notFound) : request(`/events/${slug}`)),
  properties: () => (USE_MOCK ? delay(properties) : request('/properties')),
  property: (slug) => (USE_MOCK ? delay(pick(properties, slug)).then(notFound) : request(`/properties/${slug}`)),
  transportServices: () => (USE_MOCK ? delay(transportServices) : request('/transport/services')),
  transportProviders: () => (USE_MOCK ? delay(transportProviders) : request('/transport/providers')),
  experiences: () => (USE_MOCK ? delay(experiences) : request('/experiences')),
  packages: () => (USE_MOCK ? delay(packages) : request('/packages')),
  package: (slug) => (USE_MOCK ? delay(pick(packages, slug)).then(notFound) : request(`/packages/${slug}`)),
  investments: () => (USE_MOCK ? delay(investments) : request('/investments')),

  /** Site-wide search across every catalogue type. */
  search: async (q) => {
    if (!USE_MOCK) return request('/search', { params: { q } });
    const term = q.trim().toLowerCase();
    if (!term) return delay([], 150);
    const match = (...fields) => fields.some((f) => String(f ?? '').toLowerCase().includes(term));
    const results = [
      ...destinations.filter((d) => match(d.name, d.region, d.category, d.summary)).map((d) => ({ type: 'Destination', title: d.name, sub: d.region, image: d.image, to: `/explore/${d.slug}` })),
      ...events.filter((e) => match(e.name, e.category, e.city)).map((e) => ({ type: 'Event', title: e.name, sub: `${e.city} · ${e.dateLabel}`, image: e.image, to: `/events/${e.slug}` })),
      ...properties.filter((p) => match(p.name, p.type, p.location)).map((p) => ({ type: 'Stay', title: p.name, sub: p.location, image: p.image, to: `/accommodation/${p.slug}` })),
      ...experiences.filter((x) => match(x.name, x.category, x.location)).map((x) => ({ type: 'Experience', title: x.name, sub: x.location, image: x.image, to: '/experiences' })),
      ...packages.filter((p) => match(p.name, ...p.includes)).map((p) => ({ type: 'Package', title: p.name, sub: `${p.duration} days`, image: p.image, to: `/packages?package=${p.slug}` })),
      ...transportServices.filter((t) => match(t.name, t.summary)).map((t) => ({ type: 'Transport', title: t.name, sub: t.summary, image: t.image, to: '/transport' })),
    ];
    return delay(results, 250);
  },
};
