import { createLazyFileRoute, useParams } from "@tanstack/react-router";

import { DriveList } from "@/components/drive/list";
import type { DriveType } from "@/components/drive/ids";

export const Route = createLazyFileRoute("/$workspaceSlug/drive/$driveType/$slug")({
  component: RouteComponent,
});

function RouteComponent() {
  const { driveType } = useParams({ from: "/$workspaceSlug/drive/$driveType/$slug" });

  return (
    <div>
      <DriveList type={driveType as DriveType} />
    </div>
  );
}
