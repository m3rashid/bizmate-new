import { createLazyFileRoute } from "@tanstack/react-router";

import { DriveList } from "@/components/drive/list";
import { InvalidParentId } from "@/components/drive/helpers";

export const Route = createLazyFileRoute("/$workspaceSlug/drive/$parentId")({
  component: RouteComponent,
});

function RouteComponent() {
  const params = Route.useParams();
  const parentIdNumber = Number(params.parentId);

  if (isNaN(parentIdNumber)) return <InvalidParentId />;
  return <DriveList parentId={parentIdNumber} type="live" />;
}
