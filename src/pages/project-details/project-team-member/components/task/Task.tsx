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
import { mockTalentData } from "@/mocks/project-mocks";
import TaskCard from "./TaskCard";

const Task = () => {
  // Task stats
  const totalTasks = mockTalentData.tasks.length;
  const completedTasks = mockTalentData.tasks.filter(
    (t) => t.taskPercentComplete === 100
  ).length;
  const avgTaskCompletion = totalTasks
    ? Math.round(
        mockTalentData.tasks.reduce(
          (acc, t) => acc + t.taskPercentComplete,
          0
        ) / totalTasks
      )
    : 0;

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
              Avg: <span className="font-bold">{avgTaskCompletion}%</span>
            </span>
          </span>
        </div>
      </AccordionTrigger>
      <AccordionContent className="px-4 pb-4">
        <div className="space-y-4">{mockTalentData.tasks.map(TaskCard)}</div>
      </AccordionContent>
    </AccordionItem>
  );
};

export default Task;
