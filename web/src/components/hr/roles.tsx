import { useState } from "react";
import { PlusIcon } from "lucide-react";
import type { ColumnDef } from "@tanstack/react-table";

import type { Role } from "@/types/user";
import { useGetAllRolesQuery } from "@/api/hr";
import { PaginatedDataTable } from "@/components/ui/paginatedDataTable";
import { CreateRoleModal } from "@/components/hr/createUpdateRole";

const roleColumns: ColumnDef<Role>[] = [
  { accessorKey: "name", header: "Name" },
  { accessorKey: "description", header: "Description" },
];

export function RolesList() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <CreateRoleModal open={open} onOpenChange={setOpen} />

      <PaginatedDataTable
        title="Roles"
        columns={roleColumns}
        apiQuery={useGetAllRolesQuery}
        description="View all roles for the workspace"
        addButtonProps={{
          onClick: () => setOpen(true),
          children: (
            <>
              <PlusIcon className="size-4" />
              Create Role
            </>
          ),
          size: "default",
          variant: "outline",
        }}
      />
    </>
  );
}
