import { PlusIcon, RefreshCcw } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";
import { memo, type ComponentProps, type ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export type DataListHeaderProps = {
  title?: string;
  isFetching: boolean;
  refetch?: () => void;
  description?: string;
  hideRefresh?: boolean;
  addButtonLink?: string;
  otherActions?: ReactNode;
  addButtonProps?: ComponentProps<"button">;
  defaultEmptyStateName?: string;
  // tableExportprops?: TableExportProps;
};

function DataListHeaderComponent(props: Readonly<DataListHeaderProps>) {
  const navigate = useNavigate();

  return (
    <div
      className={cn("sm:flex sm:items-center", props.title || props.description || props.addButtonLink ? "mb-8" : "")}
    >
      {props.title || props.description ? (
        <div className="sm:flex-auto">
          {props.title ? <h1 className="text-xl font-semibold leading-6 text-foreground">{props.title}</h1> : null}
          {props.description ? <p className="mt-1 text-sm text-muted-foreground">{props.description}</p> : null}
        </div>
      ) : null}

      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:ml-8 sm:mt-0">
        {!props.hideRefresh ? (
          <Button size="icon" variant="outline" onClick={() => props.refetch?.()}>
            <RefreshCcw className={cn("h-[18px] w-[18px]", props.isFetching ? "animate-spin" : "")} />
          </Button>
        ) : null}

        {props.otherActions}

        {props.addButtonLink || Object.keys(props.addButtonProps ?? {}).length > 0 ? (
          <Button
            size="icon"
            onClick={() => navigate({ to: props.addButtonLink || "/not-found" })}
            {...props.addButtonProps}
          >
            <PlusIcon className="h-5 w-5" />
            {`Create ${props.title || props.defaultEmptyStateName}`}
          </Button>
        ) : null}

        {/* {props.tableExportprops ? <TableExport {...props.tableExportprops} /> : null} */}
      </div>
    </div>
  );
}

export const DataListHeader = memo(DataListHeaderComponent);
