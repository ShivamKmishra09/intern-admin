// Types
import { ProjectStatus, Duration, Priority } from "../enums/core-enums";

export interface ProjectDetails {
  name: string;
  description: string;
  expectedDuration: {
    duration: number;
    durationType: Duration;
    hoursPerWeek: number;
  };
  expectedStartDate: number;
  documents: Array<{
    fileName: string;
    fileKey: string;
    downloadUrl: string;
    size: number;
    createdAt: number;
  }>;
}
export interface Projects {
  id: string;
  isDeleted: boolean;
  details: ProjectDetails;
  status: ProjectStatus;
  listingDetails: {
    startDate: string;
    endDate: string;
    startDateEpoch: number;
    endDateEpoch: number;
  } | null;
  roles: Array<{
    roleId?: string;
    proficiency: {
      skills: string[];
      tools: string[];
    };
    count: number;
  }>;
  memberCount: number;
  clientUserId?: string | null;
  postedAt?: number | null;
  // primaryStatus: "Active" | "Completed" | "On Hold" | "Ongoing";
  // secondaryStatus: string;
  // currentMilestone?: number;
  // totalMilestones: number;
  // githubRepo: string;
  // openPRs: number;
  // closedPRs: number;
  // teamSize: number;
  createdAt: number;
  updatedAt: number;
  // milestones?: Milestone[];
  // team?: TeamMember[];
  // pullRequests?: PullRequest[];
  // scrumMeetings?: ScrumMeeting[];
  // todos?: Todo[];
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

export type ProjectState = {
  isProjectListLoading: boolean;
  projectList: Projects[];
  projectListMetadata?: {
    currentPage: number;
    pageSize: number;
    totalRecords: number;
    hasNextPage: boolean;
  };
};

export type ProjectActions = {
  populateProjectList: (
    options?: { force?: boolean },
    metaData?: any
  ) => Promise<void>;
  resetStore: () => void;
};
export type ProjectStore = ProjectState & ProjectActions;

export type ParsedPaginatedData<T = any> = {
  metadata: {
    currentPage: number;
    pageSize: number;
    totalRecords: number;
    hasNextPage: boolean;
  };
  data: T[];
};

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  priority: "High" | "Medium" | "Low";
  assignee?: string;
  createdAt: Date;
}

export interface Milestone {
  id: string;
  name: string;
  description: string;
  status: "Completed" | "In Progress" | "Not Started" | "In Review";
  dueDate: string;
  completedMembers: Array<{
    id: string;
    name: string;
    completedAt: string;
  }>;
  pendingMembers: Array<{
    id: string;
    name: string;
  }>;
  submissions: MilestoneSubmission[];
}

export interface MilestoneSubmission {
  id: string;
  title: string;
  submittedBy: string;
  submittedAt: string;
  description?: string;
  pdfUrl?: string;
  externalUrl?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatarUrl?: string;
  email: string;
}

export interface PullRequest {
  id: string;
  title: string;
  number: number;
  url: string;
  createdAt: string;
  status: "Open" | "Closed" | "Merged";
  author: string;
  llmAnalysis?: LLMAnalysis;
}

export interface LLMAnalysis {
  timestamp: { $date: string };
  metadata: {
    analysed_at: string;
    llm_metrics: Array<{
      bestValue?: boolean;
      metric: string;
      value: string;
    }>;
    llm_summary: {
      estimated_effort_to_review: number;
      key_issues_to_review: Array<{
        end_line: number;
        issue_content: string;
        issue_header: string;
        relevant_file: string;
        start_line: number;
      }>;
      score: string;
      security_concerns: string;
    };
    overall_summary: string;
  };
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
  }>;
  summary: string;
  actionItems: Array<{
    text: string;
  }>;
}

export interface MetricCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  good: boolean;
}

export interface PullRequestTabContentProps {
  pullRequests: PullRequest[];
  emptyIcon: React.ReactNode;
  emptyMessage: string;
  searchTerm: string;
  filterAuthor: string | null;
  clearFilters: () => void;
}

export interface ProjectMeetingsProps {
  project: {
    scrumMeetings?: ScrumMeeting[];
  };
}

export interface SortableTodoItemProps {
  todo: Todo;
  index: number;
  toggleTodoCompletion: (id: string) => void;
  confirmDeleteTodo: (id: string) => void;
  changePriority: (id: string, priority: Priority) => void;
  openEditDialog: (todo: Todo) => void;
  project: Project;
}
