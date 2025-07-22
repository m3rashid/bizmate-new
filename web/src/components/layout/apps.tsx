import { memo, useState } from "react";
import { InfoIcon, LayoutGrid } from "lucide-react";
import { Link, useParams } from "@tanstack/react-router";

import {
  Drawer,
  DrawerTitle,
  DrawerHeader,
  DrawerTrigger,
  DrawerContent,
  DrawerDescription,
} from "@/components/ui/drawer";
import { permissions } from "@/api/permissions";
import { usePermission } from "@/hooks/usePermission";
import { apps, type App } from "@/components/layout/appList";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

function RenderApp(props: Readonly<{ app: App; closeDrawer: () => void }>) {
  const { hasPermission } = usePermission();
  const params = useParams({ strict: false });

  const overallPermitted = props.app.routes.some(
    (route) => !route.objectType || (route.objectType && hasPermission(route.objectType, permissions.PERMISSION_READ)),
  );

  if (!overallPermitted || !params.workspaceSlug) return null;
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
            (!route.objectType || (route.objectType && hasPermission(route.objectType, permissions.PERMISSION_READ)))
          ) {
            return (
              <Link
                to={route.link}
                key={route.link}
                onClick={props.closeDrawer}
                params={{ workspaceSlug: params.workspaceSlug }}
                className="group flex cursor-pointer items-center gap-2 rounded-md px-2 py-0.5 hover:bg-primary/20"
              >
                <route.icon className="h-8 w-8 rounded-md bg-skeletonLight p-1.5 group-hover:bg-primary/50" />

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

function AppsListComponent() {
  const [open, setOpen] = useState(false);
  const params = useParams({ strict: false });

  if (!params.workspaceSlug) return null;
  return (
    <Drawer direction="left" open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild className="hover:bg-accent">
        <LayoutGrid className="h-8 w-8 text-gray-600 hover:text-gray-800 cursor-pointer p-1 rounded-md" />
      </DrawerTrigger>

      <DrawerContent className="!w-72 !max-w-72">
        <DrawerHeader className="border-b h-12">
          <DrawerTitle>Apps and Services</DrawerTitle>
        </DrawerHeader>

        <DrawerDescription />

        <div className="flex flex-col gap-6 p-3">
          {apps.map((app) => (
            <RenderApp key={app.name} app={app} closeDrawer={() => setOpen(false)} />
          ))}
        </div>
      </DrawerContent>
    </Drawer>
  );
}

export const AppList = memo(AppsListComponent);
