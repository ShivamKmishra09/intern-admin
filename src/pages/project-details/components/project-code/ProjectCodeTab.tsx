import React, { useState, useEffect, useRef } from "react";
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
// import GitHubAnalytics from "./GitHubAnalytics";
import GitHubRepoLink from "./GitHubRepoLink";
import PullRequestFilter from "./PullRequestFilter";
import PullRequestTabContent from "./PullRequestTabContent";
import {
  getProjectPullRequestCountsService,
  getProjectPullRequestsService,
} from "@/services/project-service";
import { PullRequestStatus, ToastType } from "@/constraints/enums/core-enums";
import { showToastMessage } from "@/utils/core-utils";
import PullRequestLoader from "./PullRequestLoader";

const ProjectCodeTab: React.FC<{ project: ProjectDetailItem }> = ({
  project,
}) => {
  const [activeTab, setActiveTab] = useState<PullRequestStatus>(
    PullRequestStatus.OPEN
  );
  const [searchTerm, setSearchTerm] = useState("");
  // const [filterAuthor, setFilterAuthor] = useState<string | null>(null);
  // const [applyFilter, setApplyFilter] = useState(false);
  const [openPullRequests, setOpenPullRequests] = useState(0);
  const [closedPullRequests, setClosedPullRequests] = useState(0);
  const [reset, setReset] = useState(false);
  const initialLoad = useRef(true);

  useEffect(() => {
    if (initialLoad.current) {
      initialLoad.current = false;
      return;
    }
    setReset((prev) => !prev);
  }, [searchTerm]);

  useEffect(() => {
    const fetchPullRequestCounts = async () => {
      const counts = await getProjectPullRequestCountsService(project.id);
      if (counts) {
        setOpenPullRequests(counts.open);
        setClosedPullRequests(counts.closed);
      }
    };
    fetchPullRequestCounts();
  }, [project.id]);

  const loadMorePullRequests = async (page: number, pageSize: number) => {
    const metaData = {
      currentPage: page,
      pageSize: pageSize,
      searchQuery: searchTerm,
      pullRequestState: activeTab,
      projectId: project.id,
    };

    try {
      const { data, metadata } = await getProjectPullRequestsService(metaData);
      return {
        data,
        metadata,
      };
    } catch (error) {
      showToastMessage(ToastType.ERROR, "Error while loading Pull Requests");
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

  const loader = (
    <div className="flex flex-col gap-2">
      {[...Array(2)].map((_, idx) => (
        <PullRequestLoader key={idx} />
      ))}
    </div>
  );
  return (
    <div className="space-y-6">
      {/* <GitHubAnalytics
        title="GitHub Analytics"
        description="Repository activity and contribution metrics"
      /> */}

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
              setActiveTab(
                value as PullRequestStatus.OPEN | PullRequestStatus.CLOSED
              )
            }
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <TabsList className="w-full sm:w-auto flex gap-2">
                <TabsTrigger
                  value="open"
                  className="cursor-pointer flex items-center gap-2 px-4 py-2 rounded-md transition-all duration-200 hover:bg-green-50 data-[state=active]:bg-green-50 data-[state=active]:text-green-700"
                >
                  <GitBranch size={16} className="text-green-600" />
                  Open
                  <Badge
                    variant="secondary"
                    className="ml-1 bg-green-100 text-green-800 font-medium"
                  >
                    {openPullRequests}
                  </Badge>
                </TabsTrigger>
                <TabsTrigger
                  value="closed"
                  className="cursor-pointer flex items-center gap-2 px-4 py-2 rounded-md transition-all duration-200 hover:bg-purple-50 data-[state=active]:bg-purple-50 data-[state=active]:text-purple-700"
                >
                  <GitMerge size={16} className="text-purple-600" />
                  Closed
                  <Badge
                    variant="secondary"
                    className="ml-1 bg-purple-100 text-purple-800 font-medium"
                  >
                    {closedPullRequests}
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
                loadMore={loadMorePullRequests}
                reset={reset}
                loader={loader}
                // clearFilters={clearFilters}
              />
            </TabsContent>

            <TabsContent value="closed">
              <PullRequestTabContent
                loadMore={loadMorePullRequests}
                reset={reset}
                loader={loader}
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
