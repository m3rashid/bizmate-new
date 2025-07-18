import type { User } from "@/types/user";
import { useGetAllUsersQuery } from "@/api/hr";
import { CardList } from "@/components/ui/cardList";

function renderCard(user: User) {
  return (
    <>
      <div className="font-medium">{user.name}</div>
      <div className="text-sm text-muted-foreground">{user.email}</div>
    </>
  );
}

export function UsersTable() {
  const { data: users } = useGetAllUsersQuery();

  return <CardList data={users?.docs ?? []} renderCard={renderCard} />;
}
