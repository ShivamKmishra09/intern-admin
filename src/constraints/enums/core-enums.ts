export enum UserRole {
  ADMIN = "ADMIN",
  PROJECT_ADVISOR = "PROJECT_ADVISOR",
}

export enum UserAccountStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
  RESTRICTED = "RESTRICTED",
  SIGN_UP = "SIGN_UP",
}

export enum AvailableRoles {
  ADMIN = "ADMIN",
  USER = "USER",
  SUPER_ADMIN = "SUPER_ADMIN",
  DEPARTMENT_ADMIN = "DEPARTMENT_ADMIN",
  TALENT = "TALENT",
  CLIENT = "CLIENT",
  FLEXTERN_TALENT = "FLEXTERN_TALENT",
  FLEXTERN_CLIENT = "FLEXTERN_CLIENT",
}

export enum ApplicationContext {
  USER = "USER",
  TENANT = "TENANT",
}

export enum ToastType {
  ERROR = "error",
  SUCCESS = "success",
}

export enum ServerResponseStatus {
  SUCCESS = "SUCCESS",
  FAIL = "FAIL",
}

export enum LayoutType {
  BLANK = "blank",
  DEFAULT = "default",
}

export enum Priority {
  ALL = "All",
  HIGH = "HIGH",
  MEDIUM = "MEDIUM",
  LOW = "LOW",
}

export enum UserType {
  TALENT = "Talent",
  CLIENT = "Client",
}

export enum ProjectPrimaryStatus {
  DRAFT = "DRAFT",
  OPEN = "OPEN",
  ON_GOING = "ON_GOING",
  CLOSED = "CLOSED",
  TERMINATED = "TERMINATED",
  COMPLETED = "COMPLETED",
  WITHDRAWN = "WITHDRAWN",
  TO_BE_LISTED = "TO_BE_LISTED",
  EXPIRED = "EXPIRED",
  IN_REVIEW = "IN_REVIEW",
  ACTIVE = "ACTIVE",
}

export enum Duration {
  WEEK = "WEEK",
  MONTH = "MONTH",
  YEAR = "YEAR",
}

export interface Document {
  fileName: string;
  fileKey: string;
  downloadUrl: string;
  size: number;
  createdAt: number;
}

export enum AccordionType {
  SINGLE = "single",
  MULTIPLE = "multiple",
}

export enum ProjectTodoStatus {
  ALL = "All",
  PENDING = "Pending",
  COMPLETED = "Completed",
}

export enum ProjectTodoSortBy {
  DEFAULT = "default",
  PRIORITY = "priority",
  DATE = "date",
}

export enum MilestoneStatus {
  COMPLETED = "COMPLETED",
  IN_PROGRESS = "IN_PROGRESS",
  NOT_STARTED = "NOT_STARTED",
  IN_REVIEW = "IN_REVIEW",
  CREATED = "CREATED",
}
