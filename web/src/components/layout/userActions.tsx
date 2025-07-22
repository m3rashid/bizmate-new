import { toast } from "sonner";
import { useCallback, memo } from "react";
import { useNavigate, useParams } from "@tanstack/react-router";
import { UserIcon, LogOutIcon, SettingsIcon, ActivityIcon } from "lucide-react";

import { Label } from "@/components/ui/label";
import { useAuthStore } from "@/hooks/useAuth";
import { truncateString } from "@/lib/helpers";
import { Button } from "@/components/ui/button";
import { permissions } from "@/api/permissions";
import { usePermission } from "@/hooks/usePermission";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

function UserActionsComponent() {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const { hasPermission } = usePermission();
  const params = useParams({ strict: false });

  const handleLogout = useCallback(() => {
    logout();
    navigate({ to: "/auth/login" });
    toast.success("Logged out successfully");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="cursor-pointer select-none">
          <UserIcon className="size-6 text-gray-500" />
        </Button>
      </PopoverTrigger>

      <PopoverContent className="max-w-80 py-2 px-3">
        <Label className="mb-2 text-sm text-gray-500">Account</Label>

        <div className="text-left leading-tight mb-3">
          <span className="font-medium text-sm truncate">{truncateString(user?.name, 20)}</span>
          <br />
          <span className="text-gray-500 text-xs block truncate">{truncateString(user?.email, 20)}</span>
        </div>

        {hasPermission("workspace", permissions.PERMISSION_ADMIN) && params.workspaceSlug ? (
          <Button
            size="sm"
            variant="ghost"
            className="w-full mb-2 cursor-pointer justify-start"
            onClick={() =>
              navigate({ to: "/$workspaceSlug/admin/settings", params: { workspaceSlug: params.workspaceSlug! } })
            }
          >
            <SettingsIcon className="size-4" />
            Workspace Settings
          </Button>
        ) : null}

        {hasPermission("workspace", permissions.PERMISSION_ADMIN) ? (
          <Button
            size="sm"
            variant="ghost"
            className="w-full mb-4 cursor-pointer justify-start"
            onClick={() =>
              navigate({ to: "/$workspaceSlug/admin/activity-log", params: { workspaceSlug: params.workspaceSlug! } })
            }
          >
            <ActivityIcon className="size-4" />
            Activity Log
          </Button>
        ) : null}

        <Button variant="destructive" className="w-full" size="sm" onClick={handleLogout}>
          <LogOutIcon className="size-4" />
          Logout
        </Button>
      </PopoverContent>
    </Popover>
  );
}

export const UserActions = memo(UserActionsComponent);
