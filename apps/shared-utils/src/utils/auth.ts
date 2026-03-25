const TOKEN_KEY = 'mf_auth_token';
const USER_KEY  = 'mf_auth_user';

export interface AuthPayload {
  sub: string;
  iat: number;
  exp: number;
}

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function removeToken(): void {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export function parseToken(token: string): AuthPayload | null {
  try {
    return JSON.parse(atob(token)) as AuthPayload;
  } catch {
    return null;
  }
}

export function isTokenExpired(token: string): boolean {
  const payload = parseToken(token);
  if (!payload) return true;
  return payload.exp < Date.now();
}

export function isAuthenticated(): boolean {
  const token = getToken();
  return token !== null && !isTokenExpired(token);
}

/** Builds an Authorization header value. Returns undefined when no token exists. */
export function authHeader(): string | undefined {
  const token = getToken();
  return token ? `Bearer ${token}` : undefined;
}
