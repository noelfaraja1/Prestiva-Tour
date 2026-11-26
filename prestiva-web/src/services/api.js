/**
 * HTTP client for the future Laravel REST API.
 *
 * When VITE_API_URL is set, services call the API (JSON, Sanctum bearer token).
 * When it is empty, services fall back to local demonstration data with a short simulated
 * delay, so loading states are visible and behaviour matches the real integration.
 */
export const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
export const USE_MOCK = !API_URL;

const TOKEN_KEY = 'prv-token';

export function setToken(token) {
  try { token ? localStorage.setItem(TOKEN_KEY, token) : localStorage.removeItem(TOKEN_KEY); } catch { /* ignore */ }
}

function getToken() {
  try { return localStorage.getItem(TOKEN_KEY); } catch { return null; }
}

export class ApiError extends Error {
  constructor(message, status, errors) {
    super(message);
    this.status = status;
    this.errors = errors; // Laravel validation errors: { field: [messages] }
  }
}

export async function request(path, { method = 'GET', body, params } = {}) {
  const url = new URL(`${API_URL}/api${path}`);
  if (params) Object.entries(params).forEach(([k, v]) => v !== undefined && v !== '' && url.searchParams.set(k, v));
  const res = await fetch(url, {
    method,
    headers: {
      Accept: 'application/json',
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(data.message || 'Request failed', res.status, data.errors);
  return data.data ?? data; // unwrap Laravel API resources
}

/** Simulated network latency for mock mode. */
export const delay = (value, ms = 450) => new Promise((resolve) => setTimeout(() => resolve(value), ms));
