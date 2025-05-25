interface ApiClientOptions {
  headers?: HeadersInit;
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: any;

  requireAuth?: boolean;
  noJsonParse?: boolean;
}

export const baseUrl = import.meta.env.DEV ? 'http://localhost:4000' : 'http://localhost:4000';

export async function apiClient<T = unknown>(endpoint: string, options?: ApiClientOptions) {
  const token = localStorage.getItem('token');
  const requireAuth = options?.requireAuth ?? true;
  const noJsonParse = options?.noJsonParse ?? false;

  if (requireAuth && !token) {
    const details = { endpoint, error: 'Please log in and try again' };
    console.error(details);
    return Promise.reject(new Error(details.error));
  }

  const res = await fetch(baseUrl + endpoint, {
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...(options?.headers || {}),
      ...(requireAuth && !!token ? { Authorization: token } : {}),
    },
    credentials: 'include',
    method: options?.method ?? 'GET',
    ...(options?.body ? { body: JSON.stringify(options.body) } : {}),
  });

  if (!res.ok && !noJsonParse) {
    const error = await res.json();
    return Promise.reject(error);
  }

  return !noJsonParse ? (res.json() as T) : null;
}
