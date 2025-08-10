import {
  CogIcon,
  Activity,
  FileText,
  MailIcon,
  UsersIcon,
  TrashIcon,
  FolderIcon,
  ShieldCheckIcon,
  type LucideIcon,
} from "lucide-react";

import type { FileRouteTypes } from "@/routeTree.gen";
import type { PermissionObjectType } from "@/api/permissions";

export type Route = {
  name: string;
  icon: LucideIcon;
  link: FileRouteTypes["to"];
  description: string;
  hideInSidebar: boolean;
  objectType?: PermissionObjectType;
};

export type App = {
  name: string;
  routes: Route[];
  description: string;
};

export const apps: App[] = [
  {
    name: "Forms",
    description: "Create, publish, and get analytics for your forms",
    routes: [
      {
        name: "Forms",
        objectType: "form",
        icon: FileText,
        hideInSidebar: false,
        description: "Manage all forms",
        link: "/$workspaceSlug/forms",
      },
    ],
  },
  {
    name: "Drive",
    description: "Manage your workspace's drive",
    routes: [
      {
        name: "Drive",
        icon: FolderIcon,
        hideInSidebar: false,
        description: "Manage your workspace's drive",
        link: "/$workspaceSlug/drive",
      },
      {
        name: "Trash",
        icon: TrashIcon,
        hideInSidebar: false,
        description: "Manage your workspace's trash",
        link: "/$workspaceSlug/drive/trash/$",
      },
    ],
  },
  {
    name: "Human Resources",
    description: "Manage your workspace's HR",
    routes: [
      {
        name: "Users",
        icon: UsersIcon,
        objectType: "user",
        hideInSidebar: false,
        link: "/$workspaceSlug/hr/users",
        description: "Manage users' details",
      },
      {
        name: "Roles",
        objectType: "role",
        hideInSidebar: false,
        icon: ShieldCheckIcon,
        description: "Manage roles and permissions",
        link: "/$workspaceSlug/hr/roles",
      },
      {
        name: "Invites",
        objectType: "workspace_invite",
        hideInSidebar: false,
        icon: MailIcon,
        description: "Manage workspace invites",
        link: "/$workspaceSlug/hr/invites",
      },
    ],
  },
  {
    name: "Admin",
    description: "Admin controls for the workspace",
    routes: [
      {
        hideInSidebar: false,
        icon: Activity,
        objectType: "activity",
        name: "Activity Log",
        description: "View workspace activity",
        link: "/$workspaceSlug/admin/activity-log",
      },
      {
        name: "Workspace Settings",
        icon: CogIcon,
        objectType: "workspace",
        hideInSidebar: false,
        link: "/$workspaceSlug/admin/settings",
        description: "Manage your workspace's settings",
      },
    ],
  },
];
