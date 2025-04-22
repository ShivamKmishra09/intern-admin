import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  Clock,
  CheckCircle,
  AlertCircle,
  Flag,
  Github,
  Users,
  Calendar,
  UserCheck,
  FileCheck,
  ChevronUp,
  ExternalLink,
  FileText,
  Eye,
  EyeOff,
  Info,
  ChevronDown,
  Link,
  Download,
} from "lucide-react";
import {
  Project,
  Milestone,
  MilestoneSubmission,
} from "@/constraints/types/project-types";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import GenericAvatar from "@/components/common/avatars/GenericAvatar";

// Main component
const ProjectOverviewTab: React.FC<{ project: Project }> = ({ project }) => {
  // Calculate overall project completion percentage
  const totalMilestones = project.milestones?.length || 0;
  const completedMilestones =
    project.milestones?.filter((m) => m.status === "Completed").length || 0;
  const projectProgress =
    totalMilestones > 0
      ? Math.round((completedMilestones / totalMilestones) * 100)
      : 0;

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
              <p className="text-gray-900">{project.description}</p>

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
                            Milestone {project.currentMilestone} of{" "}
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
              </div>

              <div className="mt-4">
                <h3 className="text-sm font-medium text-gray-500 mb-1">
                  GitHub Repository
                </h3>
                <a
                  href={`https://${project.githubRepo}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline flex items-center gap-1 group"
                >
                  <Github size={16} />
                  <span>{project.githubRepo}</span>
                  <ExternalLink
                    size={14}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Team Size
              </h3>
              <div className="flex items-center gap-2">
                <Users size={16} className="text-gray-500" />
                <p className="text-gray-900">{project.teamSize} members</p>
              </div>

              <div className="mt-4">
                <h3 className="text-sm font-medium text-gray-500 mb-1">
                  Pull Requests
                </h3>
                <div className="flex items-center gap-2">
                  <GitPullRequest size={16} className="text-gray-500" />
                  <p className="text-gray-900">
                    <span className="font-medium text-blue-600">
                      {project.openPRs}
                    </span>{" "}
                    open /
                    <span className="font-medium text-green-600 ml-1">
                      {project.closedPRs}
                    </span>{" "}
                    closed PRs
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <h3 className="text-sm font-medium text-gray-500 mb-1">
                  Timeline
                </h3>
                <div className="space-y-2">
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

const MilestoneItem: React.FC<{
  milestone: Milestone;
  index: number;
  totalMilestones: number;
}> = ({ milestone, index, totalMilestones }) => {
  const [expanded, setExpanded] = useState(false);
  const [showSubmissions, setShowSubmissions] = useState(false);

  // Mock data for team member completion status
  const completedMembers = milestone.completedMembers || [];
  const pendingMembers = milestone.pendingMembers || [];

  // Mock data for submissions
  const submissions = milestone.submissions || [];

  // Calculate completion percentage
  const totalMembers = completedMembers.length + pendingMembers.length;
  const completionPercentage =
    totalMembers > 0
      ? Math.round((completedMembers.length / totalMembers) * 100)
      : 0;

  // Format due date
  const formattedDueDate = new Date(milestone.dueDate).toLocaleDateString(
    undefined,
    {
      year: "numeric",
      month: "short",
      day: "numeric",
    }
  );

  // Calculate if milestone is overdue
  const isOverdue =
    milestone.status !== "Completed" &&
    new Date(milestone.dueDate) < new Date();

  // Determine card styling based on status
  const getCardStyle = () => {
    if (isOverdue) return "border-red-300 bg-red-50";
    if (milestone.status === "Completed") return "border-green-300 bg-green-50";
    if (milestone.status === "In Progress")
      return "border-orange-200 bg-orange-50";
    if (milestone.status === "In Review") return "border-blue-200 bg-blue-50";
    return "border-gray-200 bg-white";
  };

  return (
    <div
      className={`space-y-2 border rounded-lg p-4 transition-all duration-200 hover:shadow-md ${getCardStyle()}`}
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-medium text-lg flex items-center gap-2">
            {milestone.status === "Completed" && (
              <CheckCircle size={18} className="text-green-600" />
            )}
            {milestone.name}
            {isOverdue && (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Badge variant="destructive" className="text-xs">
                      Overdue
                    </Badge>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>This milestone is past its due date</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}
          </h3>
          <p className="text-sm text-gray-500">{milestone.description}</p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <Badge
            variant={
              milestone.status === "Completed"
                ? "secondary"
                : milestone.status === "In Progress"
                  ? "default"
                  : milestone.status === "In Review"
                    ? "default"
                    : "outline"
            }
            className={`text-sm px-3 py-1 ${
              milestone.status === "Completed"
                ? "bg-green-500 text-white"
                : milestone.status === "In Progress"
                  ? "bg-orange-500 text-white"
                  : milestone.status === "In Review"
                    ? "bg-blue-500 text-white"
                    : ""
            }`}
          >
            {milestone.status === "Completed" && (
              <CheckCircle size={14} className="mr-1" />
            )}
            {milestone.status === "In Progress" && (
              <Clock size={14} className="mr-1" />
            )}
            {milestone.status === "In Review" && (
              <Eye size={14} className="mr-1" />
            )}
            {milestone.status === "Not Started" && (
              <AlertCircle size={14} className="mr-1" />
            )}
            {milestone.status}
          </Badge>
          <span className="text-xs text-gray-500 flex items-center">
            <Calendar size={12} className="mr-1" />
            Due: {formattedDueDate}
          </span>
        </div>
      </div>

      <div className="space-y-1 mt-3">
        <div className="flex justify-between text-sm">
          <span className="flex items-center">
            <UserCheck size={16} className="mr-2 text-gray-500" />
            {completedMembers.length} of {totalMembers} team members completed
          </span>
          <span
            className={`font-medium ${
              completionPercentage === 100
                ? "text-green-600"
                : completionPercentage > 50
                  ? "text-amber-600"
                  : ""
            }`}
          >
            {completionPercentage}%
          </span>
        </div>
        <Progress
          value={completionPercentage}
          className={`h-2 ${
            completionPercentage === 100
              ? "bg-green-100"
              : completionPercentage > 50
                ? "bg-amber-100"
                : ""
          }`}
        />
      </div>

      <div className="flex gap-3 mt-4">
        <Button
          variant={expanded ? "default" : "outline"}
          size="sm"
          onClick={() => setExpanded(!expanded)}
          className="text-xs flex-1 transition-all duration-200"
        >
          {expanded ? (
            <EyeOff size={14} className="mr-2" />
          ) : (
            <Eye size={14} className="mr-2" />
          )}
          {expanded ? "Hide Team Details" : "View Team Details"}
        </Button>

        <Button
          variant={showSubmissions ? "default" : "outline"}
          size="sm"
          onClick={() => setShowSubmissions(!showSubmissions)}
          className="text-xs flex-1 transition-all duration-200"
          disabled={submissions.length === 0}
        >
          {showSubmissions ? (
            <ChevronUp size={14} className="mr-2" />
          ) : (
            <FileCheck size={14} className="mr-2" />
          )}
          {submissions.length > 0
            ? `${showSubmissions ? "Hide" : "View"} Submissions (${submissions.length})`
            : "No Submissions"}
        </Button>
      </div>

      {expanded && (
        <div className="mt-4 p-4 bg-white rounded-lg border border-gray-100 animate-fadeIn">
          <h4 className="text-sm font-medium mb-3 flex items-center">
            <Users size={16} className="mr-2 text-gray-600" />
            Team Member Status
          </h4>

          {completedMembers.length > 0 && (
            <div className="mb-4">
              <h5 className="text-xs font-medium text-green-600 mb-2 flex items-center">
                <CheckCircle size={14} className="mr-1" />
                Completed ({completedMembers.length})
              </h5>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {completedMembers.map((member, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 p-2 bg-green-50 rounded-md border border-green-100 hover:bg-green-100 transition-colors"
                  >
                    <GenericAvatar name={member.name} size="sm" />
                    <span className="text-xs flex-1 truncate">
                      {member.name}
                    </span>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <span className="text-[10px] text-gray-500">
                            {new Date(
                              member.completedAt || ""
                            ).toLocaleDateString()}
                          </span>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>
                            Completed on{" "}
                            {new Date(
                              member.completedAt || ""
                            ).toLocaleDateString()}
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                ))}
              </div>
            </div>
          )}

          {pendingMembers.length > 0 && (
            <div>
              <h5 className="text-xs font-medium text-amber-600 mb-2 flex items-center">
                <Clock size={14} className="mr-1" />
                Pending ({pendingMembers.length})
              </h5>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {pendingMembers.map((member, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 p-2 bg-amber-50 rounded-md border border-amber-100 hover:bg-amber-100 transition-colors"
                  >
                    <GenericAvatar name={member.name} size="sm" />
                    <span className="text-xs flex-1 truncate">
                      {member.name}
                    </span>
                    <Clock
                      size={14}
                      className="text-amber-500 ml-auto flex-shrink-0"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {showSubmissions && (
        <div className="mt-4 p-4 bg-white rounded-lg border border-gray-100 animate-fadeIn">
          <h4 className="text-sm font-medium mb-3 flex items-center">
            <FileCheck size={16} className="mr-2 text-gray-600" />
            Milestone Submissions ({submissions.length})
          </h4>

          {submissions.length > 0 ? (
            <div className="space-y-3">
              {submissions.map((submission, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-white border rounded-md hover:shadow-sm transition-shadow"
                >
                  <div className="flex justify-between items-start">
                    <h5 className="font-medium text-sm">{submission.title}</h5>
                    <Badge variant="outline" className="text-xs">
                      <Calendar size={12} className="mr-1" />
                      {new Date(submission.submittedAt).toLocaleDateString(
                        undefined,
                        {
                          month: "short",
                          day: "numeric",
                        }
                      )}
                    </Badge>
                  </div>

                  <p className="text-xs text-gray-500 mt-1 flex items-center">
                    <GenericAvatar name={submission.submittedBy} size="xs" />
                    <span className="ml-1">
                      Submitted by {submission.submittedBy}
                    </span>
                  </p>

                  {submission.description && (
                    <div className="text-sm mt-2 text-gray-700 bg-gray-50 p-2 rounded-md">
                      <p className="line-clamp-2">{submission.description}</p>
                      {submission.description.length > 120 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-xs mt-1 h-6 px-2"
                        >
                          <ChevronDown size={12} className="mr-1" />
                          Show more
                        </Button>
                      )}
                    </div>
                  )}

                  <div className="flex gap-2 mt-3">
                    {submission.pdfUrl && (
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-xs"
                              asChild
                            >
                              <a
                                href={submission.pdfUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <FileText size={14} className="mr-1" />
                                View PDF
                              </a>
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Open PDF in new tab</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    )}

                    {submission.pdfUrl && (
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="text-xs"
                              asChild
                            >
                              <a href={submission.pdfUrl} download>
                                <Download size={14} className="mr-1" />
                                Download
                              </a>
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Download PDF file</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    )}

                    {submission.externalUrl && (
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-xs"
                              asChild
                            >
                              <a
                                href={submission.externalUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <Link size={14} className="mr-1" />
                                External Link
                              </a>
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Open external resource</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6 bg-white rounded-md border">
              <FileText size={24} className="mx-auto mb-2 text-gray-300" />
              <p className="text-sm text-gray-500">No submissions yet</p>
            </div>
          )}
        </div>
      )}

      {index < totalMilestones - 1 && <Separator className="my-4" />}
    </div>
  );
};

// Missing import from the original file
const GitPullRequest = ({
  size,
  className,
}: {
  size: number;
  className?: string;
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="18" cy="18" r="3"></circle>
      <circle cx="6" cy="6" r="3"></circle>
      <path d="M6 21V9a9 9 0 0 0 9 9"></path>
    </svg>
  );
};

export default ProjectOverviewTab;
