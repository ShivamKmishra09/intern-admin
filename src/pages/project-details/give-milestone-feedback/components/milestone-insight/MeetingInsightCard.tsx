import CompetencyTag from "@/components/common/badges/CompetencyBadge";
import ExpandableText from "@/components/common/cards/ExpandableText";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { MeetingInsights } from "@/constraints/types/milestone-insights-types";
import {
  MEETING_INSIGHT_COMPETENCIES,
  MEETING_INSIGHT_GOOD_THRESHOLD,
} from "@/static/constants/milestone-insight-constants";
import {
  epochFromDateString,
  formatEpochToHumanReadable,
} from "@/utils/date-utils";
import { isEmpty } from "lodash";
import { Calendar, Clock } from "lucide-react";

interface MeetingInsightCardProps {
  insight: MeetingInsights;
}

interface CompetencyWithTooltipProps {
  competency: {
    key: string;
    label: string;
    colorCode: string;
  };
  score: number;
  reason?: string;
  isPassed: boolean;
}

const CompetencyWithTooltip = ({
  competency,
  score,
  reason,
  isPassed,
}: CompetencyWithTooltipProps) => {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div>
            <CompetencyTag
              competency={{
                name: `${competency.label}: ${score}`,
                colorCode: isPassed ? competency.colorCode : "#6E6B7B",
              }}
              className="cursor-default"
            />
          </div>
        </TooltipTrigger>
        <TooltipContent className="max-w-xs">
          <div className="text-white text-sm">
            <div className="font-medium mb-1">{competency.label}</div>
            {reason && <div className="text-gray-200">{reason}</div>}
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

const MeetingInsightCard = ({ insight }: MeetingInsightCardProps) => {
  return (
    <li className="bg-gray-50 rounded-lg px-4 py-3 hover:bg-gray-100 transition-colors duration-200">
      <div className="flex items-center gap-3 mb-3">
        <span className="flex items-center text-sm text-gray-600 font-medium">
          <Calendar size={16} className="mr-2 text-gray-500" />
          {formatEpochToHumanReadable(epochFromDateString(insight.startTime))}
        </span>
        <span className="text-gray-400">•</span>
        <span className="flex items-center text-sm text-gray-600 font-medium">
          <Clock size={16} className="mr-2 text-gray-500" />
          {formatEpochToHumanReadable(epochFromDateString(insight.startTime), {
            includeDate: false,
            includeTime: true,
          })}{" "}
          -{" "}
          {formatEpochToHumanReadable(epochFromDateString(insight.endTime), {
            includeDate: false,
            includeTime: true,
          })}
        </span>
      </div>
      <div className="flex flex-wrap gap-2 mb-3">
        {/* Passed Competencies */}
        {!isEmpty(insight.scores) &&
          MEETING_INSIGHT_COMPETENCIES.filter((competency) => {
            const score = insight.scores?.[competency.key] || 0;
            return score >= MEETING_INSIGHT_GOOD_THRESHOLD;
          }).map((competency) => {
            const score = insight.scores?.[competency.key] || 0;
            const reason = insight.reasons?.[competency.key];
            return (
              <CompetencyWithTooltip
                key={competency.key}
                competency={competency}
                score={score}
                reason={reason}
                isPassed={true}
              />
            );
          })}

        {/* Failed Competencies */}
        {!isEmpty(insight.scores) &&
          MEETING_INSIGHT_COMPETENCIES.filter((competency) => {
            const score = insight.scores?.[competency.key] || 0;
            return score < MEETING_INSIGHT_GOOD_THRESHOLD;
          }).map((competency) => {
            const score = insight.scores?.[competency.key] || 0;
            const reason = insight.reasons?.[competency.key];
            return (
              <CompetencyWithTooltip
                key={competency.key}
                competency={competency}
                score={score}
                reason={reason}
                isPassed={false}
              />
            );
          })}
      </div>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="text-gray-800 leading-relaxed">
              <ExpandableText
                charLimit={150}
                className="whitespace-pre-wrap text-sm"
              >
                {insight.summary}
              </ExpandableText>
            </div>
          </TooltipTrigger>
          <TooltipContent className="max-w-xs">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-white text-sm">
                  {insight.title.split("-")[0]}
                </div>
              </div>
            </div>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </li>
  );
};

export default MeetingInsightCard;
