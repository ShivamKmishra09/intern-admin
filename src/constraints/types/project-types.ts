// Types
import { Priority } from "../enums/core-enums";
export interface Project {
  id: string;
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
    repoUrl: string | null;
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
  priority: "High" | "Medium" | "Low";
  assignee?: string;
  createdAt: Date;
}

export interface Milestone {
  id: string;
  name: string;
  description: string;
  sequence: number;
  status: "Completed" | "In Progress" | "Not Started" | "In Review";
  startDate: number;
  dueDate: number;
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
  type?: string;
  title?: string;
  pdfUrl?: string;
  status?: string;
  description?: string;
  milestoneId?: string;
  isDeleted?: boolean;
  userId?: string;
  submittedBy: string;
  submittedAt: string;
  // submittedByName: string;
  externalUrl?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatarUrl?: string;
  skills?: string[];
  tools?: string[];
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

export type ProjectDetailState = {
  isLoading: boolean;
  project: ProjectDetailItem;
  teamMembers: TeamMember[];
};

export type ProjectDetailActions = {
  fetchProjectDetails: (
    projectId: string,
    options?: { force?: boolean }
  ) => void;
  fetchProjectTeamDetails: (
    projectId: string,
    options?: { force?: boolean }
  ) => void;
  resetProjectDetails: () => void;
};

export type ProjectDetailStore = ProjectDetailState & ProjectDetailActions;
