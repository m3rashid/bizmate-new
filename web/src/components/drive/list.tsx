import { toast } from "sonner";
import { useState } from "react";
import { useNavigate, useParams } from "@tanstack/react-router";
import { FileIcon, FolderIcon, TrashIcon, ArchiveRestore, PlusIcon, Info } from "lucide-react";

import {
  type DriveNode,
  useGetAllDriveNodesQuery,
  useDeleteDriveNodeMutation,
  useRestoreDriveNodeMutation,
  useGetAllTrashDriveNodesQuery,
} from "@/api/drive";
import { cn } from "@/lib/utils";
import {
  ContextMenu,
  ContextMenuItem,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuSeparator,
} from "@/components/ui/context-menu";
import { Button } from "@/components/ui/button";
import { CreateDriveModal } from "@/components/drive/create";
import { PaginatedCardList } from "@/components/ui/paginatedCardList";

function RenderCard(node: Readonly<DriveNode>) {
  const navigate = useNavigate();
  const params = useParams({ strict: false });
  const { mutateAsync: deleteDriveNode } = useDeleteDriveNodeMutation();
  const { mutateAsync: restoreDriveNode } = useRestoreDriveNodeMutation();

  async function handleDeleteRestore() {
    try {
      if (node.deleted) {
        await restoreDriveNode({ id: node.id });
        toast.success("Drive node restored");
      } else {
        await deleteDriveNode({ id: node.id });
        toast.success("Drive node deleted");
      }
    } catch (error) {
      console.error(error);
    }
  }

  function onNodeClick() {
    if (node.deleted) return;
    navigate({
      to: "/$workspaceSlug/drive/$parentId",
      params: { workspaceSlug: params.workspaceSlug ?? "", parentId: node.id.toString() },
    });
  }

  return (
    <ContextMenu>
      <ContextMenuTrigger>
        <div
          role="button"
          tabIndex={0}
          onClick={onNodeClick}
          className={cn(
            "bg-primary/5 p-4 rounded-md flex items-center justify-between",
            node.deleted ? "bg-destructive/5 cursor-not-allowed" : "cursor-pointer",
          )}
        >
          <div className="flex items-center gap-4">
            {node.type === "file" ? (
              <FileIcon className="size-8 text-primary" />
            ) : (
              <FolderIcon className="size-8 text-primary" />
            )}

            <div className="">
              <h3 className="text-sm font-semibold leading-2.5">{node.name}</h3>
              <p className="text-sm text-muted-foreground">{node.type}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={handleDeleteRestore}>
              {node.deleted ? <ArchiveRestore className="size-4" /> : <TrashIcon className="size-4" />}
            </Button>
          </div>
        </div>
      </ContextMenuTrigger>

      <ContextMenuContent className="w-56">
        <ContextMenuItem className="pointer-events-none flex flex-col items-start gap-1">
          <div className="flex items-center gap-2">
            <Info className="size-4" />
            {(node.type === "file" ? "File" : "Folder") + " Info"}
          </div>

          {/* TODO: render node info here */}
        </ContextMenuItem>

        <ContextMenuSeparator />

        <ContextMenuItem onClick={handleDeleteRestore} className="cursor-pointer">
          {node.deleted ? <ArchiveRestore className="size-4" /> : <TrashIcon className="size-4" />}
          {node.deleted ? "Restore" : "Delete"}
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}

type DriveListProps = { parentId: number; type: "live" } | { type: "trash"; parentId?: number };

export function DriveList(props: Readonly<DriveListProps>) {
  const [open, setOpen] = useState(false);

  const isLive = props.type === "live";
  return (
    <>
      {isLive ? <CreateDriveModal open={open} onOpenChange={setOpen} parentId={props.parentId} /> : null}

      <ContextMenu>
        <ContextMenuTrigger>
          <div className="h-[calc(100vh-110px)]">
            <PaginatedCardList
              gridCols="6"
              title={isLive ? "Drive" : "Trash"}
              RenderCard={RenderCard}
              description={isLive ? "View all drive assets" : "View all deleted drive assets"}
              apiQuery={isLive ? useGetAllDriveNodesQuery : useGetAllTrashDriveNodesQuery}
              apiProps={{ parentId: isLive ? props.parentId : undefined }}
              addButtonProps={{
                onClick: () => setOpen(true),
                children: (
                  <>
                    <PlusIcon className="size-4" />
                    New Folder
                  </>
                ),
                size: "default",
                variant: "outline",
              }}
            />
          </div>
        </ContextMenuTrigger>

        <ContextMenuContent className="w-56">
          <ContextMenuItem onClick={() => setOpen(true)}>New Folder</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    </>
  );
}
