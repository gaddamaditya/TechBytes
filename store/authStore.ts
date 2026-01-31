import { create } from 'zustand';

export type UserRole = 'admin' | 'student' | 'faculty';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<User | null>;
  logout: () => void;
}

// Mock user database
const users: (User & { password: string })[] = [
  { id: '1', email: 'admin@techbytes.com', password: 'admin123', name: 'Admin User', role: 'admin' },
  { id: '2', email: 'student@techbytes.com', password: 'student123', name: 'John Student', role: 'student' },
  { id: '3', email: 'faculty@techbytes.com', password: 'faculty123', name: 'Dr. Jane Faculty', role: 'faculty' },
];

export const useAuthStore = create<AuthState>((set, get) => {
  // Initialize from localStorage if available
  const initializeAuth = () => {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem('auth-user');
        if (stored) {
          const user = JSON.parse(stored);
          return { user, isAuthenticated: true };
        }
      } catch (e) {
        // Ignore parse errors
      }
    }
    return { user: null, isAuthenticated: false };
  };

  return {
    ...initializeAuth(),
    login: async (email: string, password: string) => {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      const foundUser = users.find(
        (u) => u.email === email && u.password === password
      );

      if (foundUser) {
        const { password: _, ...user } = foundUser;
        if (typeof window !== 'undefined') {
          localStorage.setItem('auth-user', JSON.stringify(user));
        }
        set({ user, isAuthenticated: true });
        return user;
      }
      return null;
    },
    logout: () => {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('auth-user');
      }
      set({ user: null, isAuthenticated: false });
    },
  };
});
