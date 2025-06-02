import React, { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  Clock,
  CheckCircle,
  AlertCircle,
  Users,
  Calendar,
  UserCheck,
  FileCheck,
  ChevronUp,
  FileText,
  Eye,
  EyeOff,
  ChevronDown,
  Link,
  Download,
} from "lucide-react";
import { Milestone } from "@/constraints/types/project-types";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import GenericAvatar from "@/components/common/avatars/GenericAvatar";
import { MilestoneStatus } from "@/constraints/enums/core-enums";

const statusMap: { [key in MilestoneStatus]: string } = {
  [MilestoneStatus.COMPLETED]: "Completed",
  [MilestoneStatus.IN_PROGRESS]: "In Progress",
  [MilestoneStatus.IN_REVIEW]: "In Review",
  [MilestoneStatus.NOT_STARTED]: "Not Started",
  [MilestoneStatus.CREATED]: "Created",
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
    milestone.status !== MilestoneStatus.COMPLETED &&
    new Date(milestone.dueDate) < new Date();

  // Determine card styling based on status
  const getCardStyle = () => {
    if (isOverdue) return "border-red-300 bg-red-50";
    if (milestone.status === MilestoneStatus.COMPLETED)
      return "border-success bg-success/10";
    if (milestone.status === MilestoneStatus.IN_PROGRESS)
      return "border-orange-200 bg-orange-50";
    if (milestone.status === MilestoneStatus.IN_REVIEW)
      return "border-primary bg-primary/10";
    if (milestone.status === MilestoneStatus.CREATED)
      return "border-gray-300 bg-gray-50";
    return "border-gray-200 bg-white";
  };

  return (
    <div
      className={`space-y-2 border rounded-lg p-4 transition-all duration-200 hover:shadow-md ${getCardStyle()}`}
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-medium text-lg flex items-center gap-2">
            {milestone.status === MilestoneStatus.COMPLETED && (
              <CheckCircle size={18} className="text-success" />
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
              milestone.status === MilestoneStatus.COMPLETED
                ? "secondary"
                : milestone.status === MilestoneStatus.IN_PROGRESS
                  ? "default"
                  : milestone.status === MilestoneStatus.IN_REVIEW
                    ? "default"
                    : "outline"
            }
            className={`text-sm px-3 py-1 ${
              milestone.status === MilestoneStatus.COMPLETED
                ? "bg-success text-white"
                : milestone.status === MilestoneStatus.IN_PROGRESS
                  ? "bg-orange-500 text-white"
                  : milestone.status === MilestoneStatus.IN_REVIEW
                    ? "bg-primary text-white"
                    : ""
            }`}
          >
            {milestone.status === MilestoneStatus.COMPLETED && (
              <CheckCircle size={14} className="mr-1" />
            )}
            {milestone.status === MilestoneStatus.IN_PROGRESS && (
              <Clock size={14} className="mr-1" />
            )}
            {milestone.status === MilestoneStatus.IN_REVIEW && (
              <Eye size={14} className="mr-1" />
            )}
            {milestone.status === MilestoneStatus.NOT_STARTED && (
              <AlertCircle size={14} className="mr-1" />
            )}
            {statusMap[milestone.status]}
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
                ? "text-success"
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
              ? "bg-success/20"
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
              <h5 className="text-xs font-medium text-success mb-2 flex items-center">
                <CheckCircle size={14} className="mr-1" />
                Completed ({completedMembers.length})
              </h5>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {completedMembers.map((member, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 p-2 bg-success/10 rounded-md border border-success/20 hover:bg-success/20 transition-colors"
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
                    {/* <h5 className="font-medium text-sm">{submission.title}</h5> */}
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
                    <GenericAvatar
                      name={submission.submittedByName}
                      size="xs"
                    />
                    <span className="ml-1">
                      Submitted by {submission.submittedByName}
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

export default MilestoneItem;
