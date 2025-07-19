import { PlusIcon } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";
import { useCallback, type ComponentProps, type ReactNode } from "react";

import { Button } from "@/components/ui/button";

type DefaultEmptyStateProps = {
  title?: string;
  defaultEmptyStateName?: string;
  emptyState?: ReactNode;
  addButtonLink?: string;
  addButtonProps?: ComponentProps<"button">;
};

export function DefaultEmptyState(props: Readonly<DefaultEmptyStateProps>) {
  const navigate = useNavigate();

  const handleAddButtonClick = useCallback(() => {
    if (props.addButtonLink) navigate({ to: props.addButtonLink });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.addButtonLink]);

  if (props.defaultEmptyStateName) {
    return (
      <div className="flex h-72 flex-col items-center justify-center gap-4 rounded-md border-2 border-gray-200">
        <div className="text-center">
          <h3 className="text-lg font-semibold text-gray-800">{`No ${props.defaultEmptyStateName} found`}</h3>
          <p className="text-sm text-gray-500">{`Get started by creating a new ${props.defaultEmptyStateName}`}</p>
        </div>

        <Button onClick={handleAddButtonClick} {...props.addButtonProps}>
          <PlusIcon className="h-5 w-5" />
          {`Create ${props.title || props.defaultEmptyStateName}`}
        </Button>
      </div>
    );
  }

  return props.emptyState ?? <div className="" />;
}
