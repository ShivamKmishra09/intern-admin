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
import { GitMerge, GitBranch, Github } from "lucide-react";
import { Project } from "@/constraints/types/project-types";
import GitHubAnalytics from "./GitHubAnalytics";
import GitHubRepoLink from "./GitHubRepoLink";
import PullRequestFilter from "./PullRequestFilter";
import PullRequestTabContent from "./PullRequestTabContent";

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
