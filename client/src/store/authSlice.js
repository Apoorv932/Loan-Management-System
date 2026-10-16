// Redux slice for authentication state
import { createSlice } from '@reduxjs/toolkit';

const rawUser = localStorage.getItem('lms_user');
const rawToken = localStorage.getItem('lms_token');

const initialState = {
  user: rawUser ? JSON.parse(rawUser) : null,
  token: rawToken ?? null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuth(state, action) {
      const { user, token } = action.payload;
      state.user = user;
      state.token = token;
      localStorage.setItem('lms_token', token);
      localStorage.setItem('lms_user', JSON.stringify(user));
    },
    clearAuth(state) {
      state.user = null;
      state.token = null;
      localStorage.removeItem('lms_token');
      localStorage.removeItem('lms_user');
    },
  },
});

export const { setAuth, clearAuth } = authSlice.actions;
export default authSlice.reducer;

// Selectors
export const selectUser = (state) => state.auth.user;
export const selectToken = (state) => state.auth.token;
export const selectIsLoggedIn = (state) => !!state.auth.token;
