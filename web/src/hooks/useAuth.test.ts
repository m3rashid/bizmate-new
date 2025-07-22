import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

import * as baseApi from "@/api/base";
import * as helpers from "@/lib/helpers";
import { useAuthStore } from "@/hooks/useAuth";

// Mock dependencies
vi.mock("@/api/base");
vi.mock("@/lib/helpers");

const mockApiClient = vi.mocked(baseApi.apiClient);
const mockGetUserFromJwtToken = vi.mocked(helpers.getUserFromJwtToken);

const mockUser = {
  id: 1,
  name: "Test User",
  email: "test@example.com",
};

const mockJwtUser = {
  ...mockUser,
  exp: Math.floor(Date.now() / 1000) + 3600,
  iat: Math.floor(Date.now() / 1000),
};

const mockToken = "mock-jwt-token";

describe("useAuth", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();

    // Reset store to initial state
    useAuthStore.setState({
      user: null,
      isLoading: true,
      isAuthenticated: undefined,
    });
  });

  afterEach(() => {
    localStorage.clear();
  });

  describe("initial state", () => {
    it("should have correct initial state", () => {
      const store = useAuthStore.getState();

      expect(store.user).toBeNull();
      expect(store.isLoading).toBe(true);
      expect(store.isAuthenticated).toBeUndefined();
    });
  });

  describe("checkAuth", () => {
    it("should authenticate user from localStorage token", async () => {
      localStorage.setItem("token", mockToken);
      mockGetUserFromJwtToken.mockReturnValue(mockJwtUser);

      await act(async () => {
        await useAuthStore.getState().checkAuth();
      });

      const store = useAuthStore.getState();
      expect(store.isAuthenticated).toBe(true);
      expect(store.user).toBe(mockUser);
      expect(store.isLoading).toBe(false);
    });

    it("should fetch user from API when token is invalid", async () => {
      localStorage.setItem("token", mockToken);
      mockGetUserFromJwtToken.mockReturnValue(null);
      mockApiClient.mockResolvedValue(mockUser);

      await act(async () => {
        await useAuthStore.getState().checkAuth();
      });

      expect(mockApiClient).toHaveBeenCalledWith("/api/auth", { requireAuth: true });

      const store = useAuthStore.getState();
      expect(store.isAuthenticated).toBe(true);
      expect(store.user).toBe(mockUser);
      expect(store.isLoading).toBe(false);
    });

    it("should set unauthenticated state when API call fails", async () => {
      localStorage.setItem("token", mockToken);
      mockGetUserFromJwtToken.mockReturnValue(null);
      mockApiClient.mockRejectedValue(new Error("Unauthorized"));

      await act(async () => {
        await useAuthStore.getState().checkAuth();
      });

      const store = useAuthStore.getState();
      expect(store.isAuthenticated).toBe(false);
      expect(store.user).toBeNull();
      expect(store.isLoading).toBe(false);
    });

    it("should handle missing token", async () => {
      mockGetUserFromJwtToken.mockReturnValue(null);
      mockApiClient.mockRejectedValue(new Error("No token"));

      await act(async () => {
        await useAuthStore.getState().checkAuth();
      });

      const store = useAuthStore.getState();
      expect(store.isAuthenticated).toBe(false);
      expect(store.user).toBeNull();
      expect(store.isLoading).toBe(false);
    });
  });

  describe("loginUser", () => {
    const email = "test@example.com";
    const password = "password123";

    it("should login user successfully", async () => {
      const mockResponse = { token: mockToken, user: mockUser };
      mockApiClient.mockResolvedValue(mockResponse);

      let result: boolean;
      await act(async () => {
        result = await useAuthStore.getState().loginUser(email, password);
      });

      expect(result!).toBe(true);
      expect(mockApiClient).toHaveBeenCalledWith("/api/auth/login", {
        method: "POST",
        requireAuth: false,
        body: { email, password },
      });
      expect(localStorage.setItem).toHaveBeenCalledWith("token", mockToken);

      const store = useAuthStore.getState();
      expect(store.isAuthenticated).toBe(true);
      expect(store.user).toBe(mockUser);
      expect(store.isLoading).toBe(false);
    });

    it("should handle login failure", async () => {
      mockApiClient.mockRejectedValue(new Error("Invalid credentials"));

      let result: boolean;
      await act(async () => {
        result = await useAuthStore.getState().loginUser(email, password);
      });

      expect(result!).toBe(false);
      expect(localStorage.setItem).not.toHaveBeenCalled();
    });

    it("should handle null response from API", async () => {
      mockApiClient.mockResolvedValue(null);

      let result: boolean;
      await act(async () => {
        result = await useAuthStore.getState().loginUser(email, password);
      });

      expect(result!).toBe(false);
    });
  });

  describe("registerUser", () => {
    const email = "test@example.com";
    const password = "password123";
    const name = "Test User";

    it("should register user successfully", async () => {
      const mockResponse = { token: mockToken, user: mockUser };
      mockApiClient.mockResolvedValue(mockResponse);

      let result: boolean;
      await act(async () => {
        result = await useAuthStore.getState().registerUser(email, password, name);
      });

      expect(result!).toBe(true);
      expect(mockApiClient).toHaveBeenCalledWith("/api/auth/register", {
        method: "POST",
        requireAuth: false,
        body: { email, password, name },
      });
      expect(localStorage.setItem).toHaveBeenCalledWith("token", mockToken);

      const store = useAuthStore.getState();
      expect(store.isAuthenticated).toBe(true);
      expect(store.user).toBe(mockUser);
      expect(store.isLoading).toBe(false);
    });

    it("should handle registration failure", async () => {
      mockApiClient.mockRejectedValue(new Error("Email already exists"));

      let result: boolean;
      await act(async () => {
        result = await useAuthStore.getState().registerUser(email, password, name);
      });

      expect(result!).toBe(false);
      expect(localStorage.setItem).not.toHaveBeenCalled();
    });
  });

  describe("getUserAfterOauthSuccess", () => {
    it("should handle OAuth success with valid token", async () => {
      mockGetUserFromJwtToken.mockReturnValue(mockJwtUser);

      let result: boolean;
      await act(async () => {
        result = await useAuthStore.getState().getUserAfterOauthSuccess(mockToken);
      });

      expect(result!).toBe(true);
      expect(localStorage.setItem).toHaveBeenCalledWith("token", mockToken);

      const store = useAuthStore.getState();
      expect(store.isAuthenticated).toBe(true);
      expect(store.user).toBe(mockUser);
      expect(store.isLoading).toBe(false);
    });

    it("should handle OAuth success with invalid token", async () => {
      mockGetUserFromJwtToken.mockReturnValue(null);

      let result: boolean;
      await act(async () => {
        result = await useAuthStore.getState().getUserAfterOauthSuccess(mockToken);
      });

      expect(result!).toBe(false);
      expect(localStorage.removeItem).toHaveBeenCalledWith("token");

      const store = useAuthStore.getState();
      expect(store.isAuthenticated).toBe(false);
      expect(store.user).toBeNull();
      expect(store.isLoading).toBe(false);
    });

    it("should handle OAuth token parsing error", async () => {
      mockGetUserFromJwtToken.mockImplementation(() => {
        throw new Error("Invalid token");
      });

      let result: boolean;
      await act(async () => {
        result = await useAuthStore.getState().getUserAfterOauthSuccess(mockToken);
      });

      expect(result!).toBe(false);
      expect(localStorage.removeItem).toHaveBeenCalledWith("token");
    });
  });

  describe("logout", () => {
    it("should logout user correctly", () => {
      // Set up authenticated state
      useAuthStore.setState({
        user: mockUser,
        isAuthenticated: true,
        isLoading: false,
      });
      localStorage.setItem("token", mockToken);

      act(() => {
        useAuthStore.getState().logout();
      });

      expect(localStorage.removeItem).toHaveBeenCalledWith("token");

      const store = useAuthStore.getState();
      expect(store.isAuthenticated).toBe(false);
      expect(store.user).toBeNull();
      expect(store.isLoading).toBe(false);
    });
  });

  describe("hook integration", () => {
    it("should provide all auth state and actions", () => {
      const { result } = renderHook(() => useAuthStore());

      expect(result.current.user).toBeNull();
      expect(result.current.isAuthenticated).toBeUndefined();
      expect(result.current.isLoading).toBe(true);

      expect(typeof result.current.checkAuth).toBe("function");
      expect(typeof result.current.loginUser).toBe("function");
      expect(typeof result.current.registerUser).toBe("function");
      expect(typeof result.current.getUserAfterOauthSuccess).toBe("function");
      expect(typeof result.current.logout).toBe("function");
    });

    it("should update when store state changes", async () => {
      const { result } = renderHook(() => useAuthStore());

      expect(result.current.user).toBeNull();

      await act(async () => {
        useAuthStore.setState({
          user: mockUser,
          isAuthenticated: true,
          isLoading: false,
        });
      });

      expect(result.current.user).toBe(mockUser);
      expect(result.current.isAuthenticated).toBe(true);
      expect(result.current.isLoading).toBe(false);
    });
  });
});
