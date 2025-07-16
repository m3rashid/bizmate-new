import { useParams } from "@tanstack/react-router";

import { useAuthStore } from "@/hooks/useAuth";
import { AppList } from "@/components/layout/apps";
import { AppLogo } from "@/components/layout/logo";
import { UserActions } from "@/components/layout/userActions";
import { WorkspaceSelector } from "@/components/workspace/selector";

export function Header() {
  const { isAuthenticated } = useAuthStore();
  const params = useParams({ from: "" as any });

  if (!isAuthenticated) return null;
  return (
    <header className="flex items-center justify-between px-2 sm:px-4 h-12 border-b border-border">
      <div className="flex items-center gap-2">
        {params.workspaceSlug ? <AppList workspaceSlug={params.workspaceSlug} /> : null}
        <AppLogo />
      </div>

      <div className="flex items-center gap-2">
        <WorkspaceSelector />
        <UserActions />
      </div>
    </header>
  );
}
