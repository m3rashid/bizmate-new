import { toast } from 'solid-sonner';
import { createSignal } from 'solid-js';
import { useNavigate } from '@solidjs/router';

import { User } from '@/types/user';
import { apiClient } from '@/api/base';
import { getUserFromJwtToken } from '@/utils/helpers';

export interface Auth {
  user: User | null;
  isAuthenticated: boolean | undefined;
}

export const [auth, setAuth] = createSignal<Auth>({ isAuthenticated: undefined, user: null });

export async function checkAuth() {
  try {
    const token = localStorage.getItem('token');
    let user = getUserFromJwtToken(token);
    if (user) {
      setAuth({ isAuthenticated: true, user });
      return;
    }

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
    if (!res) throw new Error('Error in logging into your account');
    localStorage.setItem('token', res.token);
    setAuth({ isAuthenticated: true, user: res.user });
    toast.success('Welcome', { description: 'You are logged in' });
    return true;
  } catch (err) {
    toast.error('Could not log you in', { description: 'Please try again later' });
    return false;
  }
}

export function getUserAfterOauthSuccess(token: string) {
  const navigate = useNavigate();

  try {
    const user = getUserFromJwtToken(token);
    if (!user) throw new Error('User not found');

    localStorage.setItem('token', token);
    setAuth({ isAuthenticated: true, user });
    toast.success('Welcome', { description: 'You are logged in' });
    navigate('/', { replace: true });
  } catch (err) {
    localStorage.removeItem('token');
    setAuth({ isAuthenticated: false, user: null });
    toast.error('Could not log you in', { description: 'Please try again later' });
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
    if (!res) throw new Error('Error in registering your account');
    localStorage.setItem('token', res.token);
    setAuth({ isAuthenticated: true, user: res.user });
    toast.success('You account was created');
    return true;
  } catch (err) {
    toast.error('Could not create your account', { description: 'Please try again later' });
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
