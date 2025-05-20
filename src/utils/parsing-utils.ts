import { TenantDetails, UserDetails } from "@/constraints/types/core-types";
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
import { mockUserDetails, mockRoles, mockTenants } from "@/mocks/core-mocks";

/**
 * Parses raw user details into a UserDetails object.
 * @param userDetails - The raw user details object.
 * @returns The parsed UserDetails object.
 */
export const parseUserDetails = (userDetails: any): UserDetails => {
  return {
    id: userDetails.id,
    // roles: userDetails.roles,
    roles: mockRoles as Roles[],
    name: userDetails.name,
    email: userDetails.email,
    accountStatus: userDetails.account_status,
    userType: userDetails.user_type,
    permissions: mockUserDetails.permissions,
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
    // displayName: role.display_name,
    displayName:
      role.name === "SUPER_ADMIN" || role.name === "TPA_ADMIN"
        ? "Admin"
        : "User",
  }));
};

export const parseTenants = (tenants: any): TenantDetails[] => {
  return tenants.map((tenant: any) => ({
    orgSlugId: tenant.org_slug_id,
    companyName: tenant.company_name,
    createdAt: tenant.created_at,
    updatedAt: tenant.updated_at,
    deploymentUrl: mockTenants[0].deployment_url,
  }));
};
