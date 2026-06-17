// src/App.jsx - Main React Application
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { QueryClientProvider } from 'react-query';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import store from './redux/store';
import queryClient from './services/queryClient';
import ProtectedRoute from './components/ProtectedRoute';

// Layouts
import MainLayout from './layouts/MainLayout';
import AuthLayout from './layouts/AuthLayout';
import AdminLayout from './layouts/AdminLayout';

// Pages - Auth
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import ResetPasswordPage from './pages/auth/ResetPasswordPage';

// Pages - Home
import HomePage from './pages/home/HomePage';
import NotFoundPage from './pages/NotFoundPage';

// Pages - Tourism
import ToursPage from './pages/tourism/ToursPage';
import TourDetailPage from './pages/tourism/TourDetailPage';
import AttractionsPage from './pages/tourism/AttractionsPage';
import AttractionDetailPage from './pages/tourism/AttractionDetailPage';

// Pages - Accommodation
import AccommodationsPage from './pages/accommodation/AccommodationsPage';
import AccommodationDetailPage from './pages/accommodation/AccommodationDetailPage';

// Pages - AFCON
import AFCONPage from './pages/events/AFCONPage';
import MatchDetailPage from './pages/events/MatchDetailPage';
import FantasyLeaguePage from './pages/events/FantasyLeaguePage';

// Pages - User
import ProfilePage from './pages/user/ProfilePage';
import BookingsPage from './pages/user/BookingsPage';
import WalletPage from './pages/user/WalletPage';

// Pages - Admin
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import AdminBookingsPage from './pages/admin/AdminBookingsPage';

function App() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <Router>
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={true}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
          />
          
          <Routes>
            {/* Auth Routes */}
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/reset-password/:token" element={<ResetPasswordPage />} />
            </Route>

            {/* Main Routes */}
            <Route element={<MainLayout />}>
              <Route path="/" element={<HomePage />} />
              
              {/* Tourism */}
              <Route path="/tours" element={<ToursPage />} />
              <Route path="/tours/:id" element={<TourDetailPage />} />
              <Route path="/attractions" element={<AttractionsPage />} />
              <Route path="/attractions/:id" element={<AttractionDetailPage />} />

              {/* Accommodation */}
              <Route path="/accommodations" element={<AccommodationsPage />} />
              <Route path="/accommodations/:id" element={<AccommodationDetailPage />} />

              {/* Events */}
              <Route path="/afcon" element={<AFCONPage />} />
              <Route path="/afcon/matches/:id" element={<MatchDetailPage />} />
              <Route path="/afcon/fantasy-league" element={<FantasyLeaguePage />} />

              {/* User Routes */}
              <Route
                path="/profile"
                element={<ProtectedRoute><ProfilePage /></ProtectedRoute>}
              />
              <Route
                path="/bookings"
                element={<ProtectedRoute><BookingsPage /></ProtectedRoute>}
              />
              <Route
                path="/wallet"
                element={<ProtectedRoute><WalletPage /></ProtectedRoute>}
              />
            </Route>

            {/* Admin Routes */}
            <Route
              element={
                <ProtectedRoute requiredRole="administrator">
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/users" element={<AdminUsersPage />} />
              <Route path="/admin/bookings" element={<AdminBookingsPage />} />
            </Route>

            {/* 404 */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Router>
      </QueryClientProvider>
    </Provider>
  );
}

export default App;
