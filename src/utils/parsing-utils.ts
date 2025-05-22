import { UserDetails } from "@/constraints/types/core-types";
import {
  TpmWorkflow,
  CreateWorkflowPayload,
  CreateWorkflowRequest,
} from "@/constraints/types/tpm-types";
import { Roles } from "@/constraints/types/core-types";
import {
  percentageToDecimal,
  decimalToPercentage,
} from "@/utils/miscellaneous-utils";
import {
  ProjectDetailItem,
  Milestone,
  MilestoneSubmission,
  TeamMember,
} from "@/constraints/types/project-types";

/**
 * Parses raw user details into a UserDetails object.
 * @param userDetails - The raw user details object.
 * @returns The parsed UserDetails object.
 */
export const parseUserDetails = (userDetails: any): UserDetails => {
  return {
    id: userDetails.id,
    roles: userDetails.roles,
    name: userDetails.name,
    email: userDetails.email,
    imageUri: userDetails.imageUri,
    permissions: userDetails.permissions,
  };
};

/**
 * Converts a frontend workflow payload to a backend request format.
 * @param payload - The frontend workflow payload in camelCase with percentage weights.
 * @returns The backend request format in snake_case with decimal weights.
 */
export const convertToWorkflowRequest = (
  payload: CreateWorkflowPayload
): CreateWorkflowRequest => {
  return {
    name: payload.name,
    description: payload.description,
    cohort_id: payload.cohortId,
    config: {
      resume_evaluation_config: {
        resume_weight: percentageToDecimal(
          payload.config.resumeEvaluationConfig.resumeWeight
        ),
        competencies: payload.config.resumeEvaluationConfig.competencies.map(
          (comp) => ({
            name: comp.name,
            expectations: comp.expectations,
            weight: percentageToDecimal(comp.weight),
          })
        ),
      },
      assessment_evaluation_config: {
        assessment_weight: percentageToDecimal(
          payload.config.assessmentEvaluationConfig.assessmentWeight
        ),
        sections: payload.config.assessmentEvaluationConfig.sections.map(
          (section) => ({
            name: section.name,
            weight: percentageToDecimal(section.weight),
          })
        ),
      },
    },
    team_size: payload.teamSize,
    team_formation_method: payload.teamFormationMethod,
  };
};

/**
 * Converts a backend workflow response to a frontend format.
 * @param workflow - The backend workflow response in snake_case with decimal weights.
 * @returns The frontend workflow format in camelCase with percentage weights.
 */
export const parseTpmWorkflow = (workflow: any): TpmWorkflow => {
  return {
    id: workflow._id,
    name: workflow.name,
    description: workflow.description,
    cohort: {
      id: workflow.cohort._id,
      name: workflow.cohort.name,
      description: workflow.cohort.description,
      totalTalents: workflow.cohort.talents_count,
      createdAt: workflow.cohort.created_at,
      updatedAt: workflow.cohort.updated_at,
    },
    status: workflow.status,
    createdAt: workflow.created_at,
    updatedAt: workflow.updated_at,
    isDeleted: workflow.is_deleted,
    teamSize: workflow.team_size,
    teamFormationMethod: workflow.team_formation_method,
    createdBy: workflow.created_by,
    config: {
      resumeEvaluationConfig: {
        resumeWeight: decimalToPercentage(
          workflow.config.resume_evaluation_config.resume_weight
        ),
        competencies: workflow.config.resume_evaluation_config.competencies.map(
          (competency: any) => ({
            name: competency.name,
            expectations: competency.expectations,
            weight: decimalToPercentage(competency.weight),
          })
        ),
      },
      assessmentEvaluationConfig: {
        assessmentWeight: decimalToPercentage(
          workflow.config.assessment_evaluation_config.assessment_weight
        ),
        sections: workflow.config.assessment_evaluation_config.sections.map(
          (section: any) => ({
            name: section.name,
            weight: decimalToPercentage(section.weight),
          })
        ),
      },
    },
  };
};

/**
 * Parses an array of raw role objects into an array of Roles.
 * @param roles - The array of raw role objects.
 * @returns An array of parsed Roles objects.
 */
export const parseRoles = (roles: any): Roles[] => {
  return roles.map((role: any) => ({
    id: role._id,
    name: role.name,
    userType: role.user_type,
  }));
};

export const parseProject = (project: any): ProjectDetailItem => {
  return {
    id: project.project_id,
    name: project.name,
    description: project.description,
    primaryStatus: project.status?.project_status ?? "",
    secondaryStatus: project.status?.secondary_status ?? "",
    ndaSigned: !!project.status?.nda_signed,
    completedMilestone: project.milestones_progress?.completed_milestones ?? 0,
    totalMilestones: project.milestones_progress?.total_milestones ?? 0,
    github: {
      repoUrl: project.github?.repository,
      branch: project.github?.branch ?? "",
    },
    pullRequestCount: {
      open: project.pull_requests?.open ?? 0,
      closed: project.pull_requests?.closed ?? 0,
      merged: project.pull_requests?.merged ?? 0,
      total: project.pull_requests?.total ?? 0,
    },
    teamSize: project.team?.size ?? 0,
    createdAt: project.timeline?.created_at ?? 0,
    updatedAt: project.timeline?.updated_at ?? 0,
    milestones: Array.isArray(project.milestones_overview)
      ? project.milestones_overview.map((m: any): Milestone => {
          // Parse team members
          const completedMembers = Array.isArray(m.team_members)
            ? m.team_members
                .filter((tm: any) => tm.marked_complete)
                .map((tm: any) => ({
                  id: tm.user_id,
                  name: tm.name,
                  completedAt: tm.submitted_at ? String(tm.submitted_at) : "",
                }))
            : [];
          const pendingMembers = Array.isArray(m.team_members)
            ? m.team_members
                .filter((tm: any) => !tm.marked_complete)
                .map((tm: any) => ({
                  id: tm.user_id,
                  name: tm.name,
                }))
            : [];

          // Parse submissions
          const submissions: MilestoneSubmission[] = Array.isArray(
            m.submissions
          )
            ? m.submissions.map((s: any) => ({
                id: s._id,
                type: s.type,
                status: s.status,
                description: s.description,
                milestoneId: s.milestone_id,
                isDeleted: !!s.is_deleted,
                userId: s.user_id,
                submittedBy: s.uploaded_by,
                submittedAt: s.uploaded_at ? String(s.uploaded_at) : "",
                submittedByName: s.uploaded_by_name ?? s.uploaded_by_name ?? "",
                externalUrl: s.metadata?.url ?? "",
              }))
            : [];

          return {
            id: m.milestone_id,
            name: m.name,
            description: m.description,
            sequence: m.seq ?? m.sequence ?? 0,
            status: m.status,
            startDate: m.start_date,
            dueDate: m.end_date,
            completedMembers,
            pendingMembers,
            submissions,
          };
        })
      : [],
    team: Array.isArray(project.team?.members)
      ? project.team.members.map((member: any) => ({
          id: member.user_id,
          role: member.role,
        }))
      : [],
  };
};

export const parseProjectTeam = (team: any): TeamMember[] => {
  return team.map((member: any) => ({
    id: member.user_id,
    name: member.name,
    role: member.role,
    skill: member.skill,
    tool: member.tool,
    avtarUrl: member?.avatar_url ?? "",
    email: member.email ?? "",
  }));
};
