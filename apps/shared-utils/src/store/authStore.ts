/**
 * Global auth store using Zustand.
 * Can be consumed by any micro-frontend that imports this remote.
 */
import { createStore } from 'zustand/vanilla';

export interface AuthUser {
  id:    string;
  name:  string;
  email: string;
  role:  'admin' | 'user';
}

interface AuthState {
  user:            AuthUser | null;
  isAuthenticated: boolean;
  setUser:  (user: AuthUser) => void;
  clearUser: () => void;
}

const TOKEN_KEY = 'mf_auth_token';
const USER_KEY  = 'mf_auth_user';

function loadUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

export const authStore = createStore<AuthState>((set) => ({
  user:            loadUser(),
  isAuthenticated: loadUser() !== null,

  setUser(user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    set({ user, isAuthenticated: true });
    window.dispatchEvent(new CustomEvent('mf:authStateChange', { detail: user }));
  },

  clearUser() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    set({ user: null, isAuthenticated: false });
    window.dispatchEvent(new CustomEvent('mf:authStateChange', { detail: null }));
  },
}));

/** Cross-MFE helper — subscribe to auth changes in any framework */
export function onAuthChange(cb: (user: AuthUser | null) => void): () => void {
  const handler = (e: Event) => cb((e as CustomEvent<AuthUser | null>).detail);
  window.addEventListener('mf:authStateChange', handler);
  return () => window.removeEventListener('mf:authStateChange', handler);
}
