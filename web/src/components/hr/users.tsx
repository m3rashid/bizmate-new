import type { User } from "@/types/user";
import { useGetAllUsersQuery } from "@/api/hr";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { PaginatedCardList } from "@/components/ui/paginatedCardList";

function renderCard(user: Readonly<User>) {
  return (
    <div className="flex items-center gap-4 ring-2 ring-transparent hover:ring-primary/50 rounded-md px-4 py-2">
      <Avatar className="size-10">
        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
      </Avatar>
      <div className="flex flex-col">
        <div className="font-medium text-sm">{user.name}</div>
        <div className="text-xs text-muted-foreground">{user.email}</div>
      </div>
    </div>
  );
}

export function UsersTable() {
  return (
    <PaginatedCardList
      gridCols="6"
      title="Users"
      RenderCard={renderCard}
      apiQuery={useGetAllUsersQuery}
      description="View all users for the workspace"
    />
  );
}
