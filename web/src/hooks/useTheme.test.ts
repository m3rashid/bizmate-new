import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

import * as themes from "@/lib/themes";
import { useTheme, useThemeStore, colorModes } from "@/hooks/useTheme";

// Mock dependencies
vi.mock("@/lib/themes");

const mockThemeConfigs = [
  {
    id: "theme1",
    name: "Theme 1",
    light: {
      background: "#ffffff",
      foreground: "#000000",
      card: "#ffffff",
      cardForeground: "#000000",
      popover: "#ffffff",
      popoverForeground: "#000000",
      primary: "#000000",
      primaryForeground: "#ffffff",
      secondary: "#f1f5f9",
      secondaryForeground: "#0f172a",
      muted: "#f1f5f9",
      mutedForeground: "#64748b",
      accent: "#f1f5f9",
      accentForeground: "#0f172a",
      destructive: "#ef4444",
      destructiveForeground: "#fef2f2",
      border: "#e2e8f0",
      input: "#e2e8f0",
      ring: "#000000",
      chart1: "#e11d48",
      chart2: "#f97316",
      chart3: "#eab308",
      chart4: "#22c55e",
      chart5: "#3b82f6",
      sidebar: "#ffffff",
      sidebarForeground: "#000000",
      sidebarPrimary: "#000000",
      sidebarPrimaryForeground: "#ffffff",
      sidebarAccent: "#f1f5f9",
      sidebarAccentForeground: "#0f172a",
      sidebarBorder: "#e2e8f0",
      sidebarRing: "#000000",
    },
    dark: {
      background: "#0f172a",
      foreground: "#f1f5f9",
      card: "#0f172a",
      cardForeground: "#f1f5f9",
      popover: "#0f172a",
      popoverForeground: "#f1f5f9",
      primary: "#ffffff",
      primaryForeground: "#0f172a",
      secondary: "#1e293b",
      secondaryForeground: "#f1f5f9",
      muted: "#1e293b",
      mutedForeground: "#94a3b8",
      accent: "#1e293b",
      accentForeground: "#f1f5f9",
      destructive: "#7f1d1d",
      destructiveForeground: "#fef2f2",
      border: "#1e293b",
      input: "#1e293b",
      ring: "#ffffff",
      chart1: "#e11d48",
      chart2: "#f97316",
      chart3: "#eab308",
      chart4: "#22c55e",
      chart5: "#3b82f6",
      sidebar: "#0f172a",
      sidebarForeground: "#f1f5f9",
      sidebarPrimary: "#ffffff",
      sidebarPrimaryForeground: "#0f172a",
      sidebarAccent: "#1e293b",
      sidebarAccentForeground: "#f1f5f9",
      sidebarBorder: "#1e293b",
      sidebarRing: "#ffffff",
    },
  },
  {
    id: "theme2",
    name: "Theme 2",
    light: {
      background: "#ffffff",
      foreground: "#111111",
      card: "#ffffff",
      cardForeground: "#111111",
      popover: "#ffffff",
      popoverForeground: "#111111",
      primary: "#111111",
      primaryForeground: "#ffffff",
      secondary: "#f8f9fa",
      secondaryForeground: "#111111",
      muted: "#f8f9fa",
      mutedForeground: "#6c757d",
      accent: "#f8f9fa",
      accentForeground: "#111111",
      destructive: "#dc3545",
      destructiveForeground: "#fff5f5",
      border: "#dee2e6",
      input: "#dee2e6",
      ring: "#111111",
      chart1: "#e11d48",
      chart2: "#f97316",
      chart3: "#eab308",
      chart4: "#22c55e",
      chart5: "#3b82f6",
      sidebar: "#ffffff",
      sidebarForeground: "#111111",
      sidebarPrimary: "#111111",
      sidebarPrimaryForeground: "#ffffff",
      sidebarAccent: "#f8f9fa",
      sidebarAccentForeground: "#111111",
      sidebarBorder: "#dee2e6",
      sidebarRing: "#111111",
    },
    dark: {
      background: "#1a1a1a",
      foreground: "#eeeeee",
      card: "#1a1a1a",
      cardForeground: "#eeeeee",
      popover: "#1a1a1a",
      popoverForeground: "#eeeeee",
      primary: "#eeeeee",
      primaryForeground: "#1a1a1a",
      secondary: "#2d2d2d",
      secondaryForeground: "#eeeeee",
      muted: "#2d2d2d",
      mutedForeground: "#a1a1a1",
      accent: "#2d2d2d",
      accentForeground: "#eeeeee",
      destructive: "#991b1b",
      destructiveForeground: "#fff5f5",
      border: "#2d2d2d",
      input: "#2d2d2d",
      ring: "#eeeeee",
      chart1: "#e11d48",
      chart2: "#f97316",
      chart3: "#eab308",
      chart4: "#22c55e",
      chart5: "#3b82f6",
      sidebar: "#1a1a1a",
      sidebarForeground: "#eeeeee",
      sidebarPrimary: "#eeeeee",
      sidebarPrimaryForeground: "#1a1a1a",
      sidebarAccent: "#2d2d2d",
      sidebarAccentForeground: "#eeeeee",
      sidebarBorder: "#2d2d2d",
      sidebarRing: "#eeeeee",
    },
  },
];

