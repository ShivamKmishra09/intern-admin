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
import { mockTenants } from "@/mocks/core-mocks";
import { ProjectListItem } from "@/constraints/types/project-types";
import { mockProjects } from "@/mocks/project-mocks";
import { UserAccountStatus } from "@/constraints/enums/core-enums";

/**
 * Parses raw user details into a UserDetails object.
 * @param userDetails - The raw user details object.
 * @returns The parsed UserDetails object.
 */
export const parseUserDetails = (userDetails: any): UserDetails => {
  return {
    id: userDetails._id,
    roles: userDetails.roles.map((role: any) => ({
      id: role._id,
      name: role.name,
      displayName: role.display_name,
    })),
    name: userDetails.name,
    email: userDetails.email,
    accountStatus: userDetails.account_status,
    permissions: userDetails.permissions,
    selectedTenant: userDetails.selected_tenant
      ? {
          id: userDetails.selected_tenant._id,
          name: userDetails.selected_tenant.name,
          abbreviation: userDetails.selected_tenant.abbreviation,
          deploymentUrl: userDetails.selected_tenant.deployment_url,
          logo: mockTenants[0].logo,
        }
      : null,
    logo: userDetails.image_url,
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
    displayName: role.display_name,
  }));
};

export const parseTenants = (tenants: any): TenantDetails[] => {
  return tenants.map((tenant: any) => ({
    id: tenant._id,
    orgSlugId: tenant.org_slug_id,
    name: tenant.name,
    abbreviation: tenant.abbreviation,
    createdAt: tenant.created_at,
    updatedAt: tenant.updated_at,
    isDeleted: tenant.is_deleted,
    deploymentUrl: tenant.deployment_url,
    logo: mockTenants[0].logo,
    createdBy: tenant.create_by,
  }));
};

export const parseTenant = (tenant: any): TenantDetails => {
  return {
    id: tenant._id,
    orgSlugId: tenant.org_slug_id,
    name: tenant.name,
    abbreviation: tenant.abbreviation,
    createdAt: tenant.created_at,
    updatedAt: tenant.updated_at,
    isDeleted: tenant.is_deleted,
    deploymentUrl: tenant.deployment_url,
    logo: mockTenants[0].logo,
    createdBy: tenant.create_by,
  };
};

export const parseProjectList = (projectList: any): ProjectListItem[] => {
  return projectList.map((project: any) => ({
    id: project._id,
    isDeleted: project.is_deleted,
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
    status: project.status,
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
    secondaryStatus: mockProjects[0].secondaryStatus,
    currentMilestone: mockProjects[0].currentMilestone,
    totalMilestones: mockProjects[0].totalMilestones,
    openPRs: mockProjects[0].openPRs,
    closedPRs: mockProjects[0].closedPRs,
  }));
};

/**
 * Parses a raw user object from backend to camelCase format.
 * @param user - The raw user object from backend.
 * @returns The parsed user object in camelCase.
 */
export const parseUser = (user: any) => {
  const permissionStrings = (user.permissions || []).map(
    (perm: any) => perm.permission
  );

  let roles = [];
  let appRoles = [];

  if (user.app_roles && Array.isArray(user.app_roles)) {
    if (user.app_roles.length > 0 && typeof user.app_roles[0] === "object") {
      roles = user.app_roles.map((role: any) => role.display_name || role.role);
      appRoles = user.app_roles;
    } else {
      roles = user.app_roles;
      appRoles = user.app_roles;
    }
  }

  return {
    id: user._id || user.id,
    _id: user._id || user.id,
    name: user.name || "Unknown User",
    email: user.email || "No email",
    roles: roles,
    status:
      user.status === UserAccountStatus.ACTIVE ||
      user.account_status === UserAccountStatus.ACTIVE
        ? UserAccountStatus.ACTIVE
        : user.status === UserAccountStatus.INACTIVE ||
            user.account_status === UserAccountStatus.INACTIVE
          ? UserAccountStatus.INACTIVE
          : UserAccountStatus.RESTRICTED,
    lastLogin: user.lastLogin || user.last_active || Date.now(),
    permissions: [permissionStrings],
    imageUrl: user.image_url || null,
    createdAt: user.created_at || Date.now(),
    lastActive: user.last_active || Date.now(),
    appRoles: appRoles,
    accountStatus: user.account_status || user.status,
    userType: user.user_type,
  };
};

/**
 * Parses an array of raw user objects from backend to camelCase format.
 * @param users - The array of raw user objects from backend.
 * @returns The array of parsed user objects in camelCase.
 */
export const parseUsers = (users: any[]) => {
  return users.map(parseUser);
};

/**
 * Parses a raw tenant user object from backend to camelCase format.
 * @param user - The raw tenant user object from backend.
 * @returns The parsed tenant user object in camelCase.
 */
export const parseTenantUser = (user: any) => {
  return {
    id: user._id || user.id,
    _id: user._id || user.id,
    email: user.email,
    emailVerified: user.email_verified,
    phone: user.phone,
    phoneVerified: user.phone_verified,
    countryCode: user.country_code,
    userType: user.user_type,
    isFlextern: user.is_flextern,
    oauthType: user.oauth_type,
    checkpoint: user.checkpoint,
    retryCount: user.retry_count,
    lastActive: user.last_active,
    lastLogin: user.last_login,
    status: user.status,
    createdAt: user.created_at,
    updatedAt: user.updated_at,
    isDeleted: user.is_deleted,
    appRoles: user.app_roles || [],
    roles: user.roles || [],
  };
};

/**
 * Parses an array of raw tenant user objects from backend to camelCase format.
 * @param users - The array of raw tenant user objects from backend.
 * @returns The array of parsed tenant user objects in camelCase.
 */
export const parseTenantUsers = (users: any[]) => {
  return users.map(parseTenantUser);
};
