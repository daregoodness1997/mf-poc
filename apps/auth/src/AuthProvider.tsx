import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import * as authService from './authService';
import type { AuthUser } from './types';

interface AuthContextValue {
  user:            AuthUser | null;
  isAuthenticated: boolean;
  login:           (email: string, password: string) => Promise<void>;
  register:        (name: string, email: string, password: string, confirmPassword: string) => Promise<void>;
  logout:          () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => {
    return authService.isTokenValid() ? authService.getCurrentUser() : null;
  });

  async function login(email: string, password: string) {
    const u = await authService.login({ email, password });
    setUser(u);
  }

  async function register(name: string, email: string, password: string, confirmPassword: string) {
    const u = await authService.register({ name, email, password, confirmPassword });
    setUser(u);
  }

  function logout() {
    authService.logout();
    setUser(null);
  }

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'mf_auth_token' && !e.newValue) setUser(null);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: user !== null, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useRemoteAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useRemoteAuth must be used within AuthProvider');
  return ctx;
}
