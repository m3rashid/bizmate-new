import { createSignal } from 'solid-js';

export interface User {
  id: string;
  email: string;
  name: string;
}

export interface Auth {
  isAuthenticated: boolean;
  user: User | null;
}

const defaultAuth: Auth = {
  isAuthenticated: false,
  user: null,
};

const [getAuth, setAuth] = createSignal<Auth>(defaultAuth);

export function useAuth() {
  function checkAuth() {}

  return {
    checkAuth,
    getAuth,
    setAuth,
  };
}
