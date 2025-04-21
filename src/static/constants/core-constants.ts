import { UserRole } from "@/constraints/enums/core-enums";
import routes from "@/routes";

export const TENANT_NAVBAR_ITEMS = [
  {
    path: routes.dashboard.path,
    label: "Dashboard",
    activeTabMatch: routes.dashboard.path,
    allowedRoles: [UserRole.ADMIN, UserRole.PROJECT_ADVISOR],
  },
  {
    path: routes.projects.path,
    label: "Projects",
    activeTabMatch: routes.projects.path,
    allowedRoles: [UserRole.ADMIN, UserRole.PROJECT_ADVISOR],
  },
];

export const USER_NAVBAR_ITEMS = [
  {
    path: routes.dashboard.path,
    label: "Dashboard",
    activeTabMatch: routes.dashboard.path,
    allowedRoles: [UserRole.ADMIN, UserRole.PROJECT_ADVISOR],
  },
  {
    path: routes.users.path,
    label: "Users",
    activeTabMatch: routes.users.path,
    allowedRoles: [UserRole.ADMIN, UserRole.PROJECT_ADVISOR],
  },
  {
    path: routes.tenants.path,
    label: "Tenants",
    activeTabMatch: routes.tenants.path,
    allowedRoles: [UserRole.ADMIN],
  },
  {
    path: routes.sandbox.path,
    label: "Sandbox",
    activeTabMatch: routes.sandbox.path,
    allowedRoles: [UserRole.ADMIN],
  },
];
