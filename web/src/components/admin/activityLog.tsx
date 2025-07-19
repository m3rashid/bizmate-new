import { format } from "date-fns";
import { InfoIcon } from "lucide-react";
import { type ColumnDef } from "@tanstack/react-table";

import { PaginatedDataTable } from "@/components/ui/paginatedDataTable";
import { useGetWorkspaceActivityQuery, type Activity } from "@/api/activity";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const activityLogColumns: ColumnDef<Activity>[] = [
  {
    header: "Level",
    accessorKey: "logLevel",
    cell: ({ row }) => (
      <Tooltip>
        <TooltipTrigger>
          <InfoIcon className="h-4 w-4" />
        </TooltipTrigger>
        <TooltipContent>
          {row.original.logLevel === 0 ? "Info" : row.original.logLevel === 1 ? "Warning" : "Error"}
        </TooltipContent>
      </Tooltip>
    ),
  },
  {
    header: "Time",
    accessorKey: "time",
    cell: ({ row }) => format(new Date(row.original.time), "dd MMM, yyyy - hh:mm aa"),
  },
  { accessorKey: "userEmail", header: "User" },
  { accessorKey: "objectType", header: "Object Type" },
  { accessorKey: "code", header: "Code" },
  {
    header: "Data",
    accessorKey: "data",
    cell: ({ row }) =>
      row.original.data ? (
        <table className="border-spacing-x-8">
          <tbody>
            {Object.entries(row.original.data).map(([key, value]) => (
              <tr key={key}>
                <td className="pr-1 font-semibold">{key}</td>
                <td className="pl-1">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        "-"
      ),
  },
];

export function ActivityLogTable() {
  return (
    <PaginatedDataTable
      apiQuery={useGetWorkspaceActivityQuery}
      columns={activityLogColumns}
      title="Activity Log"
      description="View all activity logs for the workspace"
    />
  );
}
