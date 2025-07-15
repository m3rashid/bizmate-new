import { toast } from "sonner";
import { useCallback, memo } from "react";
import { UserIcon, LogOutIcon } from "lucide-react";
import { useNavigate, useParams } from "@tanstack/react-router";

import { Label } from "@/components/ui/label";
import { useAuthStore } from "@/hooks/useAuth";
import { truncateString } from "@/lib/helpers";
import { Button } from "@/components/ui/button";
import { useSidebar } from "@/components/ui/sidebar";
import { WorkspaceSelector } from "@/components/workspace/selector";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export const UserActions = memo(() => {
  const { open } = useSidebar();
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const params = useParams({ from: "" as any });

  const handleLogout = useCallback(() => {
    logout();
    navigate({ to: "/auth/login" });
    toast.success("Logged out successfully");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex flex-col gap-4 w-full">
      {open ? <WorkspaceSelector /> : null}

      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="ghost"
            className="flex items-center justify-start gap-2 cursor-pointer select-none h-12 w-full"
          >
            <UserIcon className="size-6 text-gray-500" />
            {open ? (
              <div className="text-left leading-tight">
                <span className="font-medium text-sm truncate">
                  {truncateString(user?.name, 20)}
                </span>
                <br />
                <span className="text-gray-500 text-xs block truncate">
                  {truncateString(user?.email, 20)}
                </span>
              </div>
            ) : null}
          </Button>
        </PopoverTrigger>

        <PopoverContent className="w-56 py-2 px-3">
          <Label className="mb-2 text-sm text-gray-500">Account</Label>

          <Button variant="destructive" className="w-full" size="sm" onClick={handleLogout}>
            <LogOutIcon className="size-4" />
            Logout
          </Button>
        </PopoverContent>
      </Popover>
    </div>
  );
});
