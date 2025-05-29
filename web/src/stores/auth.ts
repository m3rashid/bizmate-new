import { createSignal } from "solid-js";

import { User } from "@/types/user";
import { apiClient } from "@/api/base";
import { getUserFromJwtToken } from "@/utils/helpers";

export interface Auth {
  user: User | null;
  isAuthenticated: boolean | undefined;
}

export const [auth, setAuth] = createSignal<Auth>({ isAuthenticated: undefined, user: null });

export async function checkAuth() {
  try {
    const token = localStorage.getItem("token");
    let user = getUserFromJwtToken(token);
    if (user) {
      setAuth({ isAuthenticated: true, user });
      return;
    }

    const res = await apiClient<User>("/api/auth", { requireAuth: true });
    setAuth({ isAuthenticated: true, user: res });
  } catch (err) {
    setAuth({ isAuthenticated: false, user: null });
    console.error(err);
  }
}

export async function loginUser(email: string, password: string) {
  try {
    const res = await apiClient<{ token: string; user: User }>("/api/auth/login", {
      method: "POST",
      requireAuth: false,
      body: { email, password },
    });
    if (!res) throw new Error("Error in logging into your account");
    localStorage.setItem("token", res.token);
    setAuth({ isAuthenticated: true, user: res.user });
    return true;
  } catch (err) {
    return false;
  }
}

export function getUserAfterOauthSuccess(token: string) {
  try {
    const user = getUserFromJwtToken(token);
    if (!user) throw new Error("User not found");

    localStorage.setItem("token", token);
    setAuth({ isAuthenticated: true, user });
    return true;
  } catch (err) {
    console.error(err);
    localStorage.removeItem("token");
    setAuth({ isAuthenticated: false, user: null });
    return false;
  }
}

export async function registerUser(email: string, password: string, name: string) {
  try {
    const res = await apiClient<{ token: string; user: User }>("/api/auth/register", {
      method: "POST",
      requireAuth: false,
      body: { email, password, name },
    });
    if (!res) throw new Error("Error in registering your account");
    localStorage.setItem("token", res.token);
    setAuth({ isAuthenticated: true, user: res.user });
    return true;
  } catch (err) {
    return false;
  }
}

export const oAuthApps = ["github", "google"] as const;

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
  localStorage.removeItem("token");
  window.location.href = `/auth/login?next=${window.location.pathname}`;
}
