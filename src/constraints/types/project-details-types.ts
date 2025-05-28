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

export type ParsedPullRequestPaginatedData<T = any> = {
  metadata: {
    currentPage: number;
    pageSize: number;
    totalRecords: number;
    hasNextPage: boolean;
    openCount: number;
    closedCount: number;
  };
  data: T[];
};
