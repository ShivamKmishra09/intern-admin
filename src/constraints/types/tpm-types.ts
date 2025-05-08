export interface TpmWorkflow {
  id: string;
  name: string;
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
  };
}
