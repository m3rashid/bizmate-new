import { createLazyFileRoute } from "@tanstack/react-router";

import { DriveList } from "@/components/drive/list";

export const Route = createLazyFileRoute("/$workspaceSlug/drive/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <DriveList parentId={0} type="live" />;
}
