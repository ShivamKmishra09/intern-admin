import routes from "@/routes";

export const NAVBAR_ITEMS = [
  {
    path: routes.dashboard.path,
    label: "Dashboard",
    activeTabMatch: routes.dashboard.path,
  },
];
