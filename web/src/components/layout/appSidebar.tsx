import { Home, LogIn, LogOut } from "lucide-react";
import { memo, useCallback, useMemo } from "react";
import { Link, useLocation, useNavigate, useParams } from "@tanstack/react-router";

import {
  Sidebar,
  useSidebar,
  SidebarMenu,
  SidebarGroup,
  SidebarHeader,
  SidebarContent,
  SidebarTrigger,
  SidebarMenuItem,
  SidebarGroupLabel,
  SidebarMenuButton,
  SidebarGroupContent,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { UserActions } from "@/components/layout/userActions";
import { AppLogo, BrandLogo } from "@/components/layout/logo";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { menuItems, type MenuItem } from "@/components/layout/sidebarConfig";

const SidebarRouteItem = memo(
  ({
    name,
    href,
    Icon,
    routeMatch,
    requiresWorkspaceSlug,
  }: Readonly<MenuItem["routes"][number]>) => {
    const { open } = useSidebar();
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const params = useParams({ from: "" as any }); // TODO: fix type

    const isActiveRoute = useMemo(() => {
      const parentPath = href.split("/").slice(0, 3).join("/");
      return routeMatch ? routeMatch(pathname) : pathname.startsWith(parentPath);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pathname]);

    const handleNavigation = useCallback(() => {
      if (
        requiresWorkspaceSlug &&
        (!params.workspaceSlug || params.workspaceSlug === "undefined")
      ) {
        return;
      }

      if (!isActiveRoute) navigate({ to: href, params });
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isActiveRoute, name, open]);

    if ((!params.workspaceSlug || params.workspaceSlug === "undefined") && requiresWorkspaceSlug) {
      return null;
    }

    return (
      <div
        className={cn(
          "w-full flex justify-between items-center rounded-lg group border border-transparent",
          isActiveRoute
            ? "bg-white border-gray-200 hover:bg-white shadow-[0px_4px_8px_0px_rgba(0,0,0,0.06)] focus:bg-white"
            : "hover:bg-gray-200 focus:bg-transparent focus:border-none focus:outline-none bg-transparent",
        )}
      >
        {open ? (
          <Link to={href} className="flex items-center gap-2 w-full h-fit focus:bg-transparent">
            <SidebarMenuButton
              asChild
              className={cn(
                "h-10",
                isActiveRoute ? "bg-white hover:bg-white" : "hover:bg-gray-200",
              )}
            >
              <div className="flex items-center gap-2 w-full">
                <Icon size={16} />
                <span className="text-gray-950">{name}</span>
              </div>
            </SidebarMenuButton>
          </Link>
        ) : (
          <Tooltip>
            <div
              onClick={handleNavigation}
              className="flex items-center w-full h-8 focus:bg-transparent cursor-pointer"
            >
              <TooltipTrigger asChild>
                <SidebarMenuButton
                  asChild
                  className={cn(
                    "h-full",
                    isActiveRoute ? "bg-white hover:bg-white" : "hover:bg-gray-200",
                  )}
                >
                  <Icon size={16} className="mx-auto" />
                </SidebarMenuButton>
              </TooltipTrigger>

              <TooltipContent
                side="left"
                className="bg-gray-950 text-white text-xs rounded-md border border-gray-200 p-2 ml-5"
              >
                {name}
              </TooltipContent>
            </div>
          </Tooltip>
        )}
      </div>
    );
  },
);

const AppSidebarInner = memo(() => {
  const { open, toggleSidebar, isMobile } = useSidebar();

  return (
    <Sidebar className="group-data-[side=left]:border-r-0 select-none" collapsible="icon">
      <SidebarHeader
        className={cn(
          "px-3 pt-4 pb-2 flex gap-4 items-center select-none",
          open ? "flex-row" : "flex-col",
        )}
      >
        {open || isMobile ? <AppLogo /> : <BrandLogo imgClassName="w-7 h-7" />}

        <button
          onClick={toggleSidebar}
          className={cn(
            "py-2 px-1 rounded-full border border-gray-200 cursor-pointer",
            open ? "ml-auto" : "mx-auto",
          )}
        >
          {open ? (
            <LogIn height={16} className="cursor-pointer rotate-180" />
          ) : (
            <LogOut height={16} className="cursor-pointer" />
          )}
        </button>
      </SidebarHeader>

      <SidebarContent className="flex flex-col items-stretch justify-between px-4 pb-4 sidebar-content  overscroll-contain">
        <div className={cn("w-full", open ? "pt-4" : "")}>
          {menuItems.map((menuItem, index) => (
            <SidebarGroup
              key={menuItem.title || index}
              className={cn(
                "p-0",
                !open && index !== menuItems.length - 1
                  ? "border-b border-gray-300 pb-2 mb-2"
                  : "mb-4",
              )}
            >
              {menuItem.title && open ? (
                <SidebarGroupLabel className="text-xs text-gray-500 mb-4 ml-1 rounded-none h-fit">
                  {menuItem.title}
                </SidebarGroupLabel>
              ) : null}

              <SidebarGroupContent>
                <SidebarMenu>
                  {menuItem.routes.map((route) => (
                    <SidebarMenuItem key={route.href}>
                      <SidebarRouteItem {...route} />
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </div>

        <UserActions />
      </SidebarContent>
    </Sidebar>
  );
});

export function AppSidebar() {
  return (
    <>
      <SidebarTrigger className="md:hidden absolute top-[18px] left-2 cursor-pointer">
        <Home className="h-5 w-5 text-gray-400 hover:text-gray-800" />
      </SidebarTrigger>
      <AppSidebarInner />
    </>
  );
}
