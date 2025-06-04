import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { StatusBadge } from "@trumio/trumio-design-system";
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
} from "lucide-react";
import { PullRequest } from "@/constraints/types/project-types";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import GenericAvatar from "@/components/common/avatars/GenericAvatar";
import { PullRequestStatus } from "@/constraints/enums/core-enums";
import Markdown from "react-markdown";

const PullRequestCard: React.FC<{ pullRequest: PullRequest }> = ({
  pullRequest,
}) => {
  const [expanded, setExpanded] = useState(false);

  const llmAnalysis = pullRequest.llmAnalysis?.metadata;
  const statusColor =
    pullRequest.status === PullRequestStatus.OPEN
      ? "text-green-500"
      : pullRequest.status === PullRequestStatus.CLOSED
        ? "text-purple-500"
        : "text-gray-500";

  return (
    <Card className="transition-all hover:shadow-md bg-white border border-gray-100 shadow-sm mb-2">
      <CardHeader
        className="pb-2 cursor-pointer"
        onClick={() => llmAnalysis && setExpanded(!expanded)}
      >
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
                  onClick={(e) => e.stopPropagation()}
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
          <div className="flex flex-col items-end gap-2">
            <StatusBadge
              label={pullRequest.status}
              type={
                pullRequest.status === PullRequestStatus.OPEN
                  ? "invitation-sent"
                  : pullRequest.status === PullRequestStatus.CLOSED
                    ? "deactivated"
                    : "deactivated"
              }
            />
            {llmAnalysis && (
              <span className="text-xs text-blue-500 flex items-center">
                <AlertCircle size={12} className="mr-1" />
                LLM Analysis Available
              </span>
            )}
          </div>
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
                      llmAnalysis.llmMetrics.find((m) => m.metric === "bugs")
                        ?.value || "0"
                    }
                    good={
                      llmAnalysis.llmMetrics.find((m) => m.metric === "bugs")
                        ?.bestValue || false
                    }
                  />
                  <MetricCard
                    icon={<FileCode size={16} />}
                    label="Code Smells"
                    value={
                      llmAnalysis.llmMetrics.find(
                        (m) => m.metric === "code_smells"
                      )?.value || "0"
                    }
                    good={
                      llmAnalysis.llmMetrics.find(
                        (m) => m.metric === "code_smells"
                      )?.bestValue || false
                    }
                  />
                  <MetricCard
                    icon={<Shield size={16} />}
                    label="Security Rating"
                    value={
                      llmAnalysis.llmMetrics.find(
                        (m) => m.metric === "security_rating"
                      )?.value || "0"
                    }
                    good={
                      llmAnalysis.llmMetrics.find(
                        (m) => m.metric === "security_rating"
                      )?.bestValue || false
                    }
                  />
                  <MetricCard
                    icon={<Wrench size={16} />}
                    label="Maintainability"
                    value={
                      llmAnalysis.llmMetrics.find(
                        (m) => m.metric === "maintainability_rating"
                      )?.value || "0"
                    }
                    good={
                      llmAnalysis.llmMetrics.find(
                        (m) => m.metric === "maintainability_rating"
                      )?.bestValue || false
                    }
                  />
                  <MetricCard
                    icon={<CheckSquare size={16} />}
                    label="Review Effort"
                    value={`${llmAnalysis.llmSummary.estimatedEffortToReview} hrs`}
                    good={llmAnalysis.llmSummary.estimatedEffortToReview < 4}
                  />
                  <MetricCard
                    icon={<AlertCircle size={16} />}
                    label="Security Concerns"
                    value={llmAnalysis.llmSummary.securityConcerns}
                    good={llmAnalysis.llmSummary.securityConcerns === "No"}
                  />
                </div>
              </div>

              {llmAnalysis.llmSummary.keyIssuesToReview.length > 0 && (
                <div>
                  <h4 className="text-sm font-medium mb-2">
                    Key Issues to Review
                  </h4>
                  <div className="space-y-3">
                    {llmAnalysis.llmSummary.keyIssuesToReview.map(
                      (issue, index) => (
                        <div
                          key={index}
                          className="p-3 bg-white border rounded-md hover:border-blue-200 transition-colors"
                        >
                          <div className="flex justify-between flex-wrap gap-1">
                            <h5 className="font-medium text-sm text-primary-dark">
                              {issue.issueHeader}
                            </h5>
                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                                    {issue.relevantFile.split("/").pop()} (L
                                    {issue.startLine}-{issue.endLine})
                                  </span>
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>{issue.relevantFile}</p>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          </div>
                          <p className="text-sm mt-1">{issue.issueContent}</p>
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}
              {llmAnalysis.overallSummary && (
                <div>
                  <h4 className="text-sm font-medium mb-2">Overall Summary</h4>
                  <p className="text-sm bg-white p-3 rounded-md">
                    <Markdown>{llmAnalysis.overallSummary}</Markdown>
                  </p>
                </div>
              )}
              {llmAnalysis.llmDetailedFindings && (
                <div>
                  <h4 className="text-sm font-medium mb-2">
                    Detailed Findings
                  </h4>
                  <p className="text-sm bg-white p-3 rounded-md">
                    <Markdown>{llmAnalysis.llmDetailedFindings}</Markdown>
                  </p>
                </div>
              )}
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

export default PullRequestCard;
