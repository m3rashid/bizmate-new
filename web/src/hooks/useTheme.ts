import { create } from "zustand";
import { useEffect } from "react";
import { persist } from "zustand/middleware";

import { themeConfigs, getThemeById, getCssVariablesForTheme, type ThemeConfig } from "@/lib/themes";

export const colorModes = { light: "light", dark: "dark", system: "system" } as const;
export type ColorMode = keyof typeof colorModes;
export type ResolvedColorMode = Exclude<ColorMode, "system">;

interface ThemeState {
  theme: ThemeConfig;
  colorMode: ColorMode;
  resolvedMode: ResolvedColorMode;
  availableThemes: ThemeConfig[];
}

interface ThemeActions {
  setTheme: (themeId: string) => void;
  setColorMode: (mode: ColorMode) => void;
  toggleColorMode: () => void;
  initializeTheme: () => void;
}

type ThemeStore = ThemeState & ThemeActions;

const getSystemColorMode = (): ResolvedColorMode => {
  if (typeof window !== "undefined") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? colorModes.dark : colorModes.light;
  }
  return colorModes.light;
};

const applyThemeToDocument = (theme: ThemeConfig, resolvedMode: ResolvedColorMode) => {
  if (typeof document === "undefined") return;

  const root = document.documentElement;
  const colors = resolvedMode === colorModes.dark ? theme.dark : theme.light;
  const cssVariables = getCssVariablesForTheme(colors);

  Object.entries(cssVariables).forEach(([property, value]) => {
    root.style.setProperty(property, value);
  });

  if (resolvedMode === colorModes.dark) root.classList.add(colorModes.dark);
  else root.classList.remove(colorModes.dark);
};

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set, get) => ({
      theme: themeConfigs[0],
      colorMode: colorModes.system,
      resolvedMode: getSystemColorMode(),
      availableThemes: themeConfigs,

      setTheme: (themeId: string) => {
        const newTheme = getThemeById(themeId);
        if (newTheme) {
          set((state) => {
            const newState = { ...state, theme: newTheme };
            applyThemeToDocument(newTheme, state.resolvedMode);
            return newState;
          });
        }
      },

      setColorMode: (mode: ColorMode) => {
        set((state) => {
          const systemMode = getSystemColorMode();
          const newResolvedMode = mode === colorModes.system ? systemMode : mode;
          applyThemeToDocument(state.theme, newResolvedMode);

          return {
            ...state,
            colorMode: mode,
            resolvedMode: newResolvedMode,
          };
        });
      },

      toggleColorMode: () => {
        const { colorMode, setColorMode } = get();
        if (colorMode === colorModes.system) setColorMode(colorModes.light);
        else if (colorMode === colorModes.light) setColorMode(colorModes.dark);
        else setColorMode(colorModes.system);
      },

      initializeTheme: () => {
        const state = get();

        if (typeof window !== "undefined") {
          const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

          const handleChange = (event: MediaQueryListEvent) => {
            if (state.colorMode === colorModes.system) {
              const newResolvedMode = event.matches ? colorModes.dark : colorModes.light;
              set((currentState) => {
                applyThemeToDocument(currentState.theme, newResolvedMode);
                return { ...currentState, resolvedMode: newResolvedMode };
              });
            }
          };

          mediaQuery.addEventListener("change", handleChange);
        }

        applyThemeToDocument(state.theme, state.resolvedMode);
      },
    }),
    {
      name: "theme-storage",
      partialize: (state) => ({
        theme: { id: state.theme.id, name: state.theme.name },
        colorMode: state.colorMode,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          const fullTheme = getThemeById(state.theme.id) || themeConfigs[0];
          const systemMode = getSystemColorMode();
          const resolvedMode = state.colorMode === colorModes.system ? systemMode : state.colorMode;

          state.theme = fullTheme;
          state.resolvedMode = resolvedMode;
          state.availableThemes = themeConfigs;

          applyThemeToDocument(fullTheme, resolvedMode);
        }
      },
    },
  ),
);

export function useTheme() {
  const store = useThemeStore();

  useEffect(() => {
    store.initializeTheme();

    if (typeof window !== "undefined") {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

      const handleChange = (event: MediaQueryListEvent) => {
        if (store.colorMode === colorModes.system) {
          const newResolvedMode = event.matches ? colorModes.dark : colorModes.light;
          useThemeStore.setState((state) => {
            applyThemeToDocument(state.theme, newResolvedMode);
            return { ...state, resolvedMode: newResolvedMode };
          });
        }
      };

      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [store.colorMode]);

  return store;
}
