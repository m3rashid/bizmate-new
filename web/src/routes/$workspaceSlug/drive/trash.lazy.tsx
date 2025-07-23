import { DriveList } from "@/components/drive/list";
import { createLazyFileRoute } from "@tanstack/react-router";

export const Route = createLazyFileRoute("/$workspaceSlug/drive/trash")({
  component: RouteComponent,
});

function RouteComponent() {
  return <DriveList type="trash" />;
}
