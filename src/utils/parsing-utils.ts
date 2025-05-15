import { UserDetails } from "@/constraints/types/core-types";
import { TpmWorkflow } from "@/constraints/types/tpm-types";
import { Roles } from "@/constraints/types/core-types";
import { mockUserDetails } from "@/mocks/core-mocks";

export const parseUserDetails = (userDetails: any): UserDetails => {
  return {
    id: userDetails.id,
    roles: userDetails.roles,
    name: userDetails.name,
    email: userDetails.email,
    accountStatus: userDetails.account_status,
    userType: userDetails.user_type,
    permissions: mockUserDetails.permissions,
  };
};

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

export const parseRoles = (roles: any): Roles => {
  return {
    id: roles._id,
    name: roles.name,
    userType: roles.user_type,
  };
};