const mockGetThemeById = vi.mocked(themes.getThemeById);
const mockGetCssVariablesForTheme = vi.mocked(themes.getCssVariablesForTheme);

describe("useTheme", () => {
  let mockMediaQuery: {
    matches: boolean;
    addEventListener: ReturnType<typeof vi.fn>;
    removeEventListener: ReturnType<typeof vi.fn>;
  };

  beforeEach(() => {
    vi.clearAllMocks();

    // Setup theme mocks
    vi.mocked(themes).themeConfigs = mockThemeConfigs as any;
    mockGetThemeById.mockImplementation((id: string) => mockThemeConfigs.find((theme) => theme.id === id) || undefined);
    mockGetCssVariablesForTheme.mockReturnValue({
      "--primary": "#000000",
      "--secondary": "#ffffff",
    });

    // Setup media query mock
    mockMediaQuery = {
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    };

    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: vi.fn().mockReturnValue(mockMediaQuery),
    });

    // Setup document mock
    const mockRoot = {
      style: {
        setProperty: vi.fn(),
      },
      classList: {
        add: vi.fn(),
        remove: vi.fn(),
      },
    };

    Object.defineProperty(document, "documentElement", {
      writable: true,
      value: mockRoot,
    });

    // Clear localStorage
    localStorage.clear();
  });

  afterEach(() => {
    // Reset store state
    useThemeStore.setState({
      theme: mockThemeConfigs[0],
      colorMode: colorModes.system,
      resolvedMode: colorModes.light,
      availableThemes: mockThemeConfigs,
    });
  });

  describe("useThemeStore", () => {
    it("should initialize with default values", () => {
      const store = useThemeStore.getState();

      expect(store.theme).toBe(mockThemeConfigs[0]);
      expect(store.colorMode).toBe(colorModes.system);
      expect(store.resolvedMode).toBe(colorModes.light);
      expect(store.availableThemes).toBe(mockThemeConfigs);
    });

    it("should set theme correctly", () => {
      act(() => {
        useThemeStore.getState().setTheme("theme2");
      });

      const store = useThemeStore.getState();
      expect(store.theme).toBe(mockThemeConfigs[1]);
    });

    it("should not set theme for invalid theme id", () => {
      const initialTheme = useThemeStore.getState().theme;

      act(() => {
        useThemeStore.getState().setTheme("invalid-theme");
      });

      const store = useThemeStore.getState();
      expect(store.theme).toBe(initialTheme);
    });

    it("should set color mode correctly", () => {
      act(() => {
        useThemeStore.getState().setColorMode(colorModes.dark);
      });

      const store = useThemeStore.getState();
      expect(store.colorMode).toBe(colorModes.dark);
      expect(store.resolvedMode).toBe(colorModes.dark);
    });

    it("should resolve system color mode correctly", () => {
      mockMediaQuery.matches = true;

      act(() => {
        useThemeStore.getState().setColorMode(colorModes.system);
      });

      const store = useThemeStore.getState();
      expect(store.colorMode).toBe(colorModes.system);
      expect(store.resolvedMode).toBe(colorModes.dark);
    });

    it("should toggle color mode correctly", () => {
      // Start with system
      expect(useThemeStore.getState().colorMode).toBe(colorModes.system);

      act(() => {
        useThemeStore.getState().toggleColorMode();
      });
      expect(useThemeStore.getState().colorMode).toBe(colorModes.light);

      act(() => {
        useThemeStore.getState().toggleColorMode();
      });
      expect(useThemeStore.getState().colorMode).toBe(colorModes.dark);

      act(() => {
        useThemeStore.getState().toggleColorMode();
      });
      expect(useThemeStore.getState().colorMode).toBe(colorModes.system);
    });

    it("should apply theme to document", () => {
      act(() => {
        useThemeStore.getState().setTheme("theme1");
        useThemeStore.getState().setColorMode(colorModes.light);
      });

      expect(mockGetCssVariablesForTheme).toHaveBeenCalledWith(mockThemeConfigs[0].light);
      expect(document.documentElement.style.setProperty).toHaveBeenCalledWith("--primary", "#000000");
      expect(document.documentElement.classList.remove).toHaveBeenCalledWith("dark");
    });

    it("should apply dark mode class correctly", () => {
      act(() => {
        useThemeStore.getState().setColorMode(colorModes.dark);
      });

      expect(document.documentElement.classList.add).toHaveBeenCalledWith("dark");
    });
  });

  describe("useTheme hook", () => {
    it("should return theme store state and actions", () => {
      const { result } = renderHook(() => useTheme());

      expect(result.current.theme).toBe(mockThemeConfigs[0]);
      expect(result.current.colorMode).toBe(colorModes.system);
      expect(typeof result.current.setTheme).toBe("function");
      expect(typeof result.current.setColorMode).toBe("function");
      expect(typeof result.current.toggleColorMode).toBe("function");
    });

    it("should initialize theme on mount", () => {
      const { result } = renderHook(() => useTheme());

      expect(result.current.initializeTheme).toBeDefined();
      expect(typeof result.current.initializeTheme).toBe("function");
    });

    it("should set up media query listener", () => {
      renderHook(() => useTheme());

      expect(window.matchMedia).toHaveBeenCalledWith("(prefers-color-scheme: dark)");
      expect(mockMediaQuery.addEventListener).toHaveBeenCalledWith("change", expect.any(Function));
    });

    it("should clean up media query listener on unmount", () => {
      const { unmount } = renderHook(() => useTheme());

      unmount();

      expect(mockMediaQuery.removeEventListener).toHaveBeenCalledWith("change", expect.any(Function));
    });

    it("should handle system color mode changes", () => {
      useThemeStore.setState({ colorMode: colorModes.system });

      renderHook(() => useTheme());

      // Simulate system color mode change
      const changeHandler = mockMediaQuery.addEventListener.mock.calls[0][1];
      act(() => {
        changeHandler({ matches: true } as MediaQueryListEvent);
      });

      expect(useThemeStore.getState().resolvedMode).toBe(colorModes.dark);
    });

    it("should not respond to system changes when not in system mode", () => {
      useThemeStore.setState({
        colorMode: colorModes.light,
        resolvedMode: colorModes.light,
      });

      renderHook(() => useTheme());

      const changeHandler = mockMediaQuery.addEventListener.mock.calls[0][1];
      act(() => {
        changeHandler({ matches: true } as MediaQueryListEvent);
      });

      // Should remain light mode, not change to dark
      expect(useThemeStore.getState().resolvedMode).toBe(colorModes.light);
    });
  });

  describe("localStorage persistence", () => {
    it("should persist theme and color mode to localStorage", () => {
      act(() => {
        useThemeStore.getState().setTheme("theme2");
        useThemeStore.getState().setColorMode(colorModes.dark);
      });

      // Check if localStorage was called (mocked in setup)
      expect(localStorage.setItem).toHaveBeenCalled();
    });
  });
});
