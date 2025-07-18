import { useMutation } from "@tanstack/react-query";
import { type InferOutput, maxLength, minLength, object, pipe, string } from "valibot";

import { apiClient } from "@/api/base";
import { useGetWorkspaceIdFromParams } from "@/hooks/usePermission";

export const workflowTriggers = ["manual", "form_submission", "cron"] as const;

export const workflowStatuses = ["draft", "active", "inactive", "deleted"] as const;

export const createWorkflowSchema = object({
  name: pipe(string(), minLength(3), maxLength(255)),
  description: pipe(string(), minLength(0), maxLength(1024)),
  trigger_type: pipe(string(), minLength(3), maxLength(255)),
  action_type: pipe(string(), minLength(3), maxLength(255)),
});

export type CreateWorkflowInput = InferOutput<typeof createWorkflowSchema>;

export function useCreateWorkflow() {
  const workspaceId = useGetWorkspaceIdFromParams();
  return useMutation({
    mutationKey: ["workflows"],
    mutationFn: (data: CreateWorkflowInput) => {
      if (!workspaceId) throw new Error("Workspace id is required");
      return apiClient("/api/workflows/create", {
        body: data,
        method: "POST",
        noJsonParse: true,
        workspaceId,
      });
    },
  });
}
