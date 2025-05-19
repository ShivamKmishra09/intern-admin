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
} from "lucide-react";
import { Projects } from "@/constraints/types/project-types";
import { ProjectStatus } from "@/constraints/enums/core-enums";

// Map backend status to badge color and icon
const statusMeta: Record<
  ProjectStatus,
  { color: string; icon: React.ReactNode; label: string }
> = {
  [ProjectStatus.ACTIVE]: {
    color: "bg-primary-light text-primary-dark",
    icon: <Clock size={14} />,
    label: "Active",
  },
  [ProjectStatus.COMPLETED]: {
    color: "bg-green-100 text-green-800",
    icon: <CheckCircle size={14} />,
    label: "Completed",
  },
  [ProjectStatus.DRAFT]: {
    color: "bg-gray-100 text-gray-700",
    icon: <AlertCircle size={14} />,
    label: "Draft",
  },
  [ProjectStatus.OPEN]: {
    color: "bg-blue-100 text-blue-700",
    icon: <Clock size={14} />,
    label: "Open",
  },
  [ProjectStatus.ON_GOING]: {
    color: "bg-yellow-100 text-yellow-700",
    icon: <Clock size={14} />,
    label: "Ongoing",
  },
  [ProjectStatus.CLOSED]: {
    color: "bg-gray-200 text-gray-600",
    icon: <CheckCircle size={14} />,
    label: "Closed",
  },
  [ProjectStatus.TERMINATED]: {
    color: "bg-red-100 text-red-700",
    icon: <AlertCircle size={14} />,
    label: "Terminated",
  },
  [ProjectStatus.WITHDRAWN]: {
    color: "bg-orange-100 text-orange-700",
    icon: <AlertCircle size={14} />,
    label: "Withdrawn",
  },
  [ProjectStatus.TO_BE_LISTED]: {
    color: "bg-purple-100 text-purple-700",
    icon: <Clock size={14} />,
    label: "To Be Listed",
  },
  [ProjectStatus.EXPIRED]: {
    color: "bg-gray-300 text-gray-700",
    icon: <AlertCircle size={14} />,
    label: "Expired",
  },
  [ProjectStatus.IN_REVIEW]: {
    color: "bg-indigo-100 text-indigo-700",
    icon: <Clock size={14} />,
    label: "In Review",
  },
};

const formatDate = (date: number | string) => {
  if (!date) return "-";
  const d = typeof date === "number" ? new Date(date) : new Date(Number(date));
  return d.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

// Project Card Component
const ProjectCard: React.FC<{
  project: Projects;
}> = ({ project }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/projects/${project.id}`);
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
                {project.details.name}
              </h3>
            </div>
            <p className="text-sm text-gray-600 mb-3 line-clamp-2">
              {project.details.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
              <Badge
                className={`flex items-center gap-1 ${meta.color} px-2 py-1`}
                variant="outline"
              >
                {meta.icon}
                {meta.label}
              </Badge>
              {/* You can add more badges here if needed */}
            </div>
          </div>

          <div className="flex flex-col items-end gap-2 ml-4">
            <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-2 py-1 rounded-md">
              <Users size={16} className="text-blue-500" />
              <span>{project.memberCount}</span>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <CalendarIcon size={16} className="text-gray-500" />
            <div>
              <p className="text-xs text-gray-500">Created</p>
              <p className="text-sm font-medium">
                {formatDate(project.createdAt)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <RefreshCw size={16} className="text-gray-500" />
            <div>
              <p className="text-xs text-gray-500">Updated</p>
              <p className="text-sm font-medium">
                {formatDate(project.updatedAt)}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProjectCard;
