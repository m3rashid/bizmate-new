import { memo } from "react";
import { Check, Monitor, Moon, Palette, Sun, type LucideIcon } from "lucide-react";

import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { colorModes, useTheme, type ColorMode, type ResolvedColorMode } from "@/hooks/useTheme";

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

function ThemeSelectorComponent() {
  const { theme, colorMode, resolvedMode, setTheme, setColorMode, availableThemes } = useTheme();

  const ColorModeIcon = colorModeIcons[colorMode];

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="cursor-pointer select-none">
          <Palette className="size-5 text-gray-500" />
        </Button>
      </PopoverTrigger>

      <PopoverContent className="w-80 p-3" align="end">
        <h3 className="text-sm font-medium mb-3">Theme Settings</h3>

        <Label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Color Mode</Label>
        <div className="grid grid-cols-3 gap-1 mb-6">
          {Object.keys(colorModes).map((mode) => {
            const Icon = colorModeIcons[mode as ColorMode];
            const isSelected = colorMode === (mode as ColorMode);

            return (
              <Button
                key={mode}
                size="sm"
                onClick={() => setColorMode(mode as ColorMode)}
                variant={isSelected ? "default" : "ghost"}
                className="flex items-center gap-2 justify-start cursor-pointer"
              >
                <Icon className="size-3" />
                <span className="text-xs">{colorModes[mode as ColorMode]}</span>
                {isSelected ? <Check className="size-3 ml-auto" /> : null}
              </Button>
            );
          })}
        </div>

        <Label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Color Theme</Label>
        <div className="space-y-1">
          {availableThemes.map((themeOption) => {
            const isSelected = theme.id === themeOption.id;

            return (
              <Button
                size="sm"
                key={themeOption.id}
                onClick={() => setTheme(themeOption.id)}
                variant={isSelected ? "default" : "ghost"}
                className="w-full flex items-center gap-3 justify-start cursor-pointer"
              >
                <ThemeColorPreview themeId={themeOption.id} mode={resolvedMode} />
                <span className="text-sm font-medium">{themeOption.name}</span>
                {isSelected ? <Check className="size-4 ml-auto" /> : null}
              </Button>
            );
          })}
        </div>

        <Separator className="my-3" />

        <div className="flex items-center gap-2 text-xs text-gray-500">
          <ColorModeIcon className="size-3" />
          <span>
            Current: {theme.name} ({colorModes[colorMode]})
          </span>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export const ThemeSelector = memo(ThemeSelectorComponent);
