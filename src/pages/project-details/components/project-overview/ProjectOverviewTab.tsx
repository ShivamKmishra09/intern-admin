import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Clock,
  CheckCircle,
  AlertCircle,
  Flag,
  Github,
  Users,
  Calendar,
  ExternalLink,
  GitPullRequest,
} from "lucide-react";
import { ProjectDetailItem } from "@/constraints/types/project-types";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import MilestoneItem from "./MileStoneItems";
import { useProjectStore } from "@/stores/project-store";
import { ProjectOverviewLoader } from "./ProjectOverviewLoader";
import { MilestoneStatus } from "@/constraints/enums/core-enums";
import ExpandableText from "@/components/common/cards/ExpandableText";
const ProjectOverviewTab: React.FC<{ project: ProjectDetailItem }> = (
  {
    // project,
  }
) => {
  // Calculate overall project completion percentage
  const project = useProjectStore((state) => state.project);
  const isLoading = useProjectStore((state) => state.isLoading);
  const totalMilestones = project.milestones?.length || 0;
  const completedMilestones =
    project.milestones?.filter((m) => m.status === MilestoneStatus.COMPLETED)
      .length || 0;
  const projectProgress =
    totalMilestones > 0
      ? Math.round((completedMilestones / totalMilestones) * 100)
      : 0;

  if (isLoading || !project) {
    return <ProjectOverviewLoader />;
  }
  return (
    <div className="space-y-6">
      <Card className="bg-white border-none">
        <CardHeader className="pb-2">
          <div className="flex justify-between items-start">
            <div>
              <CardTitle>Project Summary</CardTitle>
              <CardDescription>
                Key information about the project
              </CardDescription>
            </div>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Badge
                    variant={
                      project.primaryStatus === "Active"
                        ? "default"
                        : project.primaryStatus === "Completed"
                          ? "secondary"
                          : project.primaryStatus === "On Hold"
                            ? "destructive"
                            : "outline"
                    }
                    className="flex items-center gap-1 px-3 py-1.5 text-sm"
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
                </TooltipTrigger>
                <TooltipContent>
                  <p>Current project status</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Description
              </h3>
              <ExpandableText className="text-gray-900">
                {project.description}
              </ExpandableText>

              <div className="mt-4">
                <h3 className="text-sm font-medium text-gray-500 mb-1">
                  Project Progress
                </h3>
                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="flex items-center">
                      <CheckCircle size={16} className="mr-2 text-gray-500" />
                      {completedMilestones} of {totalMilestones} milestones
                      completed
                    </span>
                    <span className="font-medium">{projectProgress}%</span>
                  </div>
                  <Progress value={projectProgress} className="h-2" />
                </div>
              </div>

              <div className="mt-4">
                {project.secondaryStatus && (
                  <>
                    <h3 className="text-sm font-medium text-gray-500 mb-1">
                      Status Details
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Badge
                              variant="outline"
                              className="flex items-center gap-1"
                            >
                              <Flag size={14} />
                              {project.secondaryStatus}
                            </Badge>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Secondary status indicator</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>

                      {project.primaryStatus === "Ongoing" && (
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Badge
                                variant="secondary"
                                className="flex items-center gap-1"
                              >
                                Milestone {project.completedMilestone} of{" "}
                                {project.totalMilestones}
                              </Badge>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Current milestone progress</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      )}
                    </div>
                  </>
                )}
              </div>

              {project.github && project.github.repoUrl && (
                <div className="mt-4">
                  <h3 className="text-sm font-medium text-gray-500 mb-1">
                    GitHub Repository
                  </h3>
                  <a
                    href={`https://${project.github.repoUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline flex items-center gap-1 group"
                  >
                    <Github size={16} />
                    <span>{project.github.repoUrl}</span>
                    <ExternalLink
                      size={14}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </a>
                </div>
              )}
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Team Size
              </h3>
              <div className="flex items-center gap-2">
                <Users size={16} className="text-gray-500" />
                <p className="text-gray-900">{project.teamSize} members</p>
              </div>
              {project.pullRequestCount && (
                <>
                  <div className="mt-4">
                    <h3 className="text-sm font-medium text-gray-500 mb-1">
                      Pull Requests
                    </h3>
                    <div className="flex items-center gap-2">
                      <GitPullRequest size={16} className="text-gray-500" />
                      <p className="text-gray-900">
                        <span className="font-medium text-primary">
                          {project.pullRequestCount.open}
                        </span>{" "}
                        open /
                        <span className="font-medium text-success ml-1">
                          {project.pullRequestCount.closed}
                        </span>{" "}
                        closed PRs
                      </p>
                    </div>
                  </div>
                </>
              )}
              <div className="mt-4">
                <h3 className="text-sm font-medium text-gray-500 mb-1">
                  Timeline
                </h3>
                <div className="space-y-2">
                  {project.createdAt && (
                    <div className="flex items-center gap-2">
                      <Calendar size={16} className="text-gray-500" />
                      <p className="text-gray-900">
                        Created:{" "}
                        <span className="font-medium">
                          {new Date(project.createdAt).toLocaleDateString(
                            undefined,
                            {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            }
                          )}
                        </span>
                      </p>
                    </div>
                  )}
                  {project.updatedAt && (
                    <div className="flex items-center gap-2">
                      <Clock size={16} className="text-gray-500" />
                      <p className="text-gray-900">
                        Last Updated:{" "}
                        <span className="font-medium">
                          {new Date(project.updatedAt).toLocaleDateString(
                            undefined,
                            {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            }
                          )}
                        </span>
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white border-none">
        <CardHeader className="pb-2">
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Milestones Progress</CardTitle>
              <CardDescription>
                Track the progress of project milestones
              </CardDescription>
            </div>
            <Badge variant="outline" className="flex items-center gap-1">
              {completedMilestones} / {totalMilestones} completed
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {project.milestones?.map((milestone, index) => (
              <MilestoneItem
                key={milestone.id}
                milestone={milestone}
                index={index}
                totalMilestones={project.milestones?.length || 0}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProjectOverviewTab;
