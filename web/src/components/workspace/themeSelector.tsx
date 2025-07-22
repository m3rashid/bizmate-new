import { Check, Monitor, Moon, Sun, type LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { colorModes, useTheme, type ColorMode, type ResolvedColorMode } from "@/hooks/useTheme";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const colorModeIcons: Record<ColorMode, LucideIcon> = {
  light: Sun,
  dark: Moon,
  system: Monitor,
};

function ThemeColorPreview(props: Readonly<{ themeId: string; mode: ResolvedColorMode }>) {
  const { availableThemes } = useTheme();
  const theme = availableThemes.find((theme) => theme.id === props.themeId);

  if (!theme) return null;

  const colors = props.mode === colorModes.dark ? theme.dark : theme.light;
  return (
    <div className="flex gap-1">
      <div className="w-3 h-3 rounded-full border border-gray-300" style={{ backgroundColor: colors.primary }} />
      <div className="w-3 h-3 rounded-full border border-gray-300" style={{ backgroundColor: colors.secondary }} />
      <div className="w-3 h-3 rounded-full border border-gray-300" style={{ backgroundColor: colors.accent }} />
    </div>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const colorModeToNumber: Record<ColorMode, number> = { system: 0, light: 1, dark: 2 };

// eslint-disable-next-line react-refresh/only-export-components
export const numberToColorMode: Record<number, ColorMode> = { 0: "system", 1: "light", 2: "dark" };

export function ThemeColorModeSelector(props: Readonly<{ onChange: (colorMode: ColorMode) => void }>) {
  const { colorMode, setColorMode } = useTheme();

  return (
    <div className="grid grid-cols-3 gap-2">
      {Object.keys(colorModes).map((mode) => {
        const Icon = colorModeIcons[mode as ColorMode];
        const isSelected = colorMode === (mode as ColorMode);

        return (
          <Button
            key={mode}
            size="sm"
            type="button"
            onClick={() => {
              setColorMode(mode as ColorMode);
              if (props.onChange) props.onChange(mode as ColorMode);
            }}
            variant={isSelected ? "default" : "outline"}
            className="flex items-center gap-2 justify-start cursor-pointer"
          >
            <Icon className="size-3" />
            <span className="text-xs">{colorModes[mode as ColorMode]}</span>
            {isSelected ? <Check className="size-3 ml-auto" /> : null}
          </Button>
        );
      })}
    </div>
  );
}

export function ThemeColorThemeSelector(props: Readonly<{ onChange: (theme: string) => void }>) {
  const { theme, resolvedMode, setTheme, availableThemes } = useTheme();

  return (
    <Select
      onValueChange={(value) => {
        setTheme(value);
        if (props.onChange) props.onChange(value);
      }}
    >
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Select a theme" defaultValue={theme.id} />
      </SelectTrigger>

      <SelectContent className="max-h-[300px] overflow-y-auto">
        {availableThemes.map((theme) => (
          <SelectItem key={theme.id} value={theme.id}>
            <ThemeColorPreview themeId={theme.id} mode={resolvedMode} />
            <span className="text-sm font-medium">{theme.name}</span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
