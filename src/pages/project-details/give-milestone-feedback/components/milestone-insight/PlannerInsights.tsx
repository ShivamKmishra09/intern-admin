import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getTalentPlannerInsightsService } from "@/services/project-service";
import {
  dateToEpoch,
  epochFromDateString,
  formatEpochToHumanReadable,
} from "@/utils/date-utils";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { TalentPlannerInsights } from "@/constraints/types/milestone-insights-types";
import { isEmpty } from "lodash";
import { DateTime } from "luxon";
import classNames from "classnames";
import { CheckCircle, Clock, AlertCircle } from "lucide-react";
import GenericSpinner from "@/components/common/spinners/GenericSpinner";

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
    TalentPlannerInsights[]
  >([]);
  const [isLoading, setIsLoading] = useState(false);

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

      setIsLoading(true);
      try {
        const data = await getTalentPlannerInsightsService(
          projectId,
          milestoneId,
          selectedTalent,
          dateToEpoch(startDate),
          dateToEpoch(endDate)
        );
        setPlannerInsights(data);
      } catch (error) {
        console.error("Failed to fetch planner insights:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPlannerInsights();
  }, [projectId, milestoneId, selectedTalent, startDate, endDate]);

  const getStatusIcon = (isCompleted: boolean, isOverdue: boolean) => {
    if (isCompleted) return <CheckCircle className="w-4 h-4 text-green-600" />;
    if (isOverdue) return <AlertCircle className="w-4 h-4 text-red-600" />;
    return <Clock className="w-4 h-4 text-blue-600" />;
  };

  const getProgressColor = (isCompleted: boolean, isOverdue: boolean) => {
    if (isCompleted) return "bg-green-500";
    if (isOverdue) return "bg-red-500";
    return "bg-blue-500";
  };

  return (
    <AccordionItem value="planner-insights" className="border-grey-border">
      <AccordionTrigger className="hover:no-underline text-grey">
        <div className="flex items-center gap-2">
          <CheckCircle className="w-4 h-4" />
          Planner Insights
          {!isLoading && plannerInsights.length > 0 && (
            <span className="ml-2 text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
              {plannerInsights.length} task
              {plannerInsights.length !== 1 ? "s" : ""}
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
          ) : plannerInsights.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-sm text-gray-500">No planner insights found</p>
              <p className="text-xs text-gray-400 mt-1">
                Try adjusting your date range or talent selection
              </p>
            </div>
          ) : (
            plannerInsights.map((insight) => {
              const isCompleted = !isEmpty(insight.completedDateTime);
              const isOverdue =
                !isCompleted &&
                DateTime.fromISO(insight.dueDateTime) < DateTime.now();
              const isLateCompletion =
                isCompleted &&
                DateTime.fromISO(insight.completedDateTime) >
                  DateTime.fromISO(insight.dueDateTime);

              return (
                <div
                  key={insight.plannerId}
                  className={classNames(
                    "bg-white border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow duration-200",
                    {
                      "border-green-200 bg-green-50/50": isCompleted,
                      "border-red-200 bg-red-50/50": isOverdue,
                      "border-gray-200 hover:border-gray-300":
                        !isCompleted && !isOverdue,
                    }
                  )}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3 flex-1">
                      {getStatusIcon(isCompleted, isOverdue)}
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-gray-900 line-clamp-2 leading-tight">
                          {insight.taskTitle}
                        </h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span
                            className={classNames(
                              "text-xs px-2 py-1 rounded-full",
                              {
                                "bg-green-100 text-green-700": isCompleted,
                                "bg-red-100 text-red-700": isOverdue,
                                "bg-blue-100 text-blue-700":
                                  !isCompleted && !isOverdue,
                              }
                            )}
                          >
                            {isCompleted
                              ? "Completed"
                              : isOverdue
                                ? "Overdue"
                                : "In Progress"}
                          </span>
                          {isLateCompletion && (
                            <span className="text-xs text-orange-600 bg-orange-100 px-2 py-1 rounded-full">
                              Late
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 mb-3">
                    {insight.dueDateTime && (
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <span>
                          Due:{" "}
                          {formatEpochToHumanReadable(
                            epochFromDateString(insight.dueDateTime)
                          )}
                        </span>
                      </div>
                    )}

                    {insight.completedDateTime && (
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>
                          Completed:{" "}
                          {formatEpochToHumanReadable(
                            epochFromDateString(insight.completedDateTime)
                          )}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>Progress</span>
                      <span>{insight.taskPercentComplete}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                      <div
                        className={classNames(
                          "h-full rounded-full transition-all duration-500 ease-out",
                          getProgressColor(isCompleted, isOverdue)
                        )}
                        style={{ width: `${insight.taskPercentComplete}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}
