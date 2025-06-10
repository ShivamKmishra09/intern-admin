import { ParsedPaginatedData } from "./core-types";
import { FeedbackType } from "../enums/core-enums";
// Types
import {
  ProjectPrimaryStatus,
  Duration,
  Priority,
  Document,
  MilestoneStatus,
  PullRequestStatus,
} from "../enums/core-enums";

export interface ProjectRole {
  roleId?: string;
  proficiency: {
    skills: string[];
    tools: string[];
  };
  count: number;
}

export interface ProjectListingDetails {
  startDate: string;
  endDate: string;
  startDateEpoch: number;
  endDateEpoch: number;
}
export interface ProjectListItem {
  id: string;
  isDeleted: boolean;
  name: string;
  description: string;
  expectedDuration: {
    duration: number;
    durationType: Duration;
    hoursPerWeek: number;
  };
  expectedStartDate: number;
  documents: Document[];
  status: ProjectPrimaryStatus;
  listingDetails: ProjectListingDetails;
  roles: ProjectRole[];
  memberCount: number;
  clientUserId?: string;
  postedAt?: number;
  secondaryStatus: string;
  currentMilestone?: number;
  totalMilestones?: number;
  openPRs?: number;
  closedPRs?: number;
  createdAt: number;
  updatedAt: number;
}

export interface Project {
  name: string;
  description: string;
  primaryStatus: "Active" | "Completed" | "On Hold" | "Ongoing";
  secondaryStatus: string;
  currentMilestone?: number;
  totalMilestones: number;
  githubRepo: string;
  openPRs: number;
  closedPRs: number;
  teamSize: number;
  createdAt: string;
  updatedAt: string;
  milestones?: Milestone[];
  team?: TeamMember[];
  pullRequests?: PullRequest[];
  scrumMeetings?: ScrumMeeting[];
  todos?: Todo[];
  id: string;
}

export interface ProjectDetailItem {
  id: string;
  name: string;
  description: string;
  primaryStatus: string;
  secondaryStatus: string;
  ndaSigned: boolean;
  completedMilestone?: number;
  totalMilestones: number;
  github: {
    repoUrl?: string;
    branch: string;
  };
  pullRequestCount: {
    open: number;
    closed: number;
    merged: number;
    total: number;
  };
  teamSize: number;
  createdAt: number;
  updatedAt: number;
  milestones?: Milestone[];
  team?: TeamMember[];
  // pullRequests?: PullRequest[];
  // scrumMeetings?: ScrumMeeting[];
  // todos?: Todo[];
}
export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  priority: Priority;
  assignee?: string;
  createdAt: Date;
  milestoneId?: string;
  projectId?: string;
}

export type ProjectTodo = {
  id: string;
  name: string;
  priority: string;
  isChecked: boolean;
  seq: number;
  projectId: string;
  milestoneId?: string;
  createdAt: number;
  updatedAt: number;
  isDeleted: boolean;
};

export interface Milestone {
  id: string;
  name: string;
  description: string;
  sequence: number;
  status: MilestoneStatus;
  startDate: number;
  dueDate: number;
  completedMembers: Array<{
    id: string;
    name: string;
    completedAt: number;
  }>;
  pendingMembers: Array<{
    id: string;
    name: string;
  }>;
  submissions: MilestoneSubmission[];
}

export interface MilestoneSubmission {
  id: string;
  type?: string;
  title?: string;
  status?: string;
  description?: string;
  milestoneId?: string;
  isDeleted?: boolean;
  userId?: string;
  submittedBy: string;
  submittedAt: number;
  submittedByName: string;
  externalUrl?: string;
  documentFileKey?: string;
}

export interface TeamMember {
  id: string;
  firstName: string;
  lastName: string;
  role: string;
  avatarUrl?: string;
  email: string;
  isDocumentSigned?: boolean;
}

export interface PullRequest {
  id: string;
  title: string;
  number: number;
  url: string;
  createdAt: string;
  status: PullRequestStatus;
  author: string;
  llmAnalysis?: LLMAnalysis;
  commits?: Commit;
  commitsCount?: number;
}

