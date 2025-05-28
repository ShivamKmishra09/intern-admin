import {
  WorkflowStatus,
  TalentEvaluationStatus,
} from "@/constraints/enums/tpm-enums";

export const getWorkflowStatusColor = (status: WorkflowStatus) => {
  switch (status) {
    case WorkflowStatus.CREATED:
      return "bg-gray-100 text-gray-600";
    case WorkflowStatus.EVALUATION_IN_PROGRESS:
      return "bg-blue-100 text-blue-600";
    case WorkflowStatus.EVALUATION_COMPLETED:
      return "bg-green-100 text-green-600";
    case WorkflowStatus.TEAM_FORMATION_IN_PROGRESS:
      return "bg-yellow-100 text-yellow-600";
    case WorkflowStatus.TEAM_FORMATION_COMPLETED:
      return "bg-purple-100 text-purple-600";
    case WorkflowStatus.PROJECT_ALLOCATION_IN_PROGRESS:
      return "bg-indigo-100 text-indigo-600";
    case WorkflowStatus.COMPLETED:
      return "bg-green-100 text-green-600";
  }
};

export const getWorkflowStatusLabel = (status: WorkflowStatus) => {
  switch (status) {
    case WorkflowStatus.CREATED:
      return "Created";
    case WorkflowStatus.EVALUATION_IN_PROGRESS:
      return "Evaluation in Progress";
    case WorkflowStatus.EVALUATION_COMPLETED:
      return "Evaluation Completed";
    case WorkflowStatus.TEAM_FORMATION_IN_PROGRESS:
      return "Team Formation in Progress";
    case WorkflowStatus.TEAM_FORMATION_COMPLETED:
      return "Team Formation Completed";
    case WorkflowStatus.PROJECT_ALLOCATION_IN_PROGRESS:
      return "Project Allocation in Progress";
    case WorkflowStatus.COMPLETED:
      return "Completed";
  }
};

export const EVALUATION_STATUS_STYLES = {
  [TalentEvaluationStatus.PENDING]: {
    label: "Pending",
    variant: "secondary",
    className: "bg-orange-light text-orange",
  },
  [TalentEvaluationStatus.IN_PROGRESS]: {
    label: "In Progress",
    variant: "default",
    className: "bg-blue-100 text-blue-600",
  },
  [TalentEvaluationStatus.COMPLETED]: {
    label: "Completed",
    variant: "secondary",
    className: "bg-success/10 text-success",
  },
  [TalentEvaluationStatus.FAILED]: {
    label: "Failed",
    variant: "destructive",
    className: "bg-error-light text-error",
  },
};
