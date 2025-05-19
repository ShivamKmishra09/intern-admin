import { TenantDetails, UserDetails } from "@/constraints/types/core-types";
import { TpmWorkflow } from "@/constraints/types/tpm-types";
import { Roles } from "@/constraints/types/core-types";
import { mockUserDetails, mockRoles } from "@/mocks/core-mocks";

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
 * Parses a raw TPM workflow object into a TpmWorkflow object.
 * @param tpmWorkflow - The raw TPM workflow object.
 * @returns The parsed TpmWorkflow object.
 */
export const parseTpmWorkflow = (tpmWorkflow: any): TpmWorkflow => {
  return {
    id: tpmWorkflow._id,
    name: tpmWorkflow.name,
    status: tpmWorkflow.status,
    createdAt: tpmWorkflow.created_at,
    updatedAt: tpmWorkflow.updated_at,
    isDeleted: tpmWorkflow.is_deleted,
    config: {
      resumeEvaluationConfig: {
        resumeWeight: tpmWorkflow.config.resume_evaluation_config.resume_weight,
        competencies:
          tpmWorkflow.config.resume_evaluation_config.competencies.map(
            (competency: any) => ({
              name: competency.name,
              expectations: competency.expectations,
              weight: competency.weight,
            })
          ),
      },
      assessmentEvaluationConfig: {
        assessmentWeight:
          tpmWorkflow.config.assessment_evaluation_config.assessment_weight,
        sections: tpmWorkflow.config.assessment_evaluation_config.sections.map(
          (section: any) => ({
            name: section.name,
            weight: section.weight,
          })
        ),
      },
      teamFormationStrategy: tpmWorkflow.config.team_formation_strategy,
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
  }));
};
