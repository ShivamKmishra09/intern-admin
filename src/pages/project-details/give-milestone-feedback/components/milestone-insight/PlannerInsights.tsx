import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getTalentPlannerInsightsService } from "@/services/project-service";
import { dateToEpoch } from "@/utils/date-utils";

type PlannerInsightsProps = {
  selectedTalent: string;
  startDate: Date;
  endDate: Date;
};

export default function PlannerInsights({
  selectedTalent,
  startDate,
  endDate,
}: PlannerInsightsProps) {
  const { projectId, milestoneId } = useParams();
  const [plannerInsights, setPlannerInsights] = useState<
    PlannerInsightsProps[]
  >([]);

  useEffect(() => {
    const fetchPlannerInsights = async () => {
      if (
        !projectId ||
        !milestoneId ||
        !selectedTalent ||
        !startDate ||
        !endDate
      )
        return;
      const data = await getTalentPlannerInsightsService(
        projectId,
        milestoneId,
        selectedTalent,
        dateToEpoch(startDate),
        dateToEpoch(endDate)
      );
      setPlannerInsights(data);
    };
    fetchPlannerInsights();
  }, [projectId, milestoneId, selectedTalent, startDate, endDate]);

  console.log(plannerInsights);
  return <div>PlannerInsights</div>;
}
