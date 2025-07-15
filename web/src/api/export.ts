import { toast } from "sonner";
import { useMutation, useQuery } from "@tanstack/react-query";

import { apiClient } from "@/api/base";

type TableFieldsResponse = {
  fileNameWithoutExt: string;
  fields: Array<{ name: string; label: string }>;
};

export function useGetExportTableFieldsQuery(
  tableName: string,
  workspaceSlug: string,
  formId?: string,
) {
  return useQuery({
    queryKey: [tableName],
    queryFn: () =>
      apiClient<TableFieldsResponse>(`/${workspaceSlug}/export/table-fields`, {
        method: "POST",
        body: { tableName, ...(formId ? { formId } : {}) },
      }),
  });
}

export function useExportTableMutation(
  tableName: string,
  workspaceSlug: string,
  result: TableFieldsResponse | null | undefined,
  props: { onSuccess: () => void; onError: () => void },
) {
  return useMutation({
    onSuccess: props.onSuccess,
    onError: (error, _, __) => {
      props.onError();
      toast.error((error as any)?.message || "An error occurred");
    },

    mutationKey: [tableName],
    mutationFn: async (data: any) => {
      const res: Response | null = await apiClient(`/${workspaceSlug}/export/table`, {
        method: "POST",
        body: data,
        noJsonParse: true,
      });

      if (!res) return;

      const blob = new Blob([res as unknown as BlobPart], { type: "application/octet-stream" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${result?.fileNameWithoutExt ?? tableName}.${data.format}`;
      a.click();
      URL.revokeObjectURL(url);
    },
  });
}
