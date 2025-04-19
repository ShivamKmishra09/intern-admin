import routes from "@/routes";

export const TENANT_NAVBAR_ITEMS = [
  {
    path: routes.dashboard.path,
    label: "Dashboard",
    activeTabMatch: routes.dashboard.path,
  },
  {
    path: routes.projects.path,
    label: "Projects",
    activeTabMatch: routes.projects.path,
  },
];

export const GLOBAL_NAVBAR_ITEMS = [
  {
    path: routes.dashboard.path,
    label: "Dashboard",
    activeTabMatch: routes.dashboard.path,
  },
  {
    path: routes.users.path,
    label: "Users",
    activeTabMatch: routes.users.path,
  },
];
