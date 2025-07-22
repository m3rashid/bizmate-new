import { create } from "zustand";

import { apiClient } from "@/api/base";
import type { User } from "@/types/user";
import { getUserFromJwtToken } from "@/lib/helpers";

export type AuthState = {
  user: User | null;
  isAuthenticated: boolean | undefined;
  isLoading: boolean;
};

export type AuthActions = {
  checkAuth: () => Promise<void>;
  loginUser: (email: string, password: string) => Promise<boolean>;
  registerUser: (email: string, password: string, name: string) => Promise<boolean>;
  getUserAfterOauthSuccess: (token: string) => Promise<boolean>;
  logout: () => void;
};

export const useAuthStore = create<AuthState & AuthActions>((set) => ({
  user: null,
  isLoading: true,
  isAuthenticated: undefined,

  checkAuth: async () => {
    try {
      const token = localStorage.getItem("token");
      const user = getUserFromJwtToken(token);
      if (user) {
        set({ isAuthenticated: true, user, isLoading: false });
        return;
      }

      const res = await apiClient<User>("/api/auth", { requireAuth: true });
      set({ isAuthenticated: true, user: res, isLoading: false });
    } catch {
      localStorage.removeItem("token");
      set({ isAuthenticated: false, user: null, isLoading: false });
    }
  },

  loginUser: async (email, password) => {
    try {
      const res = await apiClient<{ token: string; user: User }>("/api/auth/login", {
        method: "POST",
        requireAuth: false,
        body: { email, password },
      });
      if (!res) throw new Error("Error in logging into your account");
      localStorage.setItem("token", res.token);
      set({ isAuthenticated: true, user: res.user, isLoading: false });
      return true;
    } catch {
      return false;
    }
  },

  registerUser: async (email, password, name) => {
    try {
      const res = await apiClient<{ token: string; user: User }>("/api/auth/register", {
        method: "POST",
        requireAuth: false,
        body: { email, password, name },
      });
      if (!res) throw new Error("Error in registering your account");
      localStorage.setItem("token", res.token);
      set({ isAuthenticated: true, user: res.user, isLoading: false });
      return true;
    } catch {
      return false;
    }
  },

  getUserAfterOauthSuccess: async (token) => {
    try {
      const user = getUserFromJwtToken(token);
      if (!user) throw new Error("User not found");

      localStorage.setItem("token", token);
      set({ isAuthenticated: true, user, isLoading: false });
      return true;
    } catch (err) {
      console.error(err);
      localStorage.removeItem("token");
      set({ isAuthenticated: false, user: null, isLoading: false });
      return false;
    }
  },

  logout: () => {
    localStorage.removeItem("token");
    set({ isAuthenticated: false, user: null, isLoading: false });
  },
}));
