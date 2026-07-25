import { create } from 'zustand';
import { User } from '../types';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}

const DEFAULT_DEMO_USER: User = {
  id: 'usr_demo_123',
  email: 'demo@plantdoctor.ai',
  full_name: 'Dr. Flora Green',
  avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
  role: 'botanist',
  created_at: new Date().toISOString()
};

export const useAuthStore = create<AuthState>((set) => ({
  user: DEFAULT_DEMO_USER,
  token: localStorage.getItem('plant_doctor_token') || 'demo_jwt_token_active',
  isAuthenticated: true,

  login: (token: string, user: User) => {
    localStorage.setItem('plant_doctor_token', token);
    set({ token, user, isAuthenticated: true });
  },

  logout: () => {
    localStorage.removeItem('plant_doctor_token');
    set({ token: null, user: null, isAuthenticated: false });
  },

  updateUser: (updatedFields) => {
    set((state) => ({
      user: state.user ? { ...state.user, ...updatedFields } : null
    }));
  }
}));
