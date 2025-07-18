import { Toaster as Sonner, type ToasterProps } from "sonner";

import { useTheme } from "@/hooks/useTheme";

export const SonnerToaster = (props: Readonly<ToasterProps>) => {
  const { resolvedMode } = useTheme();

  return (
    <Sonner
      theme={resolvedMode as ToasterProps["theme"]}
      className="toaster group"
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
        } as React.CSSProperties
      }
      {...props}
    />
  );
};
