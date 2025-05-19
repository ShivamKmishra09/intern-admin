import { UserDetails } from "@/constraints/types/core-types";
import { TpmWorkflow } from "@/constraints/types/tpm-types";
import { Roles } from "@/constraints/types/core-types";
import { Projects } from "@/constraints/types/project-types";
import { ProjectStatus } from "@/constraints/types/mio";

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
  }));
};

export const parseProjectList = (projectList: any): Projects[] => {
  return projectList.map((project: any) => ({
    id: project._id,
    isDeleted: project.is_deleted,
    details: {
      name: project.details.name,
      description: project.details.description,
      expectedDuration: {
        duration: project.details.expected_duration.duration,
        durationType: project.details.expected_duration.duration_type,
        hoursPerWeek: project.details.expected_duration.hours_per_week,
      },
      expectedStartDate: project.details.expected_start_date,
      documents: Array.isArray(project.details.documents)
        ? project.details.documents.map((document: any) => ({
            fileName: document.file_name,
            fileKey: document.file_key,
            downloadUrl: document.download_url,
            size: document.size,
            createdAt: document.created_at,
          }))
        : [],
    },
    status: project.status as ProjectStatus,
    listingDetails: project.listing_details
      ? {
          startDate: project.listing_details.start_date,
          endDate: project.listing_details.end_date,
          startDateEpoch: project.listing_details.start_date_epoch,
          endDateEpoch: project.listing_details.end_date_epoch,
        }
      : null,
    roles: Array.isArray(project.roles)
      ? project.roles.map((role: any) => ({
          roleId: role.role_id, // may be undefined
          proficiency: {
            skills: Array.isArray(role.proficiency?.skills)
              ? role.proficiency.skills
              : [],
            tools: Array.isArray(role.proficiency?.tools)
              ? role.proficiency.tools
              : [],
          },
          count: role.count,
        }))
      : [],
    memberCount: project.member_count,
    clientUserId: project.client_user_id ?? null,
    postedAt: project.posted_at ?? null,
    createdAt: project.created_at,
    updatedAt: project.updated_at,
  }));
};
