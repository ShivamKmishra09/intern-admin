import { WorkflowStatus } from "@/constraints/enums/tpm-enums";

export const getWorkflowStatusColor = (status: WorkflowStatus) => {
  switch (status) {
    case WorkflowStatus.ASSESSMENTS:
      return "bg-gray-100 text-gray-600";
    case WorkflowStatus.PROCESSING:
      return "bg-blue-100 text-blue-600";
    case WorkflowStatus.RESULTS:
      return "bg-yellow-100 text-yellow-600";
    case WorkflowStatus.PROJECT_ALLOTMENT:
      return "bg-purple-100 text-purple-600";
    case WorkflowStatus.COMPLETED:
      return "bg-green-100 text-green-600";
  }
};

export const getWorkflowStatusLabel = (status: WorkflowStatus) => {
  switch (status) {
    case WorkflowStatus.ASSESSMENTS:
      return "Assessments";
    case WorkflowStatus.PROCESSING:
      return "Processing";
    case WorkflowStatus.RESULTS:
      return "Results";
    case WorkflowStatus.PROJECT_ALLOTMENT:
      return "Project Allotment";
    case WorkflowStatus.COMPLETED:
      return "Completed";
  }
};
