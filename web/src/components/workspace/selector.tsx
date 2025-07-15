import { useCallback } from "react";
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
import { Label } from "@/components/ui/label";
import { useGetWorkspacesQuery } from "@/api/workspace";

export function WorkspaceSelector() {
  const navigate = useNavigate();
  const { data: workspaces } = useGetWorkspacesQuery();
  const params = useParams({ from: "" as any }); // TODO: fix type

  const onWorkspaceChange = useCallback((val: string) => {
    navigate({ to: "/$workspaceSlug", params: { workspaceSlug: val } });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="w-full">
      <Label className="text-xs text-gray-500 mb-1.5 ml-1 rounded-none h-fit">
        {params.workspaceSlug ? "Change Workspace" : "Choose a Workspace"}
      </Label>

      <Select value={params.workspaceSlug} onValueChange={onWorkspaceChange}>
        <SelectTrigger className="min-w-40 w-full">
          <SelectValue placeholder="Choose a Workspace" />
        </SelectTrigger>

        <SelectContent>
          <SelectGroup>
            <SelectLabel>Workspaces</SelectLabel>
            {workspaces?.map((workspace) => (
              <SelectItem key={workspace.id} value={workspace.id}>
                {workspace.name}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
