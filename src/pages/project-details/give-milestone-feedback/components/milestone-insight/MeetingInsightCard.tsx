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
          <li className="bg-gray-50 rounded-lg px-4 py-3 hover:bg-gray-100 transition-colors duration-200">
            <div className="flex items-center gap-3 mb-3">
              <span className="flex items-center text-sm text-gray-600 font-medium">
                <Calendar size={16} className="mr-2 text-gray-500" />
                {formatEpochToHumanReadable(
                  epochFromDateString(insight.startTime)
                )}
              </span>
              <span className="text-gray-400">•</span>
              <span className="flex items-center text-sm text-gray-600 font-medium">
                <Clock size={16} className="mr-2 text-gray-500" />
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
            <div className="text-gray-800 leading-relaxed">
              <ExpandableText
                charLimit={150}
                className="whitespace-pre-wrap text-sm"
              >
                {insight.summary}
              </ExpandableText>
            </div>
          </li>
        </TooltipTrigger>

        <TooltipContent className="max-w-xs">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold text-gray-900 text-sm">
                {insight.title.split("-")[0]}
              </div>
            </div>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default MeetingInsightCard;
