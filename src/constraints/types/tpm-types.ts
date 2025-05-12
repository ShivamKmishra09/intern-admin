import { WorkflowStatus } from "../enums/tpm-enums";

export interface TpmWorkflow {
  id: string;
  name: string;
  status: WorkflowStatus;
  createdAt: number;
  updatedAt: number;
  isDeleted: boolean;
  config: {
    resumeEvaluationConfig: {
      resumeWeight: number;
      competencies: Array<{
        name: string;
        expectations: string;
        weight: number;
      }>;
    };
    assessmentEvaluationConfig: {
      assessmentWeight: number;
      sections: Array<{
        name: string;
        weight: number;
      }>;
    };
    teamFormationStrategy: "similar" | "balanced";
  };
}
