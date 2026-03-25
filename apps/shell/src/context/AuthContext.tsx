import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
}

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const TOKEN_KEY = 'mf_auth_token';
const USER_KEY  = 'mf_auth_user';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? (JSON.parse(raw) as AuthUser) : null;
    } catch {
      return null;
    }
  });

  const isAuthenticated = user !== null;

  async function login(email: string, password: string) {
    // Replace with your real API call.
    // For demo purposes we accept any non-empty credentials.
    if (!email || !password) throw new Error('Email and password are required');

    const mockUser: AuthUser = {
      id:    '1',
      name:  email.split('@')[0],
      email,
      role: email.includes('admin') ? 'admin' : 'user',
    };
    const mockToken = btoa(JSON.stringify({ sub: mockUser.id, exp: Date.now() + 3_600_000 }));

    localStorage.setItem(TOKEN_KEY, mockToken);
    localStorage.setItem(USER_KEY, JSON.stringify(mockUser));
    setUser(mockUser);
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setUser(null);
  }

  // Sync when the auth remote fires mf:login (cross-MFE event)
  useEffect(() => {
    const onMfLogin = (e: Event) => {
      const detail = (e as CustomEvent<AuthUser | null>).detail;
      if (detail) setUser(detail);
    };
    window.addEventListener('mf:login', onMfLogin);
    return () => window.removeEventListener('mf:login', onMfLogin);
  }, []);

  // Sync logout across browser tabs via storage event
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === TOKEN_KEY && !e.newValue) setUser(null);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
