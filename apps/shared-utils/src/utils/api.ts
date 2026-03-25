/**
 * API utility — thin wrapper around fetch with auth header injection,
 * JSON parsing, and typed error handling.
 */

export interface ApiError {
  status:  number;
  message: string;
}

export class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'HttpError';
  }
}

const TOKEN_KEY = 'mf_auth_token';

function getHeaders(extra?: HeadersInit): HeadersInit {
  const token = localStorage.getItem(TOKEN_KEY);
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...extra,
  };
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const text = await res.text().catch(() => res.statusText);
    throw new HttpError(res.status, text);
  }
  const ct = res.headers.get('content-type') ?? '';
  if (ct.includes('application/json')) return res.json() as Promise<T>;
  return res.text() as unknown as T;
}

export const api = {
  get<T>(url: string, headers?: HeadersInit): Promise<T> {
    return fetch(url, { method: 'GET', headers: getHeaders(headers) }).then(handleResponse<T>);
  },

  post<T>(url: string, body: unknown, headers?: HeadersInit): Promise<T> {
    return fetch(url, {
      method: 'POST',
      headers: getHeaders(headers),
      body: JSON.stringify(body),
    }).then(handleResponse<T>);
  },

  put<T>(url: string, body: unknown, headers?: HeadersInit): Promise<T> {
    return fetch(url, {
      method: 'PUT',
      headers: getHeaders(headers),
      body: JSON.stringify(body),
    }).then(handleResponse<T>);
  },

  patch<T>(url: string, body: unknown, headers?: HeadersInit): Promise<T> {
    return fetch(url, {
      method: 'PATCH',
      headers: getHeaders(headers),
      body: JSON.stringify(body),
    }).then(handleResponse<T>);
  },

  delete<T>(url: string, headers?: HeadersInit): Promise<T> {
    return fetch(url, { method: 'DELETE', headers: getHeaders(headers) }).then(handleResponse<T>);
  },
};
