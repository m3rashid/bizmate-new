import { toast } from "solid-sonner";
import User from "lucide-solid/icons/user";
import { JSXElement, Show } from "solid-js";
import { useNavigate, useParams } from "@solidjs/router";

import { cn } from "@/utils/style";
import { auth, logout } from "@/stores/auth";
import { Popover } from "@/components/ui/popover";
import { AppLogo } from "@/components/ui/brandLogo";
import { WorkspaceSelector } from "@/components/workspace/selector";

type UserOption = { label: JSXElement; onClick?: () => void };

function PopoverElement(props: Readonly<UserOption>) {
  return (
    <div
      onClick={props.onClick}
      class={cn(
        "py-1.5 px-3 text-sm rounded-sm",
        "onClick" in props
          ? "cursor-pointer hover:bg-gray-100 pointer-events-auto"
          : "pointer-events-none cursor-auto text-sm"
      )}
    >
      {props.label}
    </div>
  );
}

function Avatar() {
  const params = useParams<{ workspaceSlug?: string }>();
  const navigate = useNavigate();

  let triggerRef: HTMLDivElement | undefined;

  return (
    <div class="flex items-center justify-center gap-2">
      <WorkspaceSelector />

      <div
        ref={triggerRef}
        class="size-8 rounded-full cursor-pointer flex items-center justify-center bg-primary p-1.5 border border-gray-800"
      >
        <User class="size-6 text-gray-800" />
      </div>

      <Popover
        triggerRef={triggerRef!}
        class="w-64 py-2 rounded-md bg-white border border-gray-100 shadow-sm select-none"
      >
        <Show when={!!auth().user}>
          <PopoverElement
            label={
              <>
                {auth().user?.name}
                <br />
                {auth().user?.email}
              </>
            }
          />
        </Show>

        <PopoverElement
          label="Logout"
          onClick={() => {
            logout();
            toast.success("Logged out successfully");
          }}
        />

        <Show when={params.workspaceSlug}>
          <PopoverElement label="Forms" onClick={() => navigate(`/${params.workspaceSlug}/forms`)} />
          <PopoverElement label="Human Resources" onClick={() => navigate(`/${params.workspaceSlug}/hr`)} />
          <PopoverElement label="Workflows" onClick={() => navigate(`/${params.workspaceSlug}/workflows`)} />
          <PopoverElement label="Workspace Settings" onClick={() => navigate(`/${params.workspaceSlug}/settings`)} />
        </Show>
      </Popover>
    </div>
  );
}

export function Header() {
  return (
    <header class="bg-white h-12 border-b border-b-gray-200 shadow-sm w-screen px-2 sm:px-4 flex items-center justify-between">
      <AppLogo />
      <Avatar />
    </header>
  );
}
