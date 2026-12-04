import { create } from 'zustand';
import type { User } from '@/types';

interface AuthState {
  user: User | null;
  loading: boolean;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signUp: (email: string, password: string, fullName?: string, phone?: string) => Promise<{ success: boolean; error?: string }>;
  signOut: () => Promise<void>;
  updateProfile: (name?: string, phone?: string, address?: string, city?: string, district?: string, ward?: string) => Promise<{ success: boolean; error?: string }>;
}

const authUnavailableMessage = 'Tính năng tài khoản đã tắt vì backend đã được gỡ khỏi dự án.';

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: false,

  setUser: (user) => set({ user }),

  setLoading: (loading) => set({ loading }),

  signIn: async () => ({
    success: false,
    error: authUnavailableMessage,
  }),

  signUp: async () => ({
    success: false,
    error: authUnavailableMessage,
  }),

  signOut: async () => set({ user: null, loading: false }),

  updateProfile: async () => ({
    success: false,
    error: authUnavailableMessage,
  }),
}));
