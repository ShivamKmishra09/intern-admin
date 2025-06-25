import MarkdownCard from "@/components/common/cards/MarkdownCard";
import { PullRequestInsights } from "@/constraints/types/milestone-insights-types";
import { getSonarqubeGradeColor } from "@/static/content/grade-content";

interface PullRequestInsightCardProps {
  pullRequestInsight: PullRequestInsights;
}

const PullRequestInsightCard = ({
  pullRequestInsight,
}: PullRequestInsightCardProps) => {
  return (
    <li className="bg-gray-50 rounded px-3 py-2">
      <div className="flex items-center justify-between">
        <div>
          <div className="font-medium text-gray-800">
            {pullRequestInsight.title}
          </div>
          <div className="text-xs text-gray-500">
            Score:{" "}
            <span className="font-semibold">
              {pullRequestInsight.llmAnalysis.overallScore}/100
            </span>
          </div>
        </div>
        <span
          className={`ml-2 px-2 py-1 rounded text-xs font-bold ${getSonarqubeGradeColor(pullRequestInsight.sonarAnalysis.overallRatingGrade)}`}
        >
          {pullRequestInsight.sonarAnalysis.overallRatingGrade}
        </span>
      </div>
      {/* PR Summary Toggle */}
      <details className="mt-2">
        <summary className="cursor-pointer text-sm text-blue-600 hover:underline select-none">
          Show Summary
        </summary>
        <div className="prose prose-sm text-gray-700 mt-2">
          <MarkdownCard
            markdown={pullRequestInsight.llmAnalysis.llmSummary}
            seeMore={true}
          />
        </div>
      </details>
    </li>
  );
};

export default PullRequestInsightCard;
