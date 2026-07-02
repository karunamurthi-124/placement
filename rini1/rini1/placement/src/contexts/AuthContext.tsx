import React, { createContext, useContext, useState, useCallback } from 'react';
import type { User, UserRole } from '@/types';
import { authAPI, ApiError } from '@/services/api';

interface LoginResult {
  success: boolean;
  error?: string;
  user?: User;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: UserRole) => Promise<LoginResult>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

const STORAGE_KEY = 'placement_user';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const persist = (u: User | null) => {
    setUser(u);
    if (u) localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    else localStorage.removeItem(STORAGE_KEY);
  };

  const login = useCallback(async (email: string, password: string, role: UserRole): Promise<LoginResult> => {
    if (!email || !password) {
      return { success: false, error: 'Email and password are required.' };
    }

    try {
      // Backend now handles auto-creation: if email not found it creates the account.
      // We pass role so new accounts get the correct role.
      const loggedInUser = await authAPI.login(email.trim().toLowerCase(), password, role);
      persist(loggedInUser);
      return { success: true, user: loggedInUser };
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.code === 'INVALID_PASSWORD') {
          return { success: false, error: 'Incorrect password. Please try again.' };
        }
        if (err.status === 0) {
          return { success: false, error: 'Cannot reach the server. Is the backend running on port 5000?' };
        }
        return { success: false, error: err.message || 'Login failed.' };
      }
      return { success: false, error: 'An unexpected error occurred. Please try again.' };
    }
  }, []);

  const logout = useCallback(() => persist(null), []);

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
