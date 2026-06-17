// src/redux/slices/authSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,
  token: localStorage.getItem('token') || null,
  loading: false,
  error: null,
  isAuthenticated: !!localStorage.getItem('token'),
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials(state, action) {
      const { user, token } = action.payload;
      state.user = user;
      state.token = token;
      state.isAuthenticated = true;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
    },
    logout(state) {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    },
    setLoading(state, action) {
      state.loading = action.payload;
    },
    setError(state, action) {
      state.error = action.payload;
    },
    clearError(state) {
      state.error = null;
    },
  },
});

export const { setCredentials, logout, setLoading, setError, clearError } = authSlice.actions;
export default authSlice.reducer;

// src/redux/slices/userSlice.js
const userInitialState = {
  profile: null,
  bookings: [],
  loyaltyPoints: 0,
  notifications: [],
  preferences: {},
  loading: false,
  error: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState: userInitialState,
  reducers: {
    setUserProfile(state, action) {
      state.profile = action.payload;
    },
    setBookings(state, action) {
      state.bookings = action.payload;
    },
    setLoyaltyPoints(state, action) {
      state.loyaltyPoints = action.payload;
    },
    setNotifications(state, action) {
      state.notifications = action.payload;
    },
    addNotification(state, action) {
      state.notifications.unshift(action.payload);
    },
    setUserPreferences(state, action) {
      state.preferences = action.payload;
    },
    setLoading(state, action) {
      state.loading = action.payload;
    },
    setError(state, action) {
      state.error = action.payload;
    },
  },
});

export const {
  setUserProfile,
  setBookings,
  setLoyaltyPoints,
  setNotifications,
  addNotification,
  setUserPreferences,
  setLoading,
  setError,
} = userSlice.actions;

export default userSlice.reducer;

// src/redux/slices/bookingSlice.js
const bookingInitialState = {
  selectedItems: [],
  cartTotal: 0,
  selectedPaymentMethod: null,
  loading: false,
  error: null,
};

const bookingSlice = createSlice({
  name: 'booking',
  initialState: bookingInitialState,
  reducers: {
    addToCart(state, action) {
      state.selectedItems.push(action.payload);
      state.cartTotal += action.payload.price;
    },
    removeFromCart(state, action) {
      const item = state.selectedItems.find((item) => item.id === action.payload);
      if (item) {
        state.cartTotal -= item.price;
        state.selectedItems = state.selectedItems.filter((item) => item.id !== action.payload);
      }
    },
    clearCart(state) {
      state.selectedItems = [];
      state.cartTotal = 0;
    },
    setPaymentMethod(state, action) {
      state.selectedPaymentMethod = action.payload;
    },
    setLoading(state, action) {
      state.loading = action.payload;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  clearCart,
  setPaymentMethod,
  setLoading: setBookingLoading,
} = bookingSlice.actions;

export default bookingSlice.reducer;

// src/redux/slices/notificationSlice.js
const notificationInitialState = {
  notifications: [],
};

const notificationSlice = createSlice({
  name: 'notification',
  initialState: notificationInitialState,
  reducers: {
    addNotification(state, action) {
      state.notifications.push(action.payload);
    },
    removeNotification(state, action) {
      state.notifications = state.notifications.filter(
        (notif) => notif.id !== action.payload
      );
    },
    clearNotifications(state) {
      state.notifications = [];
    },
  },
});

export const { addNotification, removeNotification, clearNotifications } =
  notificationSlice.actions;

export default notificationSlice.reducer;
