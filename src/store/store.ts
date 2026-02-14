import { create } from 'zustand';
import type { IUser } from '../models/IUser';
import AuthService from '../services/AuthServices';
import axios from 'axios';
import type { AuthResponse } from '../models/response/AuthResponse';

const BASE_URL = import.meta.env.VITE_API_URL;

interface AuthState {
  user: IUser;
  isAuth: boolean;
  isLoading: boolean;

  setAuth: (value: boolean) => void;
  setUser: (user: IUser) => void;
  setLoading: (value: boolean) => void;

  login: (email: string, password: string) => Promise<void>;
  registration: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>(set => ({
  user: {} as IUser,
  isAuth: false,
  isLoading: false,

  setAuth: isAuth => set({ isAuth }),
  setUser: user => set({ user }),
  setLoading: isLoading => set({ isLoading }),

  login: async (email, password) => {
    try {
      const response = await AuthService.login(email, password);
      localStorage.setItem('token', response.data.accessToken);
      set({
        isAuth: true,
        user: response.data.user,
      });
    } catch (e: any) {
      console.log(e.response?.data?.message);
    }
  },

  registration: async (email, password) => {
    try {
      const response = await AuthService.registration(email, password);
      localStorage.setItem('token', response.data.accessToken);
      set({
        isAuth: true,
        user: response.data.user,
      });
    } catch (e: any) {
      console.log(e.response?.data?.message);
    }
  },

  logout: async () => {
    try {
      await AuthService.logout();
      localStorage.removeItem('token');
    } catch (e: any) {
      console.log(e.response?.data?.message);
    }
  },

  checkAuth: async () => {
    set({ isLoading: true });
    try {
      const response = await axios.get<AuthResponse>(`${BASE_URL}/refresh`, {
        withCredentials: true,
      });
      localStorage.setItem('token', response.data.accessToken);
      set({
        isAuth: true,
        user: response.data.user,
      });
    } catch (e: any) {
      console.log(e.response?.data?.message);
    } finally {
      set({ isLoading: false });
    }
  },
}));
