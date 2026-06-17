// src/services/api.js - Axios Configuration and API Calls
import axios from 'axios';
import store from '../redux/store';
import { logout } from '../redux/slices/authSlice';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://api.royaltoureastafrica.com/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      store.dispatch(logout());
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ===== AUTH SERVICES =====
export const authService = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  logout: () => api.post('/auth/logout'),
  getCurrentUser: () => api.get('/auth/user'),
  refreshToken: () => api.post('/auth/refresh'),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  resetPassword: (token, password) =>
    api.post('/auth/reset-password', { token, password }),
  changePassword: (oldPassword, newPassword) =>
    api.post('/auth/change-password', { old_password: oldPassword, new_password: newPassword }),
};

// ===== USER SERVICES =====
export const userService = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data) => api.put('/users/profile', data),
  uploadAvatar: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/users/avatar', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  getNotifications: () => api.get('/notifications'),
  markNotificationAsRead: (id) => api.put(`/notifications/${id}/read`),
  deleteNotification: (id) => api.delete(`/notifications/${id}`),
};

// ===== TOURISM SERVICES =====
export const tourismService = {
  getAttractions: (params) => api.get('/tourism/attractions', { params }),
  getAttraction: (id) => api.get(`/tourism/attractions/${id}`),
  getTours: (params) => api.get('/tourism/tours', { params }),
  getTour: (id) => api.get(`/tourism/tours/${id}`),
  getTourItinerary: (id) => api.get(`/tourism/tours/${id}/itinerary`),
  getTourReviews: (id) => api.get(`/tourism/tours/${id}/reviews`),
  bookTour: (id, data) => api.post(`/tourism/tours/${id}/book`, data),
  addTourReview: (id, data) => api.post(`/tourism/tours/${id}/review`, data),
  getUserTourBookings: () => api.get('/tourism/bookings'),
  cancelTourBooking: (bookingId) => api.post(`/tourism/bookings/${bookingId}/cancel`),
};

// ===== ACCOMMODATION SERVICES =====
export const accommodationService = {
  getAccommodations: (params) => api.get('/accommodations', { params }),
  getAccommodation: (id) => api.get(`/accommodations/${id}`),
  checkAvailability: (id, params) =>
    api.get(`/accommodations/${id}/availability`, { params }),
  getReviews: (id) => api.get(`/accommodations/${id}/reviews`),
  bookAccommodation: (id, data) => api.post(`/accommodations/${id}/book`, data),
  addReview: (id, data) => api.post(`/accommodations/${id}/review`, data),
  getUserBookings: () => api.get('/accommodations/bookings'),
  cancelBooking: (bookingId) => api.post(`/accommodations/bookings/${bookingId}/cancel`),
};

// ===== AFCON SERVICES =====
export const afconService = {
  getTeams: () => api.get('/afcon/teams'),
  getTeam: (id) => api.get(`/afcon/teams/${id}`),
  getMatches: (params) => api.get('/afcon/matches', { params }),
  getMatch: (id) => api.get(`/afcon/matches/${id}`),
  getStadiums: () => api.get('/afcon/stadiums'),
  getTickets: (matchId) => api.get(`/afcon/matches/${matchId}/tickets`),
  bookTickets: (data) => api.post('/afcon/tickets/book', data),
  getUserBookings: () => api.get('/afcon/bookings'),
  createPrediction: (data) => api.post('/afcon/predictions', data),
  getUserPredictions: () => api.get('/afcon/predictions'),
  getPredictionLeaderboard: () => api.get('/afcon/predictions/leaderboard'),
  getFantasyLeagues: () => api.get('/afcon/fantasy-leagues'),
  createFantasyLeague: (data) => api.post('/afcon/fantasy-leagues', data),
  joinFantasyLeague: (leagueId, data) =>
    api.post(`/afcon/fantasy-leagues/${leagueId}/join`, data),
};

// ===== PAYMENT SERVICES =====
export const paymentService = {
  initiatePayment: (data) => api.post('/payments/initiate', data),
  confirmPayment: (data) => api.post('/payments/confirm', data),
  getPayment: (id) => api.get(`/payments/${id}`),
  refundPayment: (id) => api.post(`/payments/${id}/refund`),
  getTransactions: () => api.get('/payments/transactions'),
  getPaymentMethods: () => api.get('/payments/methods'),
  addPaymentMethod: (data) => api.post('/payments/methods', data),
};

// ===== LOYALTY SERVICES =====
export const loyaltyService = {
  getPoints: () => api.get('/rewards/points'),
  getPointHistory: () => api.get('/rewards/history'),
  redeemPoints: (data) => api.post('/rewards/redeem', data),
  getReferrals: () => api.get('/rewards/referrals'),
  generateReferralLink: () => api.post('/rewards/referrals/generate'),
  getReferralEarnings: () => api.get('/rewards/referrals/earnings'),
};

// ===== AI SERVICES =====
export const aiService = {
  chat: (data) => api.post('/ai/chat', data),
  travelAssistant: (data) => api.post('/ai/travel-assistant', data),
  matchAssistant: (data) => api.post('/ai/match-assistant', data),
  investmentAdvisor: (data) => api.post('/ai/investment-advisor', data),
  getRecommendations: () => api.get('/ai/recommendations'),
};

// ===== ADMIN SERVICES =====
export const adminService = {
  getDashboard: () => api.get('/admin/dashboard'),
  getAnalytics: () => api.get('/admin/analytics'),
  getRevenueAnalytics: () => api.get('/admin/revenue'),
  getUsers: (params) => api.get('/admin/users', { params }),
  getUserDetails: (id) => api.get(`/admin/users/${id}`),
  banUser: (id) => api.post(`/admin/users/${id}/ban`),
  getBookings: (params) => api.get('/admin/bookings', { params }),
};

export default api;

// src/services/queryClient.js
import { QueryClient } from 'react-query';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

export default queryClient;
