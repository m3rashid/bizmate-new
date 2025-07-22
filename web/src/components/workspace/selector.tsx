import { memo, useCallback } from "react";
import { useNavigate, useParams } from "@tanstack/react-router";

import {
  Select,
  SelectItem,
  SelectLabel,
  SelectValue,
  SelectGroup,
  SelectTrigger,
  SelectContent,
} from "@/components/ui/select";
import { useTheme } from "@/hooks/useTheme";
import { generateUniqueSlug } from "@/lib/ids";
import { useGetWorkspacesQuery } from "@/api/workspace";
import { numberToColorMode } from "@/components/workspace/themeSelector";

function WorkspaceSelectorComponent() {
  const navigate = useNavigate();
  const params = useParams({ strict: false });
  const { setTheme, setColorMode } = useTheme();
  const { data: workspaces } = useGetWorkspacesQuery();

  const onWorkspaceChange = useCallback((workspaceSlug: string) => {
    const workspace = workspaces?.find((w) => generateUniqueSlug("workspace", w.id) === workspaceSlug);
    if (!workspace) return;

    setTheme(workspace.color_theme);
    setColorMode(numberToColorMode[workspace.color_mode]);
    navigate({
      replace: true,
      to: "/$workspaceSlug",
      params: { workspaceSlug: generateUniqueSlug("workspace", workspace.id) },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Select value={params.workspaceSlug} onValueChange={onWorkspaceChange}>
      <SelectTrigger className="min-w-40 w-full" size="sm">
        <SelectValue placeholder="Choose a Workspace" />
      </SelectTrigger>

      <SelectContent>
        <SelectGroup>
          <SelectLabel>Workspaces</SelectLabel>
          {workspaces?.map((workspace) => (
            <SelectItem key={workspace.id} value={generateUniqueSlug("workspace", workspace.id)}>
              {workspace.name}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

export const WorkspaceSelector = memo(WorkspaceSelectorComponent);
