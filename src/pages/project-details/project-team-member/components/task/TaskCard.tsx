import { ProjectTask } from "@/constraints/types/project-details-types";
import { Badge } from "@/components/ui/badge";
import { CheckCircle } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import {
  formatEpochToHumanReadable,
  epochFromDateString,
} from "@/utils/date-utils";

interface TaskCardProps {
  task: ProjectTask;
}

const TaskCard: React.FC<TaskCardProps> = ({ task }) => {
  const completedDate = task.completedDateTime
    ? formatEpochToHumanReadable(epochFromDateString(task.completedDateTime))
    : null;
  const dueDate = task.dueDateTime
    ? formatEpochToHumanReadable(epochFromDateString(task.dueDateTime))
    : null;

  return (
    <div
      key={task.id}
      className="flex flex-col md:flex-row md:items-center justify-between p-3 bg-gray-50 rounded-lg gap-2"
    >
      <div className="flex-1">
        <p className="font-semibold mb-1">{task.taskTitle}</p>
        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
          <span>Created: {formatEpochToHumanReadable(task.createdAt)}</span>
          {dueDate && <span>Due: {dueDate}</span>}
          {completedDate && <span>Completed: {completedDate}</span>}
        </div>
      </div>
      <div className="flex flex-col items-end min-w-[120px]">
        {task.taskPercentComplete === 100 ? (
          <Badge className="bg-green-100 text-green-800">
            <CheckCircle className="w-3 h-3 mr-1" />
            Completed
          </Badge>
        ) : (
          <>
            <span className="text-xs text-gray-500 mb-1">
              {task.taskPercentComplete}% complete
            </span>
            <Progress value={task.taskPercentComplete} className="h-2 w-24" />
          </>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
