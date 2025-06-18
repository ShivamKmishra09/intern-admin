import {
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { CheckCircle, Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import TaskCard from "./TaskCard";
import {
  getProjectTaskPlannerStatsService,
  getProjectTaskPlannerService,
} from "@/services/project-service";
import { useEffect, useState } from "react";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";
import {
  ProjectTask,
  ProjectTaskPlannerMeta,
} from "@/constraints/types/project-details-types";
import PaginatedList from "@/components/common/lists/PaginatedList";
import EmptyTaskPlanner from "./EmptyTask";
import TaskCardLoader from "./TaskLoader";

interface TaskPlannerProps {
  projectId: string;
  userId: string;
}

const TaskPlanner: React.FC<TaskPlannerProps> = ({ projectId, userId }) => {
  const [totalTasks, setTotalTasks] = useState(0);
  const [completedTasks, setCompletedTasks] = useState(0);
  const [avgTaskCompletion, setAvgTaskCompletion] = useState(0);

  useEffect(() => {
    getProjectTaskPlannerStats(projectId, userId);
  }, [projectId, userId]);

  const getProjectTaskPlannerStats = async (
    projectId: string,
    userId: string
  ) => {
    try {
      const response = await getProjectTaskPlannerStatsService(
        projectId,
        userId
      );
      setTotalTasks(response[0]?.total_tasks || 0);
      setCompletedTasks(response[0]?.completed_tasks || 0);
      setAvgTaskCompletion(response[0]?.avg_percent_complete || 0);
    } catch (error: unknown) {
      showToastMessage(
        ToastType.ERROR,
        error instanceof Error
          ? error.message
          : "Failed to load project meetings."
      );
    }
  };

  const loadMoreTasks = async (page: number, pageSize: number) => {
    try {
      const metaData: ProjectTaskPlannerMeta = {
        projectId,
        userId,
        page,
        pageSize,
      };
      const { data, metadata } = await getProjectTaskPlannerService(metaData);
      return {
        data,
        metadata,
      };
    } catch (error: unknown) {
      showToastMessage(
        ToastType.ERROR,
        error instanceof Error
          ? error.message
          : "Failed to load project meetings."
      );
      return {
        data: [],
        metadata: {
          currentPage: page,
          pageSize,
          totalRecords: 0,
          hasNextPage: false,
        },
      };
    }
  };

  const loader = (
    <div className="flex flex-col gap-2">
      {[...Array(3)].map((_, idx) => (
        <TaskCardLoader key={idx} />
      ))}
    </div>
  );

  return (
    <AccordionItem
      value="task-planner"
      className="border-0 bg-white rounded-lg shadow-sm w-full"
    >
      <AccordionTrigger className="px-4 hover:no-underline flex items-start gap-4 w-full min-h-[64px] text-lg font-bold">
        <div className="flex flex-col w-full">
          <div className="flex items-center gap-2 mb-1">
            <CheckCircle className="text-green-600" size={20} />
            <span className="text-lg text-grey-heading font-bold">
              Task Planner
            </span>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Info className="w-4 h-4 text-gray-400 cursor-help" />
                </TooltipTrigger>
                <TooltipContent>
                  This section shows your attendance for project meetings,
                  including join/leave times and total duration.
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          <span className="text-sm text-gray-500 flex gap-4 mt-1 font-normal">
            <span className="font-normal">
              Tasks: <span className="font-bold">{totalTasks}</span>
            </span>
            <span className="font-normal">
              Completed: <span className="font-bold">{completedTasks}</span>
            </span>
            <span className="font-normal">
              Avg:{" "}
              <span className="font-bold">
                {Math.round(avgTaskCompletion)}%
              </span>
            </span>
          </span>
        </div>
      </AccordionTrigger>
      <AccordionContent className="px-4 pb-4">
        <PaginatedList
          renderItem={(task: ProjectTask) => <TaskCard task={task} />}
          loadMore={loadMoreTasks}
          pageSize={5}
          className="p-2"
          emptyComponent={<EmptyTaskPlanner />}
          loader={loader}
        />
      </AccordionContent>
    </AccordionItem>
  );
};

export default TaskPlanner;
