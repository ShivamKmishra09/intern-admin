import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import PullRequestInsightCard from "./PullRequestInsightCard";
import { PullRequestInsights as PullRequestInsightsType } from "@/constraints/types/milestone-insights-types";

export default function PullRequestInsights({
  pullRequests,
}: {
  pullRequests: PullRequestInsightsType[];
}) {
  return (
    <AccordionItem value="pull-requests">
      <AccordionTrigger className="hover:no-underline">
        Pull Requests
      </AccordionTrigger>
      <AccordionContent>
        <ul className="space-y-2">
          {pullRequests.length === 0 && (
            <p className="text-sm text-gray-500">No pull requests found</p>
          )}
          {pullRequests.map((pullRequestInsight) => (
            <PullRequestInsightCard
              key={pullRequestInsight.id}
              pullRequestInsight={pullRequestInsight}
            />
          ))}
        </ul>
      </AccordionContent>
    </AccordionItem>
  );
}
