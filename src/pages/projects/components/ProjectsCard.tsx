import React from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Clock,
  CheckCircle,
  AlertCircle,
  Github,
  Users,
  Calendar,
  Bookmark,
  BookmarkCheck,
  GitPullRequest,
  Calendar as CalendarIcon,
  RefreshCw,
} from "lucide-react";

// Types
interface Project {
  id: string;
  name: string;
  description: string;
  primaryStatus: string;
  secondaryStatus: string;
  currentMilestone?: number;
  totalMilestones: number;
  githubRepo: string;
  openPRs: number;
  closedPRs: number;
  teamSize: number;
  createdAt: string;
  updatedAt: string;
  isFavorite?: boolean;
}

// Project Card Component
const ProjectCard: React.FC<{
  project: Project;
  onToggleFavorite: (id: string) => void;
}> = ({ project, onToggleFavorite }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/projects/${project.id}`);
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite(project.id);
  };

  const statusColors = {
    Active: "bg-primary-light text-primary-dark",
    Completed: "bg-green-100 text-green-800",
    "On Hold": "bg-amber-100 text-amber-800",
    Milestone: "bg-purple-100 text-purple-800",
  };

  const priorityColors = {
    "Sign NDA": "bg-red-50 text-red-700 border-red-200",
    Milestone: "bg-amber-50 text-amber-700 border-amber-200",
    "Sign Requested": "bg-green-50 text-green-700 border-green-200",
  };

  // Format dates in a more readable way
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays <= 1) {
      return "Today";
    } else if (diffDays <= 2) {
      return "Yesterday";
    } else if (diffDays <= 7) {
      return `${diffDays} days ago`;
    } else {
      return date.toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    }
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
              <TooltipProvider>
                <Tooltip delayDuration={300}>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="p-0 h-auto hover:bg-transparent"
                      onClick={handleFavoriteClick}
                      aria-label={
                        project.isFavorite
                          ? "Remove from favorites"
                          : "Add to favorites"
                      }
                    >
                      {project.isFavorite ? (
                        <BookmarkCheck
                          size={18}
                          className="text-blue-500 hover:text-blue-600"
                        />
                      ) : (
                        <Bookmark
                          size={18}
                          className="text-gray-400 hover:text-blue-500"
                        />
                      )}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="top">
                    {project.isFavorite
                      ? "Remove from favorites"
                      : "Add to favorites"}
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <p className="text-sm text-gray-600 mb-3 line-clamp-2">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
              <Badge
                className={`flex items-center gap-1 ${statusColors[project.primaryStatus as keyof typeof statusColors]} px-2 py-1`}
                variant="outline"
              >
                {project.primaryStatus === "Active" && <Clock size={14} />}
                {project.primaryStatus === "Completed" && (
                  <CheckCircle size={14} />
                )}
                {project.primaryStatus === "On Hold" && (
                  <AlertCircle size={14} />
                )}
                {project.primaryStatus}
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
                    <span>{project.teamSize}</span>
                  </div>
                </TooltipTrigger>
                <TooltipContent side="left">
                  {project.teamSize} team members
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
