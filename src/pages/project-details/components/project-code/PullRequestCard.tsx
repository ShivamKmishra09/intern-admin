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
  AlertCircle,
  ExternalLink,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { PullRequest } from "@/constraints/types/project-types";
import GenericAvatar from "@/components/common/avatars/GenericAvatar";
import { PullRequestStatus } from "@/constraints/enums/core-enums";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import "github-markdown-css/github-markdown-light.css"; // Use the light theme CSS
import {
  LLM_METRICS_MAPPING,
  SONAR_METRICS_MAPPING,
} from "@/static/constants/metrics-info-mapping";
import { FeatherIcon, IconName } from "@/components/common/icons/FeatherIcon";
import { isEmpty } from "lodash";
import ExpandableText from "@/components/common/cards/ExpandableText";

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
              <span className="text-xs text-primary flex items-center">
                <AlertCircle size={12} className="mr-1" />
                Analysis Available
              </span>
            )}
          </div>
        </div>
      </CardHeader>

      {llmAnalysis && (
        <CardContent>
          {/* Sonar Metrics Section */}
          {!isEmpty(llmAnalysis.sonarMetrics) && (
            <div className="mb-6">
              <h4 className="text-sm font-semibold mb-2 flex items-center gap-2 text-primary">
                <FeatherIcon name="Shield" size={16} className="text-primary" />
                Sonar Metrics
              </h4>
              <div className="flex flex-wrap gap-3">
                {llmAnalysis.sonarMetrics?.map((metric) => {
                  const metricInfo =
                    SONAR_METRICS_MAPPING[
                      metric.metric as keyof typeof SONAR_METRICS_MAPPING
                    ];
                  if (!metricInfo) return null;
                  // Use a pill style for sonar metrics for quick scanning
                  return (
                    <div
                      key={metric.metric}
                      className={`flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-medium
                        ${
                          metric.bestValue
                            ? "bg-green-50 border-green-200 text-green-700"
                            : metric.bestValue === undefined
                              ? "bg-gray-50 border-gray-200 text-gray-700"
                              : "bg-red-50 border-red-200 text-red-700"
                        }
                      `}
                    >
                      <FeatherIcon
                        size={14}
                        name={metricInfo.icon as IconName}
                        className={
                          metric.bestValue
                            ? "text-green-500"
                            : metric.bestValue === undefined
                              ? "text-gray-500"
                              : "text-red-500"
                        }
                      />
                      <span>{metricInfo.label}:</span>
                      <span className="font-semibold">{metric.value}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {(!isEmpty(llmAnalysis.llmMetrics) ||
            !isEmpty(llmAnalysis.llmSummary)) && (
            <>
              {/* LLM Analysis Button */}
              <Button
                variant="ghost"
                className={`w-full justify-between mb-2 hover:bg-gray-100 cursor-pointer ${expanded ? "text-primary bg-primary-light/40" : "text-gray-500"}`}
                onClick={() => setExpanded(!expanded)}
              >
                <span className="flex items-center gap-2">
                  <AlertCircle size={16} />
                  LLM Analysis
                </span>
                <span>
                  {expanded ? (
                    <ChevronUp size={16} />
                  ) : (
                    <ChevronDown size={16} />
                  )}
                </span>
              </Button>

              {/* LLM Metrics Section */}
              {expanded && (
                <div className="space-y-4 mt-2 p-4 bg-primary-light/40 rounded-md animate-in fade-in-50 duration-300 border border-primary-light">
                  <div>
                    <h4 className="text-sm font-semibold mb-2 flex items-center gap-2 text-primary">
                      <FeatherIcon
                        name="Award"
                        size={16}
                        className="text-primary"
                      />
                      Code Quality Metrics (LLM)
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {llmAnalysis.llmMetrics.map((metric) => {
                        const metricInfo =
                          LLM_METRICS_MAPPING[
                            metric.metric as keyof typeof LLM_METRICS_MAPPING
                          ];
                        if (!metricInfo) return null;
                        // Use MetricCard for LLM metrics for more detail
                        return (
                          <MetricCard
                            key={metric.metric}
                            icon={
                              <FeatherIcon
                                size={16}
                                name={metricInfo.icon as IconName}
                              />
                            }
                            label={metricInfo.label}
                            value={metric.value}
                            good={metric.bestValue || false}
                            description={metric.justification}
                          />
                        );
                      })}
                    </div>
                  </div>

                  {llmAnalysis.llmSummary && (
                    <div className="pt-4">
                      <div className="p-4 rounded-md markdown-body bg-white border border-gray-100">
                        <Markdown remarkPlugins={[remarkGfm]}>
                          {llmAnalysis.llmSummary}
                        </Markdown>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </>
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
  description?: string;
}> = ({ icon, label, value, good, description }) => {
  return (
    <div
      className={`${description ? "px-4 py-6" : "p-3"} rounded-md border flex items-center gap-2 transition-colors hover:border-gray-300 ${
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
        {description && (
          <ExpandableText
            readMoreClassName="text-xs"
            charLimit={90}
            className="text-xs text-gray-500"
          >
            {description}
          </ExpandableText>
        )}
      </div>
    </div>
  );
};

export default PullRequestCard;
