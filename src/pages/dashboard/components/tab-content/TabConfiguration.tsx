import SystemOverview from "./SystemOverview";
import TenantsManagement from "./TenantsManagement";
import UserManagement from "./UserManagement";
import ActivityLog from "./ActivityLog";
import ProjectsManagement from "./ProjectsManagement";
import TalentsManagement from "./TalentsManagement";
import ClientsManagement from "./ClientsManagement";
import { TabItem } from "../../../../constraints/types/dashboard-types";

export const globalTabItems: TabItem[] = [
  { value: "overview", label: "Overview", component: SystemOverview },
  { value: "tenants", label: "Tenants", component: TenantsManagement },
  { value: "users", label: "Users", component: UserManagement },
  { value: "activity", label: "Activity", component: ActivityLog },
];

export const tenantTabItems: TabItem[] = [
  { value: "overview", label: "Overview", component: SystemOverview },
  { value: "projects", label: "Projects", component: ProjectsManagement },
  { value: "talents", label: "Talents", component: TalentsManagement },
  { value: "clients", label: "Clients", component: ClientsManagement },
  { value: "activity", label: "Activity", component: ActivityLog },
];
