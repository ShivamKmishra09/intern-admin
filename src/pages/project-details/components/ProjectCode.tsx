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
import { Button } from "@/components/ui/button";
import {
  GitPullRequest,
  AlertTriangle,
  FileCode,
  Shield,
  Wrench,
  CheckSquare,
  AlertCircle,
  ExternalLink,
  ChevronDown,
  ChevronUp,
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

const ProjectCode: React.FC<{ project: Project }> = ({ project }) => {
  const [activeTab, setActiveTab] = useState<"open" | "closed">("open");

  return (
    <div className="space-y-6">
      <Card className="h-full bg-white">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Github size={18} />
              GitHub Integration
            </CardTitle>
            <CardDescription>Pull requests and code analysis</CardDescription>
          </div>
          {project.githubRepo && (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline" size="sm" asChild>
                    <a
                      href={`https://github.com/${project.githubRepo}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1"
                    >
                      <span className="hidden sm:inline">View Repository</span>
                      <span className="sm:hidden">Repo</span>
                      <ExternalLink size={14} />
                    </a>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Open GitHub repository</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}
        </CardHeader>
        <CardContent>
          <Tabs
            defaultValue="open"
            className="w-full"
            onValueChange={(value) => setActiveTab(value as "open" | "closed")}
          >
            <TabsList className="mb-4 w-full grid grid-cols-2 gap-2">
              <TabsTrigger
                value="open"
                className="flex items-center justify-center gap-2 cursor-pointer"
                data-state={activeTab === "open" ? "active" : "inactive"}
              >
                <GitPullRequest size={14} />
                Open PRs
                <Badge
                  variant="secondary"
                  className="ml-1 bg-green-100 text-green-800"
                >
                  {project.openPRs}
                </Badge>
              </TabsTrigger>
              <TabsTrigger
                value="closed"
                className="flex items-center justify-center gap-2 cursor-pointer"
                data-state={activeTab === "closed" ? "active" : "inactive"}
              >
                <GitPullRequest size={14} />
                Closed PRs
                <Badge variant="outline" className="ml-1">
                  {project.closedPRs}
                </Badge>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="open">
              <ScrollArea>
                <div className="space-y-4 pr-4">
                  {project.pullRequests
                    ?.filter((pr) => pr.status === "Open")
                    .map((pr) => (
                      <PullRequestCard key={pr.id} pullRequest={pr} />
                    ))}
                  {project.pullRequests?.filter((pr) => pr.status === "Open")
                    .length === 0 && (
                    <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-lg">
                      <GitPullRequest
                        size={48}
                        className="mx-auto mb-4 opacity-30"
                      />
                      <p>No open pull requests</p>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="closed">
              <ScrollArea>
                <div className="space-y-4 pr-4">
                  {project.pullRequests
                    ?.filter((pr) => pr.status !== "Open")
                    .map((pr) => (
                      <PullRequestCard key={pr.id} pullRequest={pr} />
                    ))}
                  {project.pullRequests?.filter((pr) => pr.status !== "Open")
                    .length === 0 && (
                    <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-lg">
                      <GitPullRequest
                        size={48}
                        className="mx-auto mb-4 opacity-30"
                      />
                      <p>No closed pull requests</p>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

const PullRequestCard: React.FC<{ pullRequest: PullRequest }> = ({
  pullRequest,
}) => {
  const [expanded, setExpanded] = useState(false);

  const llmAnalysis = pullRequest.llmAnalysis?.metadata;
  const statusColor =
    pullRequest.status === "Open"
      ? "text-green-500"
      : pullRequest.status === "Merged"
        ? "text-purple-500"
        : "text-gray-500";

  return (
    <Card className="transition-all hover:shadow-md bg-white">
      <CardHeader className="pb-2">
        <div className="flex justify-between">
          <div>
            <div className="flex items-center gap-2">
              <GitPullRequest size={16} className={statusColor} />
              <CardTitle className="text-base">
                <a
                  href={pullRequest.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline flex items-center gap-1"
                >
                  #{pullRequest.number} {pullRequest.title}
                  <ExternalLink size={14} className="text-gray-400" />
                </a>
              </CardTitle>
            </div>
            <CardDescription className="flex items-center gap-2 mt-1">
              <GenericAvatar
                name={pullRequest.author}
                size="xs"
                className="h-5 w-5"
              />
              <span>{pullRequest.author}</span>
              <span>•</span>
              <span>
                {new Date(pullRequest.createdAt).toLocaleDateString()}
              </span>
            </CardDescription>
          </div>
          <Badge
            variant={
              pullRequest.status === "Open"
                ? "default"
                : pullRequest.status === "Merged"
                  ? "secondary"
                  : "outline"
            }
            className={`h-fit ${pullRequest.status === "Open" ? "bg-green-100 text-green-800 hover:bg-green-200" : ""}`}
          >
            {pullRequest.status}
          </Badge>
        </div>
      </CardHeader>

      {llmAnalysis && (
        <CardContent>
          <Button
            variant="ghost"
            className="w-full justify-between mb-2 hover:bg-gray-100 cursor-pointer"
            onClick={() => setExpanded(!expanded)}
          >
            <span className="flex items-center gap-2">
              <AlertCircle
                size={16}
                className={expanded ? "text-blue-500" : "text-gray-500"}
              />
              LLM Analysis
            </span>
            <span>
              {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </span>
          </Button>

          {expanded && (
            <div className="space-y-4 mt-2 p-4 bg-gray-50 rounded-md animate-in fade-in-50 duration-300">
              <div>
                <h4 className="text-sm font-medium mb-2">
                  Code Quality Metrics
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  <MetricCard
                    icon={<AlertTriangle size={16} />}
                    label="Bugs"
                    value={
                      llmAnalysis.llm_metrics.find((m) => m.metric === "bugs")
                        ?.value || "0"
                    }
                    good={
                      llmAnalysis.llm_metrics.find((m) => m.metric === "bugs")
                        ?.bestValue || false
                    }
                  />
                  <MetricCard
                    icon={<FileCode size={16} />}
                    label="Code Smells"
                    value={
                      llmAnalysis.llm_metrics.find(
                        (m) => m.metric === "code_smells"
                      )?.value || "0"
                    }
                    good={
                      llmAnalysis.llm_metrics.find(
                        (m) => m.metric === "code_smells"
                      )?.bestValue || false
                    }
                  />
                  <MetricCard
                    icon={<Shield size={16} />}
                    label="Security Rating"
                    value={
                      llmAnalysis.llm_metrics.find(
                        (m) => m.metric === "security_rating"
                      )?.value || "0"
                    }
                    good={
                      llmAnalysis.llm_metrics.find(
                        (m) => m.metric === "security_rating"
                      )?.bestValue || false
                    }
                  />
                  <MetricCard
                    icon={<Wrench size={16} />}
                    label="Maintainability"
                    value={
                      llmAnalysis.llm_metrics.find(
                        (m) => m.metric === "maintainability_rating"
                      )?.value || "0"
                    }
                    good={
                      llmAnalysis.llm_metrics.find(
                        (m) => m.metric === "maintainability_rating"
                      )?.bestValue || false
                    }
                  />
                  <MetricCard
                    icon={<CheckSquare size={16} />}
                    label="Review Effort"
                    value={`${llmAnalysis.llm_summary.estimated_effort_to_review} hrs`}
                    good={
                      llmAnalysis.llm_summary.estimated_effort_to_review < 4
                    }
                  />
                  <MetricCard
                    icon={<AlertCircle size={16} />}
                    label="Security Concerns"
                    value={llmAnalysis.llm_summary.security_concerns}
                    good={llmAnalysis.llm_summary.security_concerns === "No"}
                  />
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium mb-2">
                  Key Issues to Review
                </h4>
                <div className="space-y-3">
                  {llmAnalysis.llm_summary.key_issues_to_review.map(
                    (issue, index) => (
                      <div
                        key={index}
                        className="p-3 bg-white border rounded-md hover:border-blue-200 transition-colors"
                      >
                        <div className="flex justify-between flex-wrap gap-1">
                          <h5 className="font-medium text-sm text-blue-700">
                            {issue.issue_header}
                          </h5>
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                                  {issue.relevant_file.split("/").pop()} (L
                                  {issue.start_line}-{issue.end_line})
                                </span>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>{issue.relevant_file}</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </div>
                        <p className="text-sm mt-1">{issue.issue_content}</p>
                      </div>
                    )
                  )}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium mb-2">Overall Summary</h4>
                <p className="text-sm bg-white p-3 border rounded-md">
                  {llmAnalysis.overall_summary}
                </p>
              </div>
            </div>
          )}
        </CardContent>
      )}
    </Card>
  );
};

const MetricCard: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: string;
  good: boolean;
}> = ({ icon, label, value, good }) => {
  return (
    <div
      className={`p-3 rounded-md border flex items-center gap-2 transition-colors hover:border-gray-300 ${
        good ? "bg-green-50 border-green-200" : "bg-gray-50 border-gray-200"
      }`}
    >
      <div className={good ? "text-green-500" : "text-gray-500"}>{icon}</div>
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p
          className={`font-medium ${good ? "text-green-700" : "text-gray-700"}`}
        >
          {value}
        </p>
      </div>
    </div>
  );
};

export default ProjectCode;
