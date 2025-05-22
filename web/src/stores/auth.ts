import { toast } from 'solid-sonner';
import { createSignal } from 'solid-js';

import { apiClient } from '@/api/base';
import {
  email,
  InferOutput,
  minValue,
  nonEmpty,
  number,
  object,
  parse,
  pipe,
  string,
} from 'valibot';
import { useNavigate } from '@solidjs/router';

const userSchema = object({
  id: pipe(number(), minValue(1)),
  email: pipe(string(), nonEmpty(), email()),
  name: pipe(string(), nonEmpty()),
});

export type User = InferOutput<typeof userSchema>;

export interface Auth {
  isAuthenticated: boolean | undefined;
  user: User | null;
}

const defaultAuth: Auth = {
  isAuthenticated: undefined,
  user: null,
};

export const [auth, setAuth] = createSignal<Auth>(defaultAuth);

export async function checkAuth() {
  try {
    const res = await apiClient<User>('/api/auth', { requireAuth: true });
    setAuth({ isAuthenticated: true, user: res });
  } catch (err) {
    setAuth({ isAuthenticated: false, user: null });
    console.error(err);
  }
}

export async function loginUser(email: string, password: string) {
  try {
    const res = await apiClient<{ token: string; user: User }>('/api/auth/login', {
      method: 'POST',
      requireAuth: false,
      body: { email, password },
    });
    localStorage.setItem('token', res.token);
    setAuth({ isAuthenticated: true, user: res.user });
    toast.success('You are logged in');
    return true;
  } catch (err) {
    toast.error('Could not log you in', {
      description: 'Please try again later',
    });
    return false;
  }
}

export function getUserAfterOauthSuccess(token: string) {
  const navigate = useNavigate();

  try {
    const jsonStr = atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'));
    const user = JSON.parse(jsonStr);
    const res = parse(userSchema, user);

    localStorage.setItem('token', token);
    setAuth({ isAuthenticated: true, user: res });
    navigate('/', { replace: true });
  } catch (err) {
    localStorage.removeItem('token');
    setAuth({ isAuthenticated: false, user: null });
    navigate('/auth/failure', { replace: true });
    console.error(err);
  }
}

export async function registerUser(email: string, password: string, name: string) {
  try {
    const res = await apiClient<{ token: string; user: User }>('/api/auth/register', {
      method: 'POST',
      requireAuth: false,
      body: { email, password, name },
    });
    localStorage.setItem('token', res.token);
    setAuth({ isAuthenticated: true, user: res.user });
    toast.success('You account was created');
    return true;
  } catch (err) {
    toast.error('Could not create your account', {
      description: 'Please try again later',
    });
    return false;
  }
}

export const oAuthApps = ['github', 'google'] as const;

export type OAuthApp = (typeof oAuthApps)[number];

export async function forgotPassword() {
  // email: string
  // TODO: implement forgot password
  try {
    return true;
  } catch (err) {
    return false;
  }
}

export function logout() {
  localStorage.removeItem('token');
  toast.success('Logged out successfully');
  window.location.href = `/auth/login?next=${window.location.pathname}`;
}
