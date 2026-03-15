import { create } from 'zustand';
import { loginAPI, registerAPI } from '../services/authService.js';

const useAuthStore = create((set) => ({
  user: (() => {
    try { return JSON.parse(localStorage.getItem('nabha-user') || 'null'); }
    catch { return null; }
  })(),
  loading: false,
  error: null,

  login: async (credentials) => {
    set({ loading: true, error: null });
    try {
      const { data } = await loginAPI(credentials);
      localStorage.setItem('nabha-user', JSON.stringify(data));
      set({ user: data, loading: false });
      return data;
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed';
      set({ error: msg, loading: false });
      throw err;
    }
  },

  register: async (userData) => {
    set({ loading: true, error: null });
    try {
      const { data } = await registerAPI(userData);
      localStorage.setItem('nabha-user', JSON.stringify(data));
      set({ user: data, loading: false });
      return data;
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed';
      set({ error: msg, loading: false });
      throw err;
    }
  },

  logout: () => {
    localStorage.removeItem('nabha-user');
    set({ user: null });
  },

  clearError: () => set({ error: null }),
}));

export default useAuthStore;