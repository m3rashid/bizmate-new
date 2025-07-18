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
import { generateUniqueSlug } from "@/lib/ids";
import { useGetWorkspacesQuery } from "@/api/workspace";

function WorkspaceSelectorComponent() {
  const navigate = useNavigate();
  const { data: workspaces } = useGetWorkspacesQuery();
  const params = useParams({ strict: false });

  const onWorkspaceChange = useCallback((val: string) => {
    navigate({ to: "/$workspaceSlug", params: { workspaceSlug: val }, replace: true });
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
