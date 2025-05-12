import { WorkflowStatus } from "@/constraints/enums/tpm-enums";

export const getWorkflowStatusColor = (status: WorkflowStatus) => {
  switch (status) {
    case WorkflowStatus.CONFIG:
      return "bg-gray-100 text-gray-600";
    case WorkflowStatus.ASSESSMENT:
      return "bg-blue-100 text-blue-600";
    case WorkflowStatus.EVALUATION:
      return "bg-yellow-100 text-yellow-600";
    case WorkflowStatus.GROUPING:
      return "bg-purple-100 text-purple-600";
    case WorkflowStatus.RESULTS:
      return "bg-green-100 text-green-600";
    case WorkflowStatus.PROJECT_MAPPING:
      return "bg-indigo-100 text-indigo-600";
    case WorkflowStatus.INVITATIONS:
      return "bg-pink-100 text-pink-600";
  }
};

export const getWorkflowStatusLabel = (status: WorkflowStatus) => {
  switch (status) {
    case WorkflowStatus.CONFIG:
      return "Configuration";
    case WorkflowStatus.ASSESSMENT:
      return "Assessment";
    case WorkflowStatus.EVALUATION:
      return "Evaluation";
    case WorkflowStatus.GROUPING:
      return "Grouping";
    case WorkflowStatus.RESULTS:
      return "Results";
    case WorkflowStatus.PROJECT_MAPPING:
      return "Project Mapping";
    case WorkflowStatus.INVITATIONS:
      return "Invitations";
  }
};
