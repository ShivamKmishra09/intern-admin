import ExpandableText from "@/components/common/cards/ExpandableText";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { MeetingInsights } from "@/constraints/types/milestone-insights-types";
import {
  epochFromDateString,
  formatEpochToHumanReadable,
} from "@/utils/date-utils";
import { Calendar, Clock } from "lucide-react";

interface MeetingInsightCardProps {
  insight: MeetingInsights;
}

const MeetingInsightCard = ({ insight }: MeetingInsightCardProps) => {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <li className="bg-gray-50 rounded px-3 py-2">
            <div className="flex items-center gap-2">
              <span className="flex items-center">
                <Calendar size={14} className="mr-1" />
                {formatEpochToHumanReadable(
                  epochFromDateString(insight.startTime)
                )}
              </span>
              <span>•</span>
              <span className="flex items-center">
                <Clock size={14} className="mr-1" />
                {formatEpochToHumanReadable(
                  epochFromDateString(insight.startTime),
                  {
                    includeDate: false,
                    includeTime: true,
                  }
                )}{" "}
                -{" "}
                {formatEpochToHumanReadable(
                  epochFromDateString(insight.endTime),
                  {
                    includeDate: false,
                    includeTime: true,
                  }
                )}
              </span>
            </div>
            <div className="prose prose-sm text-gray-700 mt-2">
              <ExpandableText charLimit={150} className="whitespace-pre-wrap">
                {insight.summary}
              </ExpandableText>
            </div>
          </li>
        </TooltipTrigger>

        <TooltipContent>
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">{insight.title}</div>
            </div>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default MeetingInsightCard;
