import {
  WorkflowStatus,
  TalentEvaluationStatus,
} from "@/constraints/enums/tpm-enums";

export const getWorkflowStatusColor = (status: WorkflowStatus) => {
  switch (status) {
    case WorkflowStatus.CREATED:
      return "bg-gray-100 text-gray-600";
    case WorkflowStatus.EVALUATION_IN_PROGRESS:
      return "bg-blue-50 text-blue-600";
    case WorkflowStatus.EVALUATION_COMPLETED:
      return "bg-green-50 text-green-600";
    case WorkflowStatus.TEAM_FORMATION_IN_PROGRESS:
      return "bg-yellow-50 text-yellow-600";
    case WorkflowStatus.TEAM_FORMATION_COMPLETED:
      return "bg-purple-50 text-purple-600";
    case WorkflowStatus.TEAM_FORMATION_FAILED:
      return "bg-error-light text-error";
    case WorkflowStatus.PROJECT_ALLOCATION_IN_PROGRESS:
      return "bg-indigo-50 text-indigo-600";
    case WorkflowStatus.COMPLETED:
      return "bg-green-50 text-green-600";
  }
};

export const getWorkflowStatusLabel = (status: WorkflowStatus) => {
  switch (status) {
    case WorkflowStatus.CREATED:
      return "";
    case WorkflowStatus.EVALUATION_IN_PROGRESS:
      return "Evaluating";
    case WorkflowStatus.EVALUATION_COMPLETED:
      return "Evaluated";
    case WorkflowStatus.TEAM_FORMATION_IN_PROGRESS:
      return "Forming Teams";
    case WorkflowStatus.TEAM_FORMATION_COMPLETED:
      return "Teams Formed";
    case WorkflowStatus.TEAM_FORMATION_FAILED:
      return "Error";
    case WorkflowStatus.PROJECT_ALLOCATION_IN_PROGRESS:
      return "Allocating";
    case WorkflowStatus.COMPLETED:
      return "Completed";
  }
};

export const EVALUATION_STATUS_STYLES = {
  [TalentEvaluationStatus.PENDING]: {
    label: "Pending",
    variant: "secondary",
    className: "bg-orange-50 text-orange-600",
  },
  [TalentEvaluationStatus.IN_PROGRESS]: {
    label: "In Progress",
    variant: "default",
    className: "bg-blue-50 text-blue-600",
  },
  [TalentEvaluationStatus.COMPLETED]: {
    label: "Completed",
    variant: "secondary",
    className: "bg-green-50 text-green-600",
  },
  [TalentEvaluationStatus.FAILED]: {
    label: "Failed",
    variant: "destructive",
    className: "bg-red-50 text-red-600",
  },
};
