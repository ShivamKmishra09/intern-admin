import { SortFields } from "@/constraints/enums/core-enums";
import routes from "@/routes";

export const TENANT_NAVBAR_ITEMS = [
  {
    path: routes.dashboard.path,
    label: "Dashboard",
    activeTabMatch: routes.dashboard.path,
    allowedPermissions: ["pages.dashboard"],
  },
  {
    path: routes.projects.path,
    label: "Projects",
    activeTabMatch: routes.projects.path,
    allowedPermissions: ["pages.projects"],
  },
  {
    path: routes.tenant_users.path,
    label: "Tenant Users",
    activeTabMatch: routes.tenant_users.path,
    allowedPermissions: ["pages.tenant_users"],
  },
  {
    path: routes.sandbox.path,
    label: "Sandbox",
    activeTabMatch: routes.sandbox.path,
    allowedPermissions: ["pages.sandbox"],
  },
];

export const USER_NAVBAR_ITEMS = [
  {
    path: routes.dashboard.path,
    label: "Dashboard",
    activeTabMatch: routes.dashboard.path,
    allowedPermissions: ["pages.dashboard"],
  },
  {
    path: routes.app_users.path,
    label: "Users",
    activeTabMatch: routes.app_users.path,
    allowedPermissions: ["pages.app_users"],
  },
  {
    path: routes.tenants.path,
    label: "Tenants",
    activeTabMatch: routes.tenants.path,
    allowedPermissions: ["pages.tenants"],
  },
  {
    path: routes.sandbox.path,
    label: "Sandbox",
    activeTabMatch: routes.sandbox.path,
    allowedPermissions: ["pages.sandbox"],
  },
];

export const sortOptions = [
  { value: "name", label: "Name/Email" },
  { value: "last_active", label: "Last Active" },
];

export const USER_SORT_OPTIONS: { field: SortFields; label: string }[] = [
  { field: SortFields.DEFAULT, label: "Default Sort" },
  { field: SortFields.NAME, label: "Name/Email" },
  { field: SortFields.LAST_ACTIVE, label: "Last Active" },
];

export const ACCOUNT_STATUS_DISPLAY: Record<string, string> = {
  ACTIVE: "Active",
  INACTIVE: "Inactive",
  PENDING: "Pending",
  SUSPENDED: "Suspended",
};
