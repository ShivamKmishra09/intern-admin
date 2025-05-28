import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { GitMerge, GitBranch, Github } from "lucide-react";
import { ProjectDetailItem } from "@/constraints/types/project-types";
import GitHubAnalytics from "./GitHubAnalytics";
import GitHubRepoLink from "./GitHubRepoLink";
import PullRequestFilter from "./PullRequestFilter";
import PullRequestTabContent from "./PullRequestTabContent";
import { getProjectPullRequestsService } from "@/services/project-service";
import { PrStatus } from "@/constraints/enums/core-enums";

const ProjectCodeTab: React.FC<{ project: ProjectDetailItem }> = ({
  project,
}) => {
  const [activeTab, setActiveTab] = useState<PrStatus>(PrStatus.OPEN);
  const [searchTerm, setSearchTerm] = useState("");
  // const [filterAuthor, setFilterAuthor] = useState<string | null>(null);
  // const [pullRequests, setPullRequests] = useState<PullRequest[]>([]);
  // const [applyFilter, setApplyFilter] = useState(false);
  const [openPRs, setOpenPRs] = useState(0);
  const [closedPRs, setClosedPRs] = useState(0);
  const [reset, setReset] = useState(false);

  useEffect(() => {
    setReset(true);
  }, [searchTerm]);

  const loadMorePRs = async (page: number, pageSize: number) => {
    const metaData = {
      currentPage: page,
      pageSize: pageSize,
      searchQuery: searchTerm,
      prState: activeTab,
      projectId: project.id,
    };

    try {
      const { data, metadata } = await getProjectPullRequestsService(metaData);
      setOpenPRs(metadata.openCount);
      setClosedPRs(metadata.closedCount);
      if (reset) setReset(false);
      return {
        data,
        metadata,
      };
    } catch (error) {
      console.error("Error loading pull requests:", error);
      return {
        data: [],
        metadata: {
          currentPage: page,
          pageSize,
          totalRecords: 0,
          hasNextPage: false,
          openCount: 0,
          closedCount: 0,
        },
      };
    }
  };

  // const clearFilters = () => {
  //   setSearchTerm("");
  //   setFilterAuthor(null);
  // };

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
          <GitHubRepoLink githubRepo={project.github?.repoUrl} />
        </CardHeader>
        <CardContent>
          <Tabs
            defaultValue="open"
            className="w-full"
            onValueChange={(value) =>
              setActiveTab(value as PrStatus.OPEN | PrStatus.CLOSED)
            }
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
                    {openPRs}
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
                    {closedPRs}
                  </Badge>
                </TabsTrigger>
              </TabsList>

              <PullRequestFilter
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                // filterAuthor={filterAuthor}
                // setFilterAuthor={setFilterAuthor}
                // uniqueAuthors={uniqueAuthors}
                // clearFilters={clearFilters}
              />
            </div>

            <TabsContent value="open">
              <PullRequestTabContent
                loadMore={loadMorePRs}
                reset={reset}
                // clearFilters={clearFilters}
              />
            </TabsContent>

            <TabsContent value="closed">
              <PullRequestTabContent
                // pullRequests={closedPRs}
                loadMore={loadMorePRs}
                reset={reset}
                // clearFilters={clearFilters}
              />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProjectCodeTab;
