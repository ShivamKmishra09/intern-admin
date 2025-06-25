import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import PullRequestInsightCard from "./PullRequestInsightCard";
import { PullRequestInsights as PullRequestInsightsType } from "@/constraints/types/milestone-insights-types";
import { useEffect, useState } from "react";
import { getPullRequestInsightsService } from "@/services/project-service";
import { dateToEpoch } from "@/utils/date-utils";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";
import PullRequestInsightCardLoader from "./PullRequestInsightCardLoader";

export default function PullRequestInsights({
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
  const [pullRequests, setPullRequests] = useState<PullRequestInsightsType[]>(
    []
  );
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const fetchPullRequests = async () => {
      if (
        !projectId ||
        !milestoneId ||
        !selectedTalent ||
        !startDate ||
        !endDate
      )
        return;
      setIsLoading(true);
      try {
        const data = await getPullRequestInsightsService(
          projectId,
          milestoneId,
          selectedTalent,
          dateToEpoch(startDate),
          dateToEpoch(endDate)
        );
        if (data) {
          setPullRequests(data);
        }
      } catch (error) {
        showToastMessage(
          ToastType.ERROR,
          "Error fetching pull request insights"
        );
      } finally {
        setIsLoading(false);
      }
    };
    fetchPullRequests();
  }, [projectId, milestoneId, selectedTalent, startDate, endDate]);

  if (isLoading) {
    return (
      <AccordionItem value="pull-requests">
        <AccordionTrigger className="hover:no-underline">
          Pull Requests
        </AccordionTrigger>
        <AccordionContent>
          <ul className="space-y-2">
            <PullRequestInsightCardLoader />
            <PullRequestInsightCardLoader />
            <PullRequestInsightCardLoader />
          </ul>
        </AccordionContent>
      </AccordionItem>
    );
  }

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
