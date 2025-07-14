import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  Clock,
  CheckCircle,
  Users,
  Calendar,
  UserCheck,
  FileCheck,
  ChevronUp,
  FileText,
  Eye,
  EyeOff,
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
import {
  dateToEpoch,
  epochToDate,
  formatEpochToHumanReadable,
} from "@/utils/date-utils";
import { convertToClickableUrl } from "@/utils/miscellaneous-utils";
import { ArrowRight, ExternalLink } from "react-feather";
import { StatusBadge } from "@trumio/trumio-design-system";
import { Badge } from "@/components/ui/badge";
import { getProjectDocumentDownloadUrlService } from "@/services/project-service";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";
import routes from "@/routes";
import { useNavigate, useParams } from "react-router-dom";
import classNames from "classnames";
import TextButton from "@/components/common/buttons/TextButton";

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
  const [dueDateEpoch, setDueDateEpoch] = useState(0);
  const navigate = useNavigate();
  const { projectId } = useParams();

  const handleDocumentClick = async (fileKey: string) => {
    try {
      const url = await getProjectDocumentDownloadUrlService(fileKey);
      window.open(convertToClickableUrl(url), "_blank");
    } catch (error) {
      showToastMessage(
        ToastType.ERROR,
        error instanceof Error ? error.message : "Failed to download document"
      );
    }
  };
  useEffect(() => {
    const date = epochToDate(milestone.dueDate);
    date.setHours(23, 59, 0, 0);
    setDueDateEpoch(dateToEpoch(date));
  }, [milestone.dueDate]);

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
    milestone.status !== MilestoneStatus.COMPLETED && dueDateEpoch < Date.now();

  // Determine card styling based on status
  const getCardStyle = () => {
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

  const goToMilestoneFeedback = () => {
    navigate(
      routes.projectMilestoneFeedback.generate(projectId!, milestone.id)
    );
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

            {milestone.status === MilestoneStatus.COMPLETED && (
              <Button
                variant="outline"
                size="sm"
                onClick={goToMilestoneFeedback}
                className="cursor-pointer h-7 px-2 text-xs font-medium border-primary/20 text-primary hover:bg-primary hover:text-white transition-colors"
              >
                {/* <Activity size={12} className="mr-1" /> */}
                View Insights
                <ArrowRight size={12} />
              </Button>
            )}

            {isOverdue && (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Badge variant="outline" className="bg-error text-white">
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
          {milestone.status !== MilestoneStatus.CREATED && (
            <StatusBadge
              label={statusMap[milestone.status]}
              type={
                milestone.status === MilestoneStatus.IN_PROGRESS
                  ? "expired"
                  : milestone.status === MilestoneStatus.COMPLETED
                    ? "active"
                    : milestone.status === MilestoneStatus.IN_REVIEW
                      ? "invitation-sent"
                      : "deactivated"
              }
            />
          )}
          <span className="text-xs text-gray-500 flex items-center whitespace-nowrap">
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
                ? "text-primary"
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

      <div className="flex gap-3 mt-6">
        <Button
          variant={expanded ? "default" : "outline"}
          size="sm"
          onClick={() => setExpanded(!expanded)}
          className="text-xs flex-1 transition-all duration-200 border-none"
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
          className="text-xs flex-1 transition-all duration-200 border-none"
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
            Submission Status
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
                    className={classNames(
                      "flex items-center gap-2 p-2 rounded-md border transition-colors",
                      {
                        "bg-success/10 border-success/20":
                          dueDateEpoch > member.completedAt,
                        "bg-error/10 border-error/20":
                          dueDateEpoch < member.completedAt,
                      }
                    )}
                  >
                    <GenericAvatar name={member.name} size="sm" />
                    <span className="text-xs flex-1 ">
                      <span className="truncate">{member.name}</span>
                      <span className="text-xs text-gray-500">
                        {dueDateEpoch < member.completedAt ? (
                          <StatusBadge label="Late" type="expired" />
                        ) : (
                          <StatusBadge
                            className="border-success text-success"
                            label="On Time"
                            type="active"
                          />
                        )}
                      </span>
                    </span>

                    <span className="text-xs text-gray-500">
                      {formatEpochToHumanReadable(member.completedAt, {
                        truncateYear: false,
                        includeTime: true,
                        includeDate: true,
                      })}
                    </span>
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
        <div className="mt-4 p-4 bg-white rounded-lg animate-fadeIn">
          <h4 className="text-sm font-medium mb-3 flex items-center">
            <FileCheck size={16} className="mr-2 text-gray-600" />
            Milestone Submissions ({submissions.length})
          </h4>

          {submissions.length > 0 ? (
            <div className="flex flex-col gap-3">
              {submissions.map((submission, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-white rounded-md shadow-card border-grey-border"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1 text-xs text-grey-500 bg-gray-100 py-1 px-2 rounded-md">
                        <Calendar size={14} className="mr-1" />
                        {formatEpochToHumanReadable(submission.submittedAt, {
                          truncateYear: false,
                          includeDate: true,
                          includeTime: true,
                        })}
                      </div>

                      <span className="text-xs text-gray-600 flex items-center">
                        <GenericAvatar
                          name={submission.submittedByName}
                          size="xs"
                        />
                        <span className="ml-1 font-medium">
                          {submission.submittedByName}
                        </span>
                      </span>
                    </div>
                    <div className="flex gap-2">
                      {submission.documentFileKey && (
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <TextButton
                                text="Download"
                                onClick={() =>
                                  submission.documentFileKey &&
                                  handleDocumentClick(
                                    submission.documentFileKey
                                  )
                                }
                                icon={<Download size={14} />}
                                iconPosition="right"
                                className="text-xs flex gap-x-2 items-center"
                              />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Download Document</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      )}

                      {submission.externalUrl && (
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <TextButton
                                text="External Link"
                                onClick={() => {
                                  window.open(
                                    convertToClickableUrl(
                                      submission?.externalUrl || ""
                                    ),
                                    "_blank"
                                  );
                                }}
                                icon={<ExternalLink size={14} />}
                                iconPosition="right"
                                className="text-xs flex gap-x-2 items-center"
                              />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Open external resource</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      )}
                    </div>
                  </div>

                  {submission.description && (
                    <div className="text-sm mt-3 text-gray-700 bg-gray-50 p-3 rounded-md border border-gray-100">
                      <p className="line-clamp-2">{submission.description}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 bg-white rounded-md border border-gray-100">
              <FileText size={28} className="mx-auto mb-3 text-gray-300" />
              <p className="text-sm text-gray-500 font-medium">
                No submissions yet
              </p>
            </div>
          )}
        </div>
      )}

      {index < totalMilestones - 1 && <Separator className="my-4" />}
    </div>
  );
};

export default MilestoneItem;
