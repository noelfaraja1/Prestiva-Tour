import { USE_MOCK, delay, request } from './api.js';
import { demoRef } from '../utils/format.js';

/**
 * Booking requests, enquiries and form submissions.
 * In mock mode nothing is sent, reserved or charged: functions return a DEMO reference.
 * Planned endpoints: POST /api/bookings, /api/inquiries, /api/newsletter, /api/partners,
 * /api/investment-proposals, /api/sponsorship-inquiries.
 */
const submit = (path, prefix) => (payload) =>
  USE_MOCK ? delay({ reference: demoRef(prefix), demo: true, payload }, 900) : request(path, { method: 'POST', body: payload });

export const bookingService = {
  createBooking: submit('/bookings', 'PRV'),
  sendInquiry: submit('/inquiries', 'ENQ'),
  subscribe: submit('/newsletter', 'NL'),
  registerBusiness: submit('/partners', 'BIZ'),
  submitProposal: submit('/investment-proposals', 'INV'),
  sponsorshipInquiry: submit('/sponsorship-inquiries', 'SPN'),
};
