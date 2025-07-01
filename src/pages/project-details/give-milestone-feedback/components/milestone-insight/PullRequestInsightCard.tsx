import MarkdownCard from "@/components/common/cards/MarkdownCard";
import { PullRequestInsights } from "@/constraints/types/milestone-insights-types";
import { getSonarqubeGradeColor } from "@/static/content/grade-content";
import { ChevronDown, ChevronRight, GitPullRequest } from "lucide-react";
import { useState } from "react";

interface PullRequestInsightCardProps {
  pullRequestInsight: PullRequestInsights;
}

const PullRequestInsightCard = ({
  pullRequestInsight,
}: PullRequestInsightCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <li className="bg-white border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors duration-200 shadow-sm hover:shadow-md">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <GitPullRequest className="w-5 h-5 text-gray-500 mt-0.5 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-gray-900 text-sm leading-tight line-clamp-2">
              {pullRequestInsight.title}
            </h4>
            <div className="flex items-center gap-3 mt-2">
              <div className="flex items-center gap-1 text-xs text-gray-600">
                <span>Score:</span>
                <span className="font-semibold text-gray-900">
                  {pullRequestInsight.llmAnalysis.overallScore}/100
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <span
            className={`px-2.5 py-1 rounded-full text-xs font-semibold ${getSonarqubeGradeColor(pullRequestInsight.sonarAnalysis.overallRatingGrade)}`}
          >
            {pullRequestInsight.sonarAnalysis.overallRatingGrade}
          </span>
        </div>
      </div>

      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center gap-2 text-sm text-primary hover:text-primary-dark font-medium transition-colors duration-200"
      >
        {isExpanded ? (
          <ChevronDown className="w-4 h-4" />
        ) : (
          <ChevronRight className="w-4 h-4" />
        )}
        {isExpanded ? "Hide Summary" : "Show Summary"}
      </button>

      {isExpanded && (
        <div className="mt-3 pt-3 border-t border-gray-200">
          <div className="prose prose-sm max-w-none text-gray-700">
            <MarkdownCard
              markdown={pullRequestInsight.llmAnalysis.llmSummary}
              seeMore={true}
            />
          </div>
        </div>
      )}
    </li>
  );
};

export default PullRequestInsightCard;
