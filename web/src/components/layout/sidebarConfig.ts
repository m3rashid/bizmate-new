import { type ReactNode } from "react";
import { Activity, type LucideIcon, Settings, ShieldCheck, User } from "lucide-react";
import type { FileRouteTypes } from "@/routeTree.gen";

export type SidebarSubRoute = {
  name: ReactNode;
  href: string;
};

export type MenuItemRoute = {
  name: ReactNode;
  href: FileRouteTypes["to"];
  Icon: LucideIcon;
  requiresWorkspaceSlug?: boolean;
  routeMatch?: (route: string) => boolean;
  description?: string;
};

export type MenuItem = {
  title?: string;
  routes: Array<MenuItemRoute>;
};

export const menuItems: MenuItem[] = [
  {
    title: "Forms",
    routes: [],
  },
  {
    title: "Human Resources",
    routes: [
      {
        name: "Users",
        Icon: User,
        href: "/$workspaceSlug/hr/users",
        requiresWorkspaceSlug: true,
        description: "Manage users in the workspace",
      },
      {
        name: "Roles",
        Icon: ShieldCheck,
        href: "/$workspaceSlug/hr/roles",
        requiresWorkspaceSlug: true,
        description: "Manage roles in the workspace",
      },
    ],
  },
  {
    title: "Admin",
    routes: [
      {
        name: "Workspace Settings",
        Icon: Settings,
        href: "/$workspaceSlug/admin/settings",
        requiresWorkspaceSlug: true,
        description: "Manage workspace settings",
      },
      {
        name: "Activity",
        Icon: Activity,
        href: "/$workspaceSlug/admin/activity-log",
        requiresWorkspaceSlug: true,
        description: "View activity log",
      },
    ],
  },
];
