import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MeetingInsights as MeetingInsightsType } from "@/constraints/types/milestone-insights-types";
import MeetingInsightCard from "./MeetingInsightCard";
import { useEffect, useState } from "react";
import { getProjectMeetingInsightsService } from "@/services/project-service";
import { dateToEpoch } from "@/utils/date-utils";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";
import MeetingInsightCardLoader from "./MeetingInsightCardLoader";
import { Calendar } from "lucide-react";

export default function MeetingInsights({
  projectId,
  milestoneId,
  selectedTalent,
  startDate,
  endDate,
}: {
  projectId: string;
  milestoneId: string;
  selectedTalent: string;
  startDate: Date;
  endDate: Date;
}) {
  const [meetingInsights, setMeetingInsights] = useState<MeetingInsightsType[]>(
    []
  );
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const fetchMeetingInsights = async () => {
      if (!projectId || !selectedTalent || !startDate || !endDate) return;
      setIsLoading(true);
      try {
        const data = await getProjectMeetingInsightsService(
          projectId,
          milestoneId,
          selectedTalent,
          dateToEpoch(startDate),
          dateToEpoch(endDate)
        );
        if (data) {
          setMeetingInsights(data);
        }
      } catch (error) {
        showToastMessage(ToastType.ERROR, "Error fetching meeting insights");
      } finally {
        setIsLoading(false);
      }
    };
    fetchMeetingInsights();
  }, [projectId, selectedTalent, startDate, endDate]);

  if (isLoading) {
    return (
      <AccordionItem value="meeting-insights" className="border-grey-border">
        <AccordionTrigger className="hover:no-underline text-grey">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Meetings Insights
          </div>
        </AccordionTrigger>
        <AccordionContent>
          <ul className="space-y-2">
            <MeetingInsightCardLoader />
            <MeetingInsightCardLoader />
            <MeetingInsightCardLoader />
          </ul>
        </AccordionContent>
      </AccordionItem>
    );
  }

  return (
    <AccordionItem value="meeting-insights" className="border-b-grey-border">
      <AccordionTrigger className="hover:no-underline text-grey">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          Meetings Insights
          {meetingInsights.length > 0 && (
            <span className="ml-2 text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
              {meetingInsights.length} meeting
              {meetingInsights.length !== 1 ? "s" : ""}
            </span>
          )}
        </div>
      </AccordionTrigger>
      <AccordionContent>
        {/* <div className="flex items-center gap-4 mb-2">
        <span className="text-sm text-gray-600">
          Avg. Participation:
        </span>
        <span className="font-bold text-gray-900">
          {meetingInsights.avgParticipation}%
        </span>
      </div> */}
        {/* <div className="flex items-center gap-2 mb-2">
        <span className="text-sm text-gray-600">User Sentiment:</span>
        <span className="flex items-center gap-1 font-bold">
          {sentimentIcon[meetingInsights.sentiment]}
          {meetingInsights.sentiment.charAt(0).toUpperCase() +
            meetingInsights.sentiment.slice(1)}
        </span>
      </div> */}
        <ul className="space-y-2">
          {meetingInsights.length === 0 && (
            <p className="text-sm text-gray-500">No meeting insights found</p>
          )}
          {meetingInsights.map((insight) => {
            return <MeetingInsightCard key={insight.id} insight={insight} />;
          })}
        </ul>
      </AccordionContent>
    </AccordionItem>
  );
}
