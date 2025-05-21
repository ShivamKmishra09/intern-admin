import React from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Clock,
  CheckCircle,
  AlertCircle,
  Users,
  Calendar as CalendarIcon,
  RefreshCw,
  GitPullRequest,
} from "lucide-react";
import { ProjectListItem } from "@/constraints/types/project-types";
import { ProjectPrimaryStatus } from "@/constraints/enums/core-enums";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { formatEpochToHumanReadable } from "@/utils/date-utils";
import routes from "@/routes";

// Map backend status to badge color and icon
const statusMeta: Record<
  ProjectPrimaryStatus,
  { color: string; icon: React.ReactNode; label: string }
> = {
  [ProjectPrimaryStatus.ACTIVE]: {
    color: "bg-primary-light text-primary-dark",
    icon: <Clock size={14} />,
    label: "Active",
  },
  [ProjectPrimaryStatus.COMPLETED]: {
    color: "bg-green-100 text-green-800",
    icon: <CheckCircle size={14} />,
    label: "Completed",
  },
  [ProjectPrimaryStatus.DRAFT]: {
    color: "bg-gray-100 text-gray-700",
    icon: <AlertCircle size={14} />,
    label: "Draft",
  },
  [ProjectPrimaryStatus.OPEN]: {
    color: "bg-blue-100 text-blue-700",
    icon: <Clock size={14} />,
    label: "Open",
  },
  [ProjectPrimaryStatus.ON_GOING]: {
    color: "bg-yellow-100 text-yellow-700",
    icon: <Clock size={14} />,
    label: "Ongoing",
  },
  [ProjectPrimaryStatus.CLOSED]: {
    color: "bg-gray-200 text-gray-600",
    icon: <CheckCircle size={14} />,
    label: "Closed",
  },
  [ProjectPrimaryStatus.TERMINATED]: {
    color: "bg-red-100 text-red-700",
    icon: <AlertCircle size={14} />,
    label: "Terminated",
  },
  [ProjectPrimaryStatus.WITHDRAWN]: {
    color: "bg-orange-100 text-orange-700",
    icon: <AlertCircle size={14} />,
    label: "Withdrawn",
  },
  [ProjectPrimaryStatus.TO_BE_LISTED]: {
    color: "bg-purple-100 text-purple-700",
    icon: <Clock size={14} />,
    label: "To Be Listed",
  },
  [ProjectPrimaryStatus.EXPIRED]: {
    color: "bg-gray-300 text-gray-700",
    icon: <AlertCircle size={14} />,
    label: "Expired",
  },
  [ProjectPrimaryStatus.IN_REVIEW]: {
    color: "bg-indigo-100 text-indigo-700",
    icon: <Clock size={14} />,
    label: "In Review",
  },
};

// const formatDate = (date: number | string) => {
//   if (!date) return "-";
//   const d = typeof date === "number" ? new Date(date) : new Date(Number(date));
//   return d.toLocaleDateString(undefined, {
//     month: "short",
//     day: "numeric",
//     year: "numeric",
//   });
// };

// Project Card Component
const ProjectCard: React.FC<{
  project: ProjectListItem;
}> = ({ project }) => {
  const navigate = useNavigate();

  // const statusColors = {
  //   Active: "bg-primary-light text-primary-dark",
  //   Completed: "bg-green-100 text-green-800",
  //   "On Hold": "bg-amber-100 text-amber-800",
  //   Milestone: "bg-purple-100 text-purple-800",
  // };

  const priorityColors = {
    "Sign NDA": "bg-red-50 text-red-700 border-red-200",
    Milestone: "bg-amber-50 text-amber-700 border-amber-200",
    "Sign Requested": "bg-green-50 text-green-700 border-green-200",
  };

  // Format dates in a more readable way
  // const formatDate = (dateString: number) => {
  //   const date = new Date(dateString);
  //   const now = new Date();
  //   const diffTime = Math.abs(now.getTime() - date.getTime());
  //   const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  //   if (diffDays <= 1) {
  //     return "Today";
  //   } else if (diffDays <= 2) {
  //     return "Yesterday";
  //   } else if (diffDays <= 7) {
  //     return `${diffDays} days ago`;
  //   } else {
  //     return date.toLocaleDateString(undefined, {
  //       month: "short",
  //       day: "numeric",
  //       year: "numeric",
  //     });
  //   }
  // };

  const handleClick = () => {
    navigate(routes.projects.path);
  };

  const meta = statusMeta[project.status] || {
    color: "bg-gray-100 text-gray-700",
    icon: <AlertCircle size={14} />,
    label: project.status,
  };

  return (
    <Card
      className="mb-4 bg-white shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer border border-gray-100 hover:border-primary rounded-lg overflow-hidden"
      onClick={handleClick}
    >
      <CardContent className="p-6">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-lg font-semibold text-primary">
                {project.name}
              </h3>
            </div>
            <p className="text-sm text-gray-600 mb-3 line-clamp-2">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
              <Badge
                className={`flex items-center gap-1 ${meta.color} px-2 py-1`}
                variant="outline"
              >
                {meta.icon}
                {meta.label}
              </Badge>
              {project.secondaryStatus && (
                <Badge
                  className={`border px-2 py-1 ${
                    priorityColors[
                      project.secondaryStatus as keyof typeof priorityColors
                    ]
                  }`}
                  variant="outline"
                >
                  {project.secondaryStatus}
                </Badge>
              )}

              {project.currentMilestone !== undefined && (
                <Badge
                  className="bg-purple-100 text-purple-800 px-2 py-1"
                  variant="outline"
                >
                  Milestone {project.currentMilestone}/{project.totalMilestones}
                </Badge>
              )}
            </div>
          </div>

          <div className="flex flex-col items-end gap-2 ml-4">
            <TooltipProvider>
              <Tooltip delayDuration={300}>
                <TooltipTrigger asChild>
                  <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-2 py-1 rounded-md">
                    <GitPullRequest size={16} className="text-indigo-500" />
                    <span>{project.openPRs} open</span>
                  </div>
                </TooltipTrigger>
                <TooltipContent side="left">
                  {project.openPRs} open PRs, {project.closedPRs} closed PRs
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <TooltipProvider>
              <Tooltip delayDuration={300}>
                <TooltipTrigger asChild>
                  <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-2 py-1 rounded-md">
                    <Users size={16} className="text-blue-500" />
                    <span>{project.memberCount}</span>
                  </div>
                </TooltipTrigger>
                <TooltipContent side="left">
                  {project.memberCount} team members
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>

        <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <CalendarIcon size={16} className="text-gray-500" />
            <div>
              <p className="text-xs text-gray-500">Created</p>
              <p className="text-sm font-medium">
                {formatEpochToHumanReadable(project.createdAt)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <RefreshCw size={16} className="text-gray-500" />
            <div>
              <p className="text-xs text-gray-500">Updated</p>
              <p className="text-sm font-medium">
                {formatEpochToHumanReadable(project.updatedAt)}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProjectCard;
