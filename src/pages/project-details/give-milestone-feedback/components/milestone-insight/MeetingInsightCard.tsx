import TextButton from "@/components/common/buttons/TextButton";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { MeetingInsights } from "@/constraints/types/milestone-insights-types";
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react";
import { useState } from "react";

const getSummaryPreview = (summary: string, maxLength: number = 150) => {
  if (summary.length <= maxLength) return summary;
  return summary.substring(0, maxLength) + "...";
};

interface MeetingInsightCardProps {
  insight: MeetingInsights;
}

const MeetingInsightCard = ({ insight }: MeetingInsightCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const isLong = insight.summary.length > 150;
  const displaySummary =
    isExpanded || !isLong
      ? insight.summary
      : getSummaryPreview(insight.summary, 150);

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <li className="bg-gray-50 rounded px-3 py-2">
            <div className="prose prose-sm text-gray-700 mt-2">
              <div className="whitespace-pre-wrap">{displaySummary}</div>
              {isLong && (
                <TextButton
                  icon={
                    isExpanded ? (
                      <ChevronUpIcon className="w-4 h-4" />
                    ) : (
                      <ChevronDownIcon className="w-4 h-4" />
                    )
                  }
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="text-blue-600 mt-2 cursor-pointer flex items-center gap-1"
                  text={isExpanded ? "See less" : "See more"}
                />
              )}
            </div>
          </li>
        </TooltipTrigger>

        <TooltipContent>
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-gray-800">{insight.title}</div>
            </div>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default MeetingInsightCard;
