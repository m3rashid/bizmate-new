interface ApiClientOptions {
  body?: any;
  headers?: HeadersInit;
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

  requireAuth?: boolean;
  noJsonParse?: boolean;
  workspaceId?: number;
}

export const baseUrl = import.meta.env.DEV ? "http://localhost:4000" : "http://localhost:4000";

export async function apiClient<T = unknown>(endpoint: string, options?: ApiClientOptions) {
  const token = localStorage.getItem("token");
  const requireAuth = options?.requireAuth ?? true;
  const noJsonParse = options?.noJsonParse ?? false;

  if (requireAuth && !token) {
    const details = { endpoint, error: "Please log in and try again" };
    console.error(details);
    return Promise.reject(new Error(details.error));
  }

  const res = await fetch(baseUrl + endpoint, {
    credentials: "include",
    method: options?.method ?? "GET",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(options?.headers || {}),
      ...(requireAuth && !!token ? { Authorization: token } : {}),
      ...(options?.workspaceId ? { "X-Workspace-Id": options.workspaceId.toString() } : {}),
    },
    ...(options?.body ? { body: JSON.stringify(options.body) } : {}),
  });

  if (noJsonParse) return res as unknown as T;

  if (!res.ok) {
    const error = await res.json();
    return Promise.reject(error);
  }

  return !noJsonParse ? (res.json() as T) : null;
}
