import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, School } from '@/types';

interface AuthStore {
  user: User | null;
  school: School | null;
  accessToken: string | null;
  refreshToken: string | null;
  setAuth: (user: User, school: School, accessToken: string, refreshToken: string) => void;
  logout: () => void;
  clear: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      school: null,
      accessToken: null,
      refreshToken: null,
      setAuth: (user, school, accessToken, refreshToken) => {
        localStorage.setItem('accessToken', accessToken);
        localStorage.setItem('refreshToken', refreshToken);
        set({ user, school, accessToken, refreshToken });
      },
      logout: () => {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        set({ user: null, school: null, accessToken: null, refreshToken: null });
      },
      clear: () => {
        localStorage.clear();
        set({ user: null, school: null, accessToken: null, refreshToken: null });
      },
    }),
    { name: 'educast-auth', partialize: (s) => ({ user: s.user, school: s.school }) }
  )
);
