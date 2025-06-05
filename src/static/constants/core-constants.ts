import { SortFields } from "@/constraints/enums/core-enums";
import routes from "@/routes";
import { ProjectPrimaryStatus } from "@/constraints/enums/core-enums";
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

export const projectStatusOptions = [
  { label: "Active", value: ProjectPrimaryStatus.ACTIVE },
  { label: "Completed", value: ProjectPrimaryStatus.COMPLETED },
  { label: "Draft", value: ProjectPrimaryStatus.DRAFT },
  { label: "Open", value: ProjectPrimaryStatus.OPEN },
  { label: "On Going", value: ProjectPrimaryStatus.ON_GOING },
  { label: "Closed", value: ProjectPrimaryStatus.CLOSED },
  {
    label: "Terminated",
    value: ProjectPrimaryStatus.TERMINATED,
  },
  { label: "Withdrawn", value: ProjectPrimaryStatus.WITHDRAWN },
  {
    label: "To Be Listed",
    value: ProjectPrimaryStatus.TO_BE_LISTED,
  },
  { label: "Expired", value: ProjectPrimaryStatus.EXPIRED },
  { label: "In Review", value: ProjectPrimaryStatus.IN_REVIEW },
];

export const maxSizeLimit = 5 * 1024 * 1024; // 5MB

export const INITIAL_TRANSCRIPT_COUNT = 5;

export const FEEDBACK_TYPES = [
  { value: "PEER_TO_PEER", label: "Peer to Peer" },
  { value: "MANAGER_TO_PEER", label: "Manager to Peer" },
  { value: "MANAGER_TO_TEAM", label: "Manager to Team" },
  { value: "SELF", label: "Self" },
];

export const FEEDBACK_KEYS_OPTIONS = [
  { value: 1, label: "Collaboration" },
  { value: 2, label: "Communication" },
  { value: 3, label: "Leadership" },
  { value: 4, label: "Ownership" },
  { value: 5, label: "Analytical Thinking" },
  { value: 6, label: "Innovative Thinking" },
];

export const FEEDBACK_KEYS_OPTIONS_MANAGER_TO_TEAM = [
  { value: 1, label: "Completeness" },
  { value: 2, label: "Quality of Deliverables" },
  { value: 3, label: "Timeliness" },
  { value: 4, label: "Innovation" },
];
