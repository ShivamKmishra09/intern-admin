import {
  FeedbackStatus,
  FeedbackType,
  MilestoneFeedbackStatus,
} from "../enums/core-enums";
import { Competency, FeedbackElement } from "./core-types";

export interface EmptyPullRequestsProps {
  icon: React.ReactNode;
  message: string;
  hasFilters: boolean;
  clearFilters: () => void;
}

export interface GitHubAnalyticsProps {
  title: string;
  description: string;
}

export interface GitHubRepoLinkProps {
  githubRepo: string | undefined;
}

export interface PullRequestFilterProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  // filterAuthor: string | null;
  // setFilterAuthor: (author: string | null) => void;
  // uniqueAuthors: string[];
  // clearFilters: () => void;
}

export type ProjectMeetingMeta = {
  projectId: string;
  page?: number;
  pageSize?: number;
  searchQuery?: string;
};

export type ProjectPullRequestCounts = {
  open: number;
  closed: number;
};

// FEEDBACK TYPES

export interface BaseFeedback {
  createdAt: string;
  isDeleted: boolean;
  feedbackId: string;
  type: FeedbackType;
  milestone: MilestoneListItem;
  projectId: string;
  giver: FeedbackUser;
  receiver: FeedbackUser;
  overallScore: number;
  isKudos?: boolean;
  isWow?: boolean;
  id: string;
}

export interface FeedbackUser {
  userId: string;
  userType: string;
  teamId?: string;
  name?: string;
  imageUri?: string;
}

export interface TeamLeader {
  firstName: string;
  lastName: string;
  imageUri: string;
  roleName: string;
  appreciationScore: number | null;
  averageRating: number | null;
  teamId: string;
  id: string;
  isDocumentSigned: boolean;
  email: string;
  invitedOn: string;
}

export interface ParsedFeedbackItem {
  id: string;
  info?: FeedbackElement;
  value: any;
  comment?: string;
  competencies?: Array<Partial<Competency>>;
}

export interface ProjectFeedback extends BaseFeedback {
  feedbackResult: ParsedFeedbackItem[];
  teamLeaders?: TeamLeader[];
}

export interface MilestoneListItem {
  id: string;
  name: string;
  sequence: number;
}

export type MeetingAttendanceType = {
  id: string;
  createdAt: { $numberLong: string };
  isDeleted: boolean;
  timestamp: { $date: string };
  updatedAt: { $numberLong: string };
  meetingId: string;
  meetingDate: string;
  meetingType: string;
  msUserId: string;
  attendanceIntervals: Array<{
    joinDateTime: string;
    leaveDateTime: string;
    durationInSeconds: number;
  }>;
  totalMeetingDurationInSeconds: number;
};

export type ProjectTask = {
  id: string;
  plannerId: string;
  projectId: string;
  taskId: string;
  completedDateTime: string | null;
  createdAt: number;
  dueDateTime: string | null;
  isDeleted: boolean;
  startDateTime: string | null;
  taskCreatedDateTime: string;
  taskPercentComplete: number;
  taskTitle: string;
  updatedAt: number;
  userId: string;
};

export type ProjectMeetingAttendanceMeta = {
  projectId: string;
  userId: string;
  page?: number;
  pageSize?: number;
  searchQuery?: string;
};

export type ProjectTaskPlannerMeta = {
  projectId: string;
  userId: string;
  page?: number;
  pageSize?: number;
  searchQuery?: string;
};

export type ProjectTeamMemberDetails = {
  id: string;
  name: string;
  email: string;
  imageUri: string;
  roleName: string;
  createdAt: number;
  projectName: string;
};

export type ProjectDevelopmentQuality = {
  id: string;
  projectId: string;
  userId: string;
  weekStartDate: string;
  weekEndDate: string;
  analysisFlags: string[];
  createdAt: string;
  githubUsername: string;
  overallGrade: string;
  summaryText: string;
};

export type FeedbackProgress = {
  type: FeedbackType;
  status: FeedbackStatus;
};

export type MilestoneFeedbackProgress = {
  project: {
    id: string;
    name: string;
  };
  milestone: {
    id: string;
    name: string;
  };
  overallStatus: MilestoneFeedbackStatus;
  feedbacks: FeedbackProgress[];
};

export type PullRequestInsights = {
  id: string;
  number: number;
  prCreatedAt: string;
  prMergedAt: string | null;
  projectId: string;
  title: string;
  userId: string;
  llmSummary: string;
  overallScore: number;
  bugs: number;
  codeSmells: number;
  vulnerabilities: number;
  reliabilityRatingGrade: string;
  securityRatingGrade: string;
  maintainabilityRatingGrade: string;
  overallRatingGrade: string;
  state: string;
};

export type MeetingInsights = {
  id: string;
  projectId: string;
  userId: string;
  transcriptId: string;
  createdAt: string;
  summary: string;
  title: string;
};
