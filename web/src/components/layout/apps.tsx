import { memo } from "react";
import { Link } from "@tanstack/react-router";
import { InfoIcon, LayoutGrid } from "lucide-react";

import {
  Drawer,
  DrawerTitle,
  DrawerHeader,
  DrawerTrigger,
  DrawerContent,
  DrawerDescription,
} from "@/components/ui/drawer";
import { PERMISSION_READ } from "@/api/permissions";
import { usePermission } from "@/hooks/usePermission";
import { apps, type App } from "@/components/layout/appList";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

function RenderApp(props: Readonly<{ app: App; workspaceSlug: string }>) {
  const { hasPermission } = usePermission();

  const overallPermitted = props.app.routes.some(
    (route) => !route.objectType || (route.objectType && hasPermission(route.objectType, PERMISSION_READ)),
  );

  if (!overallPermitted) return null;
  return (
    <div className="h-min select-none">
      <div className="flex items-center gap-2">
        <h3 className="text-sm font-semibold text-disabled">{props.app.name}</h3>
        <Tooltip>
          <TooltipTrigger>
            <InfoIcon className="h-4 w-4 text-disabled" />
          </TooltipTrigger>

          <TooltipContent className="max-w-xs">{props.app.description}</TooltipContent>
        </Tooltip>
      </div>

      <div className="mt-1.5 flex flex-col gap-2">
        {props.app.routes.map((route) => {
          if (
            !route.hideInSidebar &&
            (!route.objectType || (route.objectType && hasPermission(route.objectType, PERMISSION_READ)))
          ) {
            return (
              <Link
                to={route.link}
                key={route.link}
                params={{ workspaceSlug: props.workspaceSlug }}
                className="group flex cursor-pointer items-center gap-2 rounded-md px-2 py-0.5 hover:bg-primaryLight hover:shadow-md"
              >
                <route.icon className="h-8 w-8 rounded-md bg-skeletonLight p-1.5 shadow-md group-hover:bg-white" />

                <div className="flex flex-col gap-1.5">
                  <h4 className="-mb-1 mt-1 py-0 text-sm font-semibold">{route.name}</h4>
                  <div className="-mt-1 text-xs text-disabled">{route.description}</div>
                </div>
              </Link>
            );
          }
        })}
      </div>
    </div>
  );
}

function AppsListComponent(props: Readonly<{ workspaceSlug: string }>) {
  return (
    <Drawer direction="left">
      <DrawerTrigger asChild>
        <LayoutGrid className="h-6 w-6 text-disabled" />
      </DrawerTrigger>

      <DrawerContent>
        <DrawerHeader className="border-b h-12">
          <DrawerTitle>Apps and Services</DrawerTitle>
        </DrawerHeader>
        <DrawerDescription />

        <div className="flex flex-col gap-6 p-3">
          {apps.map((app) => (
            <RenderApp key={app.name} app={app} workspaceSlug={props.workspaceSlug} />
          ))}
        </div>
      </DrawerContent>
    </Drawer>
  );
}

export const AppList = memo(AppsListComponent);
