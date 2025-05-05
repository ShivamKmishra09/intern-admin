import { PullRequest } from "@/constraints/types/project-types";
import { ScrumMeeting } from "@/constraints/types/project-types";
import { Project, Todo } from "@/constraints/types/project-types";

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
  filterAuthor: string | null;
  setFilterAuthor: (author: string | null) => void;
  uniqueAuthors: string[];
  clearFilters: () => void;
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
  changePriority: (id: string, priority: "High" | "Medium" | "Low") => void;
  openEditDialog: (todo: Todo) => void;
  project: Project;
}
