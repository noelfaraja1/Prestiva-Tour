import { AppProvider } from './context/AppContext.jsx';
import { ToastProvider } from './context/ToastContext.jsx';
import { BookingProvider } from './context/BookingContext.jsx';
import AppRoutes from './routes/AppRoutes.jsx';

export default function App() {
  return (
    <ToastProvider>
      <AppProvider>
        <BookingProvider>
          <AppRoutes />
        </BookingProvider>
      </AppProvider>
    </ToastProvider>
  );
}
