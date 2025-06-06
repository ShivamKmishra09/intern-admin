import { FeedbackType } from "../enums/core-enums";
import { FeedbackElement } from "./core-types";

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
