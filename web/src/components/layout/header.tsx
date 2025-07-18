import { useAuthStore } from "@/hooks/useAuth";
import { AppList } from "@/components/layout/apps";
import { AppLogo } from "@/components/layout/logo";
import { UserActions } from "@/components/layout/userActions";
import { ThemeSelector } from "@/components/ui/themeSelector";
import { WorkspaceSelector } from "@/components/workspace/selector";

export function Header() {
  const { isAuthenticated } = useAuthStore();

  if (!isAuthenticated) return null;
  return (
    <header className="flex items-center justify-between px-2 sm:px-4 h-12 border-b border-border">
      <div className="flex items-center gap-2">
        <AppList />
        <AppLogo />
      </div>

      <div className="flex items-center gap-2">
        <WorkspaceSelector />
        <ThemeSelector />
        <UserActions />
      </div>
    </header>
  );
}
