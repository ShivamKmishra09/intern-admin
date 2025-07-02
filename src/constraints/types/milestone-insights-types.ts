import {
  FeedbackStatus,
  FeedbackType,
  MilestoneFeedbackStatus,
} from "../enums/core-enums";
import { ParsedFeedbackItem } from "./project-details-types";

export type FeedbackProgress = {
  type: FeedbackType;
  status: FeedbackStatus;
};

export type MilestoneFeedbackProgress = {
  project: {
    id: string;
    name: string;
  };
  milestone: {
    id: string;
    name: string;
    seq: number;
  };
  overallStatus: MilestoneFeedbackStatus;
  feedbacks: FeedbackProgress[];
};
export type LlmAnalysis = {
  llmSummary: string;
  overallScore: number;
};
export type SonarAnalysis = {
  bugs: number;
  codeSmells: number;
  vulnerabilities: number;
  reliabilityRatingGrade: string;
  securityRatingGrade: string;
  maintainabilityRatingGrade: string;
  overallRatingGrade: string;
};
export type PullRequestInsights = {
  id: string;
  number: number;
  prCreatedAt: string;
  prMergedAt: string | null;
  projectId: string;
  title: string;
  userId: string;
  llmAnalysis: LlmAnalysis;
  sonarAnalysis: SonarAnalysis;
  state: string;
};

export type MeetingInsights = {
  id: string;
  projectId: string;
  userId: string;
  transcriptId: string;
  createdAt: string;
  summary: string;
  title: string;
  startTime: string;
  endTime: string;
  scores?: Record<string, number>;
  reasons?: Record<string, string>;
};

export type TalentPlannerInsights = {
  plannerId: string;
  taskId: string;
  taskTitle: string;
  taskPercentComplete: number;
  taskCreatedTime: string;
  userId: string;
  projectId: string;
  startDateTime: string;
  dueDateTime: string;
  completedDateTime: string;
};

export type FeedbackData = {
  id: string;
  feedbackResult: ParsedFeedbackItem[];
  giver: {
    id: string;
    name: string;
  };
  receiver: {
    id: string;
    userType: string;
  };
};
