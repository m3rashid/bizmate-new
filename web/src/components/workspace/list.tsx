import { useNavigate } from "@tanstack/react-router";

import { oklchToHex } from "@/lib/helpers";
import { useTheme } from "@/hooks/useTheme";
import { generateUniqueSlug } from "@/lib/ids";
import type { Workspace } from "@/types/workspace";
import { useGetWorkspacesQuery } from "@/api/workspace";
import { PingLoader } from "@/components/layout/loaders";
import { numberToColorMode } from "@/components/workspace/themeSelector";

function WorkspaceCardBg(props: Readonly<{ color: string }>) {
  if (!props.color?.startsWith("#")) return null;
  return (
    <svg width="100%" height="100%" viewBox="0 0 400 400" className="absolute rounded-lg">
      <rect width="400" height="400" className="fill-primary/5" />
      <g fillOpacity={1}>
        <circle fill={props.color} opacity={0.1} cx="0" cy="400" r="400" />
        <circle fill={props.color} opacity={0.2} cx="0" cy="400" r="300" />
        <circle fill={props.color} opacity={0.3} cx="0" cy="400" r="200" />
        <circle fill={props.color} opacity={0.4} cx="0" cy="400" r="100" />
      </g>
    </svg>
  );
}

function WorkspaceCard(props: Readonly<{ workspace: Workspace }>) {
  const navigate = useNavigate();
  const { availableThemes, setTheme, setColorMode } = useTheme();

  function onWorkspaceClick() {
    console.log({ theme: props.workspace.color_theme, colorMode: numberToColorMode[props.workspace.color_mode] });
    setTheme(props.workspace.color_theme);
    setColorMode(numberToColorMode[props.workspace.color_mode]);
    navigate({
      replace: true,
      to: "/$workspaceSlug",
      params: { workspaceSlug: generateUniqueSlug("workspace", props.workspace.id) },
    });
  }

  const theme = availableThemes.find((theme) => theme.id === props.workspace.color_theme);
  if (!theme) return null;
  return (
    <button
      onClick={onWorkspaceClick}
      className="relative flex h-52 w-52 cursor-pointer select-none items-center justify-center overflow-hidden rounded-lg bg-background p-2.5 shadow-lg ring-2 ring-transparent hover:ring-primary"
    >
      <WorkspaceCardBg color={oklchToHex(theme.light.primary)} />
      <h3 className="z-50 text-center font-semibold text-primary">{props.workspace.name}</h3>
    </button>
  );
}

export function WorkspaceList() {
  const { data: workspaces, isPending } = useGetWorkspacesQuery();

  return (
    <>
      {isPending ? (
        <div className="flex h-52 w-52 select-none items-center justify-center">
          <PingLoader className="mt-8 h-12 w-12 border-8" />
        </div>
      ) : (
        workspaces?.map((workspace) => <WorkspaceCard key={workspace.id} workspace={workspace} />)
      )}
    </>
  );
}
