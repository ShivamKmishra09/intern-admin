export enum UserRole {
  ADMIN = "ADMIN",
  PROJECT_ADVISOR = "PROJECT_ADVISOR",
}

export enum UserAccountStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
  RESTRICTED = "RESTRICTED",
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
  High = "High",
  Medium = "Medium",
  Low = "Low",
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
