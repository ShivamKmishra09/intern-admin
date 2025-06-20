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
  ALL = "",
  PENDING = "Pending",
  COMPLETED = "Completed",
}

export enum ProjectTodoSortBy {
  DEFAULT = "",
  PRIORITY = "PRIORITY",
  DATE = "DATE",
}

export enum MilestoneStatus {
  COMPLETED = "COMPLETED",
  IN_PROGRESS = "IN_PROGRESS",
  NOT_STARTED = "NOT_STARTED",
  IN_REVIEW = "IN_REVIEW",
  CREATED = "CREATED",
}

export enum PullRequestStatus {
  OPEN = "open",
  CLOSED = "closed",
}

export enum SortOrder {
  ASC = "asc",
  DESC = "desc",
}

export enum SortFields {
  DEFAULT = "default",
  NAME = "name",
  LAST_ACTIVE = "last_active",
  EMAIL = "email",
}

export enum FeedbackType {
  PEER_TO_PEER = "PEER_TO_PEER",
  SELF = "SELF",
  MANAGER_TO_TEAM = "MANAGER_TO_TEAM",
  MANAGER_TO_PEER = "MANAGER_TO_PEER",
}

export enum FeedbackResultKey {
  AREAS_OF_DEVELOPMENT = "areasOfDevelopment",
  QUALITATIVE_FEEDBACK = "qualitativeFeedback",
}

export enum UserActivityFilter {
  ALL = "All",
  SELF = "Self",
}

export enum UserRegistrationStatus {
  REGISTERED = "REGISTERED",
  UNREGISTERED = "UNREGISTERED",
  REVOKED = "REVOKED",
}

export enum ErrorType {
  FEEDBACK_ALREADY_SUBMITTED = "FEEDBACK_ALREADY_SUBMITTED",
  MILESTONE_NOT_FOUND = "MILESTONE_NOT_FOUND",
  PROJECT_NOT_FOUND = "PROJECT_NOT_FOUND",
}

export enum FeedbackStatus {
  PENDING = "PENDING",
  COMPLETED = "COMPLETED",
}

export enum MilestoneFeedbackStatus {
  PENDING = "PENDING",
  COMPLETED = "COMPLETED",
}

export enum FeedbackSkeletonItemType {
  NUMBER_RATING = "numberRating",
  WOW_GROUP = "wowgroup",
  KUDOS_GROUP = "kudosgroup",
  GRID_CHECKBOX = "gridcheckbox",
  AREA_CHECKBOX = "areacheckbox",
  COMMENT = "comment",
}

export enum InputCellType {
  STRING = "string",
  NUMBER = "number",
  DROPDOWN = "dropdown",
}