export interface Commit {
  id: string;
  message: string;
  author: string;
  date: string;
  sha: string;
  url: string;
  firstName: string;
  lastName: string;
  talentRole: string;
  imageUri: string;
}
export interface LLMAnalysis {
  analysedAt: string;
  llmMetrics: Array<{
    bestValue?: boolean;
    metric: string;
    value: string;
    justification?: string;
  }>;
  llmSummary: string;
  llmDetailedFindings: string;
  sonarMetrics?: Array<{
    metric: string;
    value: string;
    bestValue?: boolean;
  }>;
}

export interface ScrumMeeting {
  id: string;
  title: string;
  date: string;
  startTime: string;
  endTime: string;
  type: string;
  participants: Array<{
    name: string;
    email?: string;
    firstName?: string;
    lastName?: string;
  }>;
  summary: string;
  actionItems: Array<{
    text: string;
  }>;
  sessionId: string;
  trigger: string;
  owner: {
    name: string;
    email?: string;
    firstName?: string;
    lastName?: string;
  };
  keyQuestions: Array<{
    text: string;
  }>;
  topics: Array<{
    text: string;
  }>;
  reportUrl: string;
  chapterSummaries: Array<{
    title: string;
    description: string;
    topics: Array<{
      text: string;
    }>;
  }>;
  transcript: {
    speakerBlocks: Array<{
      startTime: number;
      endTime: number;
      speaker: {
        name: string;
      };
      words: string;
    }>;
    speakers: Array<{
      name: string;
    }>;
  };
  projectId: string;
  createdAt: number;
  updatedAt: number;
  isDeleted: boolean;
}

export interface MetricCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  good: boolean;
}

export interface PullRequestTabContentProps {
  reset: boolean;
  loadMore: (
    page: number,
    pageSize: number
  ) => Promise<ParsedPaginatedData<PullRequest>>;
  loader: React.ReactNode;
}

export interface ProjectMeetingsProps {
  project: ProjectDetailItem;
}

export interface SortableTodoItemProps {
  todo: ProjectTodo;
  index: number;
  toggleTodoCompletion: (id: string) => void;
  confirmDeleteTodo: (id: string) => void;
  changePriority: (id: string, priority: Priority) => void;
  openEditDialog: (todo: Todo) => void;
  project: ProjectDetailItem;
}

export type ProjectListMeta = {
  page?: number;
  pageSize?: number;
  searchQuery?: string;
  filterStatus?: string;
};

export type ProjectListMetadata = {
  currentPage: number;
  pageSize: number;
  totalRecords: number;
  hasNextPage: boolean;
};

export type UpdateTodo = {
  name?: string;
  priority?: string;
  isChecked?: boolean;
  milestoneId?: string;
  projectId?: string;
  todoId: string;
};

export type AddTodo = {
  name: string;
  priority: string;
  milestoneId?: string;
  projectId?: string;
};

export type Todos = {
  data: ProjectTodo[];
  milestoneId?: string;
  projectId?: string;
  isLoading: boolean;
};

export type ProjectDetailState = {
  isLoading: boolean;
  project: ProjectDetailItem;

  isTeamLoading: boolean;
  teamMembers: TeamMember[];

  todos: Todos[];
};

export type ProjectDetailActions = {
  fetchProjectDetails: (projectId: string) => void;
  fetchProjectTeamDetails: (projectId: string) => void;
  resetProjectDetails: () => void;
  fetchProjectTodos: (projectId?: string, milestoneId?: string) => void;
  createProjectTodo: (todo: AddTodo) => void;
  updateProjectTodo: (update: UpdateTodo) => void;
  deleteProjectTodo: (
    todoId: string,
    projectId?: string,
    milestoneId?: string
  ) => void;
};

export type ProjectDetailStore = ProjectDetailState & ProjectDetailActions;

export type PullRequestParams = {
  projectId: string;
  pullRequestState: PullRequestStatus;
  currentPage: number;
  pageSize: number;
  searchQuery: string;
};

export type Competency = {
  id: string;
  name: string;
  rating: number;
  comment?: string;
};
export type Feedback = {
  id: string;
  createdAt: number;
  updatedAt: number;
  type: FeedbackType;
  milestoneId: string;
  projectId: string;
  giver: {
    userId: string;
    userType: string;
    orgSlugId?: string;
  };
  receiver: {
    userId: string;
    userType: string;
    teamId?: string;
  };
  overallScore: number;
  isKudos: boolean;
  isWow: boolean;
  competencies: Competency[];
  areasOfDevelopment?: string[];
  recognition?: string;
  qualitativeFeedback?: string;
};
