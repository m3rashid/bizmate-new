import { useState } from "react";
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
import { PaginatedCardList } from "@/components/ui/paginatedCardList";
import { CreateDriveFolderModal } from "@/components/drive/createFolder";
import { useDriveNavigation, type DriveType } from "@/components/drive/ids";

type DriveListProps = { type: DriveType };

function RenderCard(props: Readonly<{ item: DriveNode; renderCardProps?: DriveListProps }>) {
  const { goForward } = useDriveNavigation();
  const { mutateAsync: deleteDriveNode } = useDeleteDriveNodeMutation();
  const { mutateAsync: restoreDriveNode } = useRestoreDriveNodeMutation();

  async function handleDeleteRestore() {
    try {
      if (props.item.deleted) await restoreDriveNode({ id: props.item.id });
      else await deleteDriveNode({ id: props.item.id });
    } catch (error) {
      console.error(error);
    }
  }

  function onNodeClick() {
    if (props.item.deleted) return;
    goForward(props.item.id);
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
            props.item.deleted ? "bg-destructive/5 cursor-not-allowed" : "cursor-pointer",
          )}
        >
          <div className="flex items-center gap-4">
            {props.item.type === "file" ? (
              <FileIcon className="size-8 text-primary" />
            ) : (
              <FolderIcon className="size-8 text-primary" />
            )}

            <div className="">
              <h3 className="text-sm font-semibold leading-2.5">{props.item.name}</h3>
              <p className="text-sm text-muted-foreground">{props.item.type}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={handleDeleteRestore}>
              {props.item.deleted ? <ArchiveRestore className="size-4" /> : <TrashIcon className="size-4" />}
            </Button>
          </div>
        </div>
      </ContextMenuTrigger>

      <ContextMenuContent className="w-56">
        <ContextMenuItem className="pointer-events-none flex flex-col items-start gap-1">
          <div className="flex items-center gap-2">
            <Info className="size-4" />
            {(props.item.type === "file" ? "File" : "Folder") + " Info"}
          </div>

          {/* TODO: render node info here */}
        </ContextMenuItem>

        <ContextMenuSeparator />

        <ContextMenuItem onClick={handleDeleteRestore} className="cursor-pointer">
          {props.item.deleted ? <ArchiveRestore className="size-4" /> : <TrashIcon className="size-4" />}
          {props.item.deleted ? "Restore" : "Delete"}
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}

export function DriveList(props: Readonly<DriveListProps>) {
  const [open, setOpen] = useState(false);

  const isLive = props.type === "live";

  return (
    <>
      {isLive ? <CreateDriveFolderModal open={open} onOpenChange={setOpen} parentId={undefined} /> : null}

      <ContextMenu>
        <ContextMenuTrigger>
          <div className="h-[calc(100vh-110px)]">
            <PaginatedCardList
              gridCols="6"
              title={isLive ? "Drive" : "Trash"}
              RenderCard={RenderCard}
              renderCardProps={props}
              description={isLive ? "View all drive assets" : "View all deleted drive assets"}
              apiQuery={isLive ? useGetAllDriveNodesQuery : useGetAllTrashDriveNodesQuery}
              apiProps={{ parentId: undefined }}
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
