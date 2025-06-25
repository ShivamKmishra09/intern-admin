import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MeetingInsights as MeetingInsightsType } from "@/constraints/types/milestone-insights-types";
import MeetingInsightCard from "./MeetingInsightCard";

export default function MeetingInsights({
  meetingInsights,
}: {
  meetingInsights: MeetingInsightsType[];
}) {
  return (
    <AccordionItem value="meeting-insights">
      <AccordionTrigger className="hover:no-underline">
        Meetings Insights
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
