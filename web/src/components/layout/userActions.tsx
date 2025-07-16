import { toast } from "sonner";
import { useCallback, memo } from "react";
import { UserIcon, LogOutIcon } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";

import { Label } from "@/components/ui/label";
import { useAuthStore } from "@/hooks/useAuth";
import { truncateString } from "@/lib/helpers";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

function UserActionsComponent() {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const handleLogout = useCallback(() => {
    logout();
    navigate({ to: "/auth/login" });
    toast.success("Logged out successfully");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="cursor-pointer select-none rounded-full">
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

        <Button variant="destructive" className="w-full" size="sm" onClick={handleLogout}>
          <LogOutIcon className="size-4" />
          Logout
        </Button>
      </PopoverContent>
    </Popover>
  );
}

export const UserActions = memo(UserActionsComponent);
