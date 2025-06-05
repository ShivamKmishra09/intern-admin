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
  isDeleted: boolean;
  feedbackId: string;
  type: FeedbackType;
  milestoneId: string;
  projectId: string;
  giver: FeedbackUser;
  receiver: FeedbackUser;
  overallScore: number;
  isKudos?: boolean;
  isWow?: boolean;
}

export type FeedbackType =
  | "PEER_TO_PEER"
  | "SELF"
  | "MANAGER_TO_TEAM"
  | "MANAGER_TO_PEER";

export interface FeedbackUser {
  userId: string;
  userType: string;
  orgSlugId?: string;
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
}

export interface ParsedFeedbackItem {
  key: string;
  displayName: string;
  value: any;
  comment?: string;
}

export interface ProjectFeedback extends BaseFeedback {
  feedbackResult: ParsedFeedbackItem[];
  teamLeaders?: TeamLeader[];
}
