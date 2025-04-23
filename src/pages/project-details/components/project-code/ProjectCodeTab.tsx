import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  ExternalLink,
  Search,
  Filter,
  X,
  GitMerge,
  GitBranch,
  Github,
} from "lucide-react";
import { Project, PullRequest } from "@/constraints/types/project-types";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ScrollArea } from "@/components/ui/scroll-area";
import GenericAvatar from "@/components/common/avatars/GenericAvatar";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import PullRequestCard from "./PullRequestCard";
import GitHubAnalytics from "./GitHubAnalytics";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import SecondaryButton from "@/components/common/buttons/SecondaryButton";
import TextButton from "@/components/common/buttons/TextButton";

interface GitHubRepoLinkProps {
  githubRepo: string | undefined;
}

const GitHubRepoLink: React.FC<GitHubRepoLinkProps> = ({ githubRepo }) => {
  if (!githubRepo) return null;

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <SecondaryButton className="h-9 px-3">
            <a
              href={`https://github.com/${githubRepo}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1"
            >
              <span className="hidden sm:inline">View Repository</span>
              <span className="sm:hidden">Repo</span>
              <ExternalLink size={14} />
            </a>
          </SecondaryButton>
        </TooltipTrigger>
        <TooltipContent>Open GitHub repository</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

interface PullRequestFilterProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  filterAuthor: string | null;
  setFilterAuthor: (author: string | null) => void;
  uniqueAuthors: string[];
  clearFilters: () => void;
}

const PullRequestFilter: React.FC<PullRequestFilterProps> = ({
  searchTerm,
  setSearchTerm,
  filterAuthor,
  setFilterAuthor,
  uniqueAuthors,
  clearFilters,
}) => {
  return (
    <div className="flex items-center gap-2 w-full sm:w-auto">
      <div className="relative flex-grow">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
        <Input
          type="text"
          placeholder="Search PRs..."
          className="pl-8 h-9"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        {searchTerm && (
          <button
            className="absolute right-2 top-2.5"
            onClick={() => setSearchTerm("")}
          >
            <X size={16} className="text-gray-500 hover:text-gray-700" />
          </button>
        )}
      </div>

      <DropdownMenu>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <DropdownMenuTrigger asChild>
                <SecondaryButton
                  className={`h-9 px-3 ${
                    filterAuthor
                      ? "bg-blue-50 text-primary-dark border-blue-200"
                      : ""
                  }`}
                >
                  <Filter size={16} />
                  {filterAuthor ? (
                    <span className="ml-1 max-w-[80px] truncate">
                      {filterAuthor}
                    </span>
                  ) : null}
                </SecondaryButton>
              </DropdownMenuTrigger>
            </TooltipTrigger>
            <TooltipContent>Filter by author</TooltipContent>
          </Tooltip>
        </TooltipProvider>
        <DropdownMenuContent align="end">
          {uniqueAuthors.map((author) => (
            <DropdownMenuItem
              key={author}
              onClick={() => setFilterAuthor(author)}
              className="flex items-center gap-2"
            >
              <GenericAvatar name={author} size="xs" className="h-5 w-5" />
              {author}
            </DropdownMenuItem>
          ))}
          {filterAuthor && (
            <>
              <hr className="my-1" />
              <DropdownMenuItem onClick={clearFilters}>
                Clear filters
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

interface EmptyPullRequestsProps {
  icon: React.ReactNode;
  message: string;
  hasFilters: boolean;
  clearFilters: () => void;
}

const EmptyPullRequests: React.FC<EmptyPullRequestsProps> = ({
  icon,
  message,
  hasFilters,
  clearFilters,
}) => {
  return (
    <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-lg">
      {icon}
      <p>{message}</p>
      {hasFilters && (
        <TextButton
          text="Clear filters"
          onClick={clearFilters}
          className="mt-2 mx-auto"
        />
      )}
    </div>
  );
};

interface PullRequestTabContentProps {
  pullRequests: PullRequest[];
  emptyIcon: React.ReactNode;
  emptyMessage: string;
  searchTerm: string;
  filterAuthor: string | null;
  clearFilters: () => void;
}

const PullRequestTabContent: React.FC<PullRequestTabContentProps> = ({
  pullRequests,
  emptyIcon,
  emptyMessage,
  searchTerm,
  filterAuthor,
  clearFilters,
}) => {
  return (
    <ScrollArea className="max-h-[600px]">
      <div className="space-y-4 pr-4">
        {pullRequests.length > 0 ? (
          pullRequests.map((pr) => (
            <PullRequestCard key={pr.id} pullRequest={pr} />
          ))
        ) : (
          <EmptyPullRequests
            icon={emptyIcon}
            message={emptyMessage}
            hasFilters={!!(searchTerm || filterAuthor)}
            clearFilters={clearFilters}
          />
        )}
      </div>
    </ScrollArea>
  );
};

const ProjectCodeTab: React.FC<{ project: Project }> = ({ project }) => {
  const [activeTab, setActiveTab] = useState<"open" | "closed">("open");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterAuthor, setFilterAuthor] = useState<string | null>(null);

  // Get unique authors for filtering
  const uniqueAuthors = Array.from(
    new Set(project.pullRequests?.map((pr) => pr.author) || [])
  );

  // Filter PRs based on search term and author filter
  const getFilteredPRs = (status: "Open" | "Closed" | "Merged") => {
    return (
      project.pullRequests?.filter(
        (pr) =>
          (status === "Open" ? pr.status === "Open" : pr.status !== "Open") &&
          (filterAuthor ? pr.author === filterAuthor : true) &&
          (searchTerm
            ? pr.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
              pr.number.toString().includes(searchTerm)
            : true)
      ) || []
    );
  };

  const openPRs = getFilteredPRs("Open");
  const closedPRs = getFilteredPRs("Closed");

  const clearFilters = () => {
    setSearchTerm("");
    setFilterAuthor(null);
  };

  return (
    <div className="space-y-6">
      <GitHubAnalytics
        title="GitHub Analytics"
        description="Repository activity and contribution metrics"
      />

      <Card className="h-full bg-white border-none shadow-none">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Github size={18} />
              GitHub Integration
            </CardTitle>
            <CardDescription>Pull requests and code analysis</CardDescription>
          </div>
          <GitHubRepoLink githubRepo={project.githubRepo} />
        </CardHeader>
        <CardContent>
          <Tabs
            defaultValue="open"
            className="w-full"
            onValueChange={(value) => setActiveTab(value as "open" | "closed")}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <TabsList className="w-full sm:w-auto grid grid-cols-2 gap-2">
                <TabsTrigger
                  value="open"
                  className="flex items-center justify-center gap-2 cursor-pointer"
                  data-state={activeTab === "open" ? "active" : "inactive"}
                >
                  <GitBranch size={14} className="text-green-600" />
                  Open PRs
                  <Badge
                    variant="secondary"
                    className="ml-1 bg-green-100 text-green-800 font-medium"
                  >
                    {openPRs.length}
                  </Badge>
                </TabsTrigger>
                <TabsTrigger
                  value="closed"
                  className="flex items-center justify-center gap-2 cursor-pointer"
                  data-state={activeTab === "closed" ? "active" : "inactive"}
                >
                  <GitMerge size={14} className="text-purple-600" />
                  Closed PRs
                  <Badge
                    variant="secondary"
                    className="ml-1 bg-purple-100 text-purple-800 font-medium"
                  >
                    {closedPRs.length}
                  </Badge>
                </TabsTrigger>
              </TabsList>

              <PullRequestFilter
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                filterAuthor={filterAuthor}
                setFilterAuthor={setFilterAuthor}
                uniqueAuthors={uniqueAuthors}
                clearFilters={clearFilters}
              />
            </div>

            <TabsContent value="open">
              <PullRequestTabContent
                pullRequests={openPRs}
                emptyIcon={
                  <GitBranch
                    size={48}
                    className="mx-auto mb-4 opacity-30 text-green-600"
                  />
                }
                emptyMessage="No open pull requests found"
                searchTerm={searchTerm}
                filterAuthor={filterAuthor}
                clearFilters={clearFilters}
              />
            </TabsContent>

            <TabsContent value="closed">
              <PullRequestTabContent
                pullRequests={closedPRs}
                emptyIcon={
                  <GitMerge
                    size={48}
                    className="mx-auto mb-4 opacity-30 text-purple-600"
                  />
                }
                emptyMessage="No closed pull requests found"
                searchTerm={searchTerm}
                filterAuthor={filterAuthor}
                clearFilters={clearFilters}
              />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProjectCodeTab;
