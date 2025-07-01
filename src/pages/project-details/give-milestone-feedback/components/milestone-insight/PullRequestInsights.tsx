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
import { GitPullRequest } from "lucide-react";
import GenericSpinner from "@/components/common/spinners/GenericSpinner";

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

  return (
    <AccordionItem value="pull-requests" className="border-grey-border">
      <AccordionTrigger className="hover:no-underline text-grey">
        <div className="flex items-center gap-2">
          <GitPullRequest className="w-4 h-4" />
          Pull Requests
          {!isLoading && pullRequests.length > 0 && (
            <span className="ml-2 text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
              {pullRequests.length} PR{pullRequests.length !== 1 ? "s" : ""}
            </span>
          )}
        </div>
      </AccordionTrigger>
      <AccordionContent>
        <div className="space-y-4">
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <GenericSpinner className="size-4" />
            </div>
          ) : pullRequests.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-sm text-gray-500">No pull requests found</p>
              <p className="text-xs text-gray-400 mt-1">
                Try adjusting your date range or talent selection
              </p>
            </div>
          ) : (
            <ul className="space-y-2">
              {pullRequests.map((pullRequestInsight) => (
                <PullRequestInsightCard
                  key={pullRequestInsight.id}
                  pullRequestInsight={pullRequestInsight}
                />
              ))}
            </ul>
          )}
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}
