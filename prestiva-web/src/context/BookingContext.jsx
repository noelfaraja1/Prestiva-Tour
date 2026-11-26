import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import BookingModal from '../components/forms/BookingModal.jsx';
import useLocalStorage from '../hooks/useLocalStorage.js';

/**
 * Global booking flow. Any component can call openBooking(item) to start a booking request:
 *   item = { title, type, price, unit: 'night'|'person'|'trip', instalments, image }
 * Requests submitted in demo mode are kept in localStorage and shown in the customer dashboard.
 */
const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [item, setItem] = useState(null);
  const [open, setOpen] = useState(false);
  const [requests, setRequests] = useLocalStorage('prv-demo-bookings', []);

  const openBooking = useCallback((next = null) => { setItem(next); setOpen(true); }, []);
  const addRequest = useCallback((r) => setRequests((list) => [r, ...list].slice(0, 20)), [setRequests]);

  const value = useMemo(() => ({ openBooking, requests, addRequest }), [openBooking, requests, addRequest]);

  return (
    <BookingContext.Provider value={value}>
      {children}
      <BookingModal open={open} item={item} onClose={() => setOpen(false)} onSubmitted={addRequest} />
    </BookingContext.Provider>
  );
}

export const useBooking = () => useContext(BookingContext);
