import { TalentEvaluationStatus, WorkflowStatus } from "../enums/tpm-enums";

export type TeamFormationMethod = "kmeans" | "greedy";

export interface ResumeCompetencyConfig {
  name: string;
  expectations: string;
  weight: number;
}

export interface AssessmentSectionConfig {
  name: string;
  weight: number;
}

export interface ResumeEvaluationConfig {
  resumeWeight: number;
  competencies: ResumeCompetencyConfig[];
}

export interface AssessmentEvaluationConfig {
  assessmentWeight: number;
  assessmentName: string;
  sections: AssessmentSectionConfig[];
}

export interface WorkflowConfig {
  resumeEvaluationConfig: ResumeEvaluationConfig;
  assessmentEvaluationConfig: AssessmentEvaluationConfig;
}

// Frontend types (camelCase)
export interface CreateWorkflowPayload {
  name: string;
  description: string;
  teamSize: number;
  teamFormationMethod: TeamFormationMethod;
  config: WorkflowConfig;
  configFile: {
    fileName: string;
    fileKey: string;
    size: number;
  };
  cohortId?: string;
}

// Backend types (snake_case)
export interface CreateWorkflowRequest {
  name: string;
  description: string;
  config: {
    resume_evaluation_config: {
      resume_weight: number;
      competencies: Array<{
        name: string;
        expectations: string;
        weight: number;
      }>;
    };
    assessment_evaluation_config: {
      assessment_weight: number;
      assessment_name: string;
      sections: Array<{
        name: string;
        weight: number;
      }>;
    };
  };
  team_size: number;
  team_formation_method: TeamFormationMethod;
  config_file: {
    file_name: string;
    file_key: string;
    size: number;
  };
}

export interface TpmCohort {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  totalTalents: number;
}

export interface TpmWorkflow {
  id: string;
  name: string;
  description: string;
  cohort: TpmCohort;
  status: WorkflowStatus;
  createdAt: number;
  updatedAt: number;
  isDeleted: boolean;
  teamSize: number;
  teamFormationMethod: TeamFormationMethod;
  createdBy: string;
  config: WorkflowConfig;
  configFile: {
    fileName: string;
    fileKey: string;
    size: number;
  };
}

export interface ConfigItem {
  name: string;
  weight: number;
  description: string;
}

export type TeamStrategy = "similar" | "balanced";

export interface AssessmentSection {
  score: number;
  name: string;
}

export interface AssessmentResult {
  name: string;
  sections: AssessmentSection[];
}

export interface ResumeResult {
  competencies: {
    name: string;
    score: number;
  }[];
}

export interface EvaluationMetadata {
  status: TalentEvaluationStatus;
  error?: string;
  promptTokens?: number;
  completionTokens?: number;
  totalTokens?: number;
  cost?: number;
  evaluatedAt?: number;
}

export interface TalentResult {
  score?: number;
  assessmentScore?: number;
  resumeScore?: number;
  assessmentResult: AssessmentResult;
  resumeResult?: ResumeResult;
}

export interface Talent {
  id: string;
  createdAt: number;
  updatedAt: number;
  isDeleted: boolean;
  name: string;
  identifier: string;
  resumeFileKey: string;
  result?: TalentResult;
  workflowId: string;
  metadata?: {
    evaluation?: EvaluationMetadata;
  };
}

export interface TalentResponse {
  data: Talent[];
  status: string;
}

export interface TeamFormationMember {
  talentId: string;
  name: string;
  identifier: string;
  score: number;
  originalTeamLabel: string;
  modifiedTeamLabel?: string;
  skills: string[];
}

export interface TeamFormationStatistics {
  avgScore: number;
  minScore: number;
  maxScore: number;
}

export interface TeamFormationTeam {
  members: TeamFormationMember[];
  memberCount: number;
  teamLabel: string;
  statistics: TeamFormationStatistics;
}

export interface TeamFormationResponse {
  data: TeamFormationTeam[];
  status: string;
}
