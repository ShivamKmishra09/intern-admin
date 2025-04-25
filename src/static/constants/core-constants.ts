import { UserRole } from "@/constraints/enums/core-enums";
import routes from "@/routes";

export const TENANT_NAVBAR_ITEMS = [
  {
    path: routes.dashboard.path,
    label: "Dashboard",
    activeTabMatch: routes.dashboard.path,
    allowedPermissions: ["pages.dashboard.view"],
  },
  {
    path: routes.projects.path,
    label: "Projects",
    activeTabMatch: routes.projects.path,
    allowedPermissions: ["pages.projects.view"],
  },
];

export const USER_NAVBAR_ITEMS = [
  {
    path: routes.dashboard.path,
    label: "Dashboard",
    activeTabMatch: routes.dashboard.path,
    allowedPermissions: ["pages.dashboard.view"],
  },
  {
    path: routes.users.path,
    label: "Users",
    activeTabMatch: routes.users.path,
    allowedPermissions: ["pages.users.view"],
  },
  {
    path: routes.tenants.path,
    label: "Tenants",
    activeTabMatch: routes.tenants.path,
    allowedPermissions: ["pages.tenants.view"],
  },
  {
    path: routes.sandbox.path,
    label: "Sandbox",
    activeTabMatch: routes.sandbox.path,
    allowedPermissions: ["pages.sandbox.view"],
  },
];
