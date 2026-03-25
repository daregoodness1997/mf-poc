import type { AuthUser, LoginCredentials, RegisterData } from './types';

const TOKEN_KEY = 'mf_auth_token';
const USER_KEY  = 'mf_auth_user';

/** Simulates a real API call (replace with fetch to your backend). */
export async function login(credentials: LoginCredentials): Promise<AuthUser> {
  const { email, password } = credentials;
  if (!email || !password) throw new Error('Email and password are required');

  // Mock network delay
  await delay(400);

  const user: AuthUser = {
    id:    crypto.randomUUID(),
    name:  email.split('@')[0],
    email,
    role:  email.startsWith('admin') ? 'admin' : 'user',
  };
  const token = buildMockToken(user.id);

  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  return user;
}

export async function register(data: RegisterData): Promise<AuthUser> {
  const { name, email, password, confirmPassword } = data;
  if (password !== confirmPassword) throw new Error('Passwords do not match');

  await delay(400);

  const user: AuthUser = { id: crypto.randomUUID(), name, email, role: 'user' };
  const token = buildMockToken(user.id);

  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  return user;
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function getCurrentUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

export function isTokenValid(): boolean {
  const token = getToken();
  if (!token) return false;
  try {
    const payload = JSON.parse(atob(token)) as { exp: number };
    return payload.exp > Date.now();
  } catch {
    return false;
  }
}

/* ── helpers ──────────────────────────────────────────────────────────── */
function delay(ms: number) { return new Promise((r) => setTimeout(r, ms)); }
function buildMockToken(userId: string) {
  return btoa(JSON.stringify({ sub: userId, iat: Date.now(), exp: Date.now() + 3_600_000 }));
}
