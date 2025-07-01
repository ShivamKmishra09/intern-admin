import {
  AvatarPresignedUrl,
  FeedbackSkeleton,
  TenantDetails,
  UserDetails,
} from "@/constraints/types/core-types";
import {
  TpmWorkflow,
  CreateWorkflowPayload,
  CreateWorkflowRequest,
  Talent,
  TalentResponse,
  TeamFormationResponse,
} from "@/constraints/types/tpm-types";
import { Roles } from "@/constraints/types/core-types";
import {
  decimalToPercentage,
  getFeedbackQuestion,
} from "@/utils/miscellaneous-utils";
import { mockTenants } from "@/mocks/core-mocks";
import {
  FeedbackType,
  UserAccountStatus,
} from "@/constraints/enums/core-enums";
import {
  ProjectDetailItem,
  Milestone,
  MilestoneSubmission,
  TeamMember,
  ProjectTodo,
  ScrumMeeting,
  PullRequest,
  ProjectListItem,
} from "@/constraints/types/project-types";
import { TalentEvaluationStatus } from "@/constraints/enums/tpm-enums";
import {
  ProjectPullRequestCounts,
  ProjectFeedback,
  ParsedFeedbackItem,
  FeedbackUser,
  TeamLeader,
  MilestoneListItem,
  MeetingAttendanceType,
  ProjectTask,
  ProjectTeamMemberDetails,
  ProjectDevelopmentQuality,
} from "@/constraints/types/project-details-types";
import {
  PullRequestInsights,
  MeetingInsights,
} from "@/constraints/types/milestone-insights-types";
import { UserActivity } from "@/constraints/types/dashboard-types";
import {
  Invitation,
  RawInvitation,
} from "@/constraints/types/invitation-types";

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
    imageUri: userDetails.image_url,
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
    config: {
      resume_evaluation_config: {
        resume_weight: payload.config.resumeEvaluationConfig.resumeWeight / 100,
        competencies: payload.config.resumeEvaluationConfig.competencies.map(
          (comp) => ({
            name: comp.name,
            expectations: comp.expectations,
            weight: comp.weight / 100,
          })
        ),
      },
      assessment_evaluation_config: {
        assessment_weight:
          payload.config.assessmentEvaluationConfig.assessmentWeight / 100,
        assessment_name:
          payload.config.assessmentEvaluationConfig.assessmentName,
        sections: payload.config.assessmentEvaluationConfig.sections.map(
          (section) => ({
            name: section.name,
            weight: section.weight / 100,
          })
        ),
      },
    },
    team_size: payload.teamSize,
    team_formation_method: payload.teamFormationMethod,
    config_file: {
      file_name: payload.configFile.fileName,
      file_key: payload.configFile.fileKey,
      size: payload.configFile.size,
    },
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
        assessmentName:
          workflow.config.assessment_evaluation_config.assessment_name,
        sections: workflow.config.assessment_evaluation_config.sections.map(
          (section: any) => ({
            name: section.name,
            weight: decimalToPercentage(section.weight),
          })
        ),
      },
    },
    configFile: {
      fileName: workflow.config_file?.file_name || "No file uploaded",
      fileKey: workflow.config_file?.file_key || "",
      size: workflow.config_file?.size || 0,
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
    clientUserId: project.client_user_id,
    postedAt: project.posted_at,
    createdAt: project.created_at,
    updatedAt: project.updated_at,
    secondaryStatus: project.secondary_status,
    currentMilestone: project.current_milestone,
    totalMilestones: project.total_milestones,
    openPRs: project?.pull_requests_statistics?.open,
    closedPRs: project?.pull_requests_statistics?.closed,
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
      user.status === UserAccountStatus.ACTIVE
        ? UserAccountStatus.ACTIVE
        : user.status === UserAccountStatus.INACTIVE
          ? UserAccountStatus.INACTIVE
          : UserAccountStatus.RESTRICTED,
    lastLogin: user.last_active,
    permissions: [permissionStrings],
    imageUrl: user.image_url || null,
    createdAt: user.created_at || Date.now(),
    lastActive: user.last_active || Date.now(),
    appRoles: appRoles,
    accountStatus: user.status,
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

export const parseProject = (project: any): ProjectDetailItem => {
  return {
    id: project.project_id,
    name: project.name,
    description: project.description,
    primaryStatus: project.status?.project_status,
    secondaryStatus: project.status?.secondary_status,
    ndaSigned: !!project.status?.nda_signed,
    completedMilestone: project.milestones_progress?.completed_milestones,
    totalMilestones: project.milestones_progress?.total_milestones,
    github: {
      repoUrl: project.github?.repository,
      branch: project.github?.branch,
    },
    pullRequestCount: {
      open: project.pull_requests?.open,
      closed: project.pull_requests?.closed,
      merged: project.pull_requests?.merged,
      total: project.pull_requests?.total,
    },
    teamSize: project.team?.size,
    createdAt: project.timeline?.created_at,
    updatedAt: project.timeline?.updated_at,
    milestones: Array.isArray(project.milestones_overview)
      ? project.milestones_overview.map((m: any): Milestone => {
          // Parse team members
          const completedMembers = Array.isArray(m.team_members)
            ? m.team_members
                .filter((tm: any) => tm.marked_complete)
                .map((tm: any) => ({
                  id: tm.user_id,
                  name: tm.name,
                  completedAt: tm.submitted_at,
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
                userId: s.uploaded_by.user_id,
                submittedBy: s.uploaded_by,
                submittedAt: s.uploaded_at,
                submittedByName: `${s.uploaded_by.first_name} ${s.uploaded_by.last_name}`,
                externalUrl: s.metadata?.url ?? "",
                documentFileKey: s.metadata?.file_key ?? "",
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

export const parseProjectTeam = (response: any): TeamMember[] => {
  const team = Array.isArray(response?.data) ? response.data : response;
  return team.map((data: any) => ({
    id: data?._id,
    firstName: data?.first_name,
    lastName: data?.last_name,
    role: data?.role_name,
    avatarUrl: data?.image_uri ?? "",
    email: data.user_email,
    isDocumentSigned: data?.is_documents_signed,
    invitedOn: data?.invited_on,
  }));
};

export const parseProjectTodos = (todos: any[]): ProjectTodo[] => {
  return todos.map((todo: any) => ({
    id: todo._id,
    name: todo.name,
    priority: todo.priority,
    isChecked: todo.is_checked,
    seq: todo.seq,
    projectId: todo.project_id,
    milestoneId: todo.milestone_id ?? null,
    createdAt: todo.created_at,
    updatedAt: todo.updated_at,
    isDeleted: todo.is_deleted,
  }));
};

export const parseTalent = (talent: any): Talent => {
  return {
    id: talent._id,
    createdAt: talent.created_at,
    updatedAt: talent.updated_at,
    isDeleted: talent.is_deleted,
    name: talent.name,
    identifier: talent.identifier,
    resumeFileKey: talent.resume_file_key,
    result: {
      score: talent.result?.score,
      assessmentScore: talent.result?.assessment_score,
      resumeScore: talent.result?.resume_score,
      assessmentResult: {
        name: talent.result.assessment_result.name,
        sections: talent.result.assessment_result.sections.map(
          (section: any) => ({
            score: section.score,
            name: section.name,
          })
        ),
      },
      resumeResult: talent.result?.resume_result && {
        competencies: talent.result.resume_result.competencies?.map(
          (competency: any) => ({
            name: competency.name,
            score: competency.score,
          })
        ),
      },
    },
    workflowId: talent.workflow_id,
    metadata: {
      evaluation: {
        status:
          talent?.metadata?.evaluation?.status ??
          TalentEvaluationStatus.PENDING,
        error: talent?.metadata?.evaluation?.error,
        promptTokens: talent?.metadata?.evaluation?.prompt_tokens,
        completionTokens: talent?.metadata?.evaluation?.completion_tokens,
        totalTokens: talent?.metadata?.evaluation?.total_tokens,
        cost: talent?.metadata?.evaluation?.cost,
        evaluatedAt: talent?.metadata?.evaluation?.evaluated_at,
      },
    },
  };
};

export const parseTalents = (response: any): TalentResponse => {
  return {
    data: response.data.map((talent: any) => parseTalent(talent)),
    status: response.status,
  };
};

export const parseScrumMeetings = (meetingsData: any[]): ScrumMeeting[] => {
  if (!meetingsData || !Array.isArray(meetingsData)) {
    return [];
  }

  return meetingsData.map((meeting: any) => ({
    id: meeting._id,
    title: meeting.title,
    date: meeting.start_time
      ? new Date(meeting.start_time).toISOString().split("T")[0]
      : "",
    startTime: meeting.start_time || "",
    endTime: meeting.end_time || "",
    type: meeting.trigger || "meeting_end",
    participants: Array.isArray(meeting.participants)
      ? meeting.participants.map((participant: any) => ({
          name: participant.name,
          email: participant.email,
          firstName: participant.first_name,
          lastName: participant.last_name,
        }))
      : [],
    summary: meeting.summary || "",
    actionItems: Array.isArray(meeting.action_items)
      ? meeting.action_items.map((item: any) => ({
          text: item.text,
        }))
      : [],
    sessionId: meeting.session_id || "",
    trigger: meeting.trigger || "",
    owner: {
      name: meeting.owner?.name || "",
      email: meeting.owner?.email,
      firstName: meeting.owner?.first_name,
      lastName: meeting.owner?.last_name,
    },
    keyQuestions: Array.isArray(meeting.key_questions)
      ? meeting.key_questions.map((question: any) => ({
          text: question.text,
        }))
      : [],
    topics: Array.isArray(meeting.topics)
      ? meeting.topics.map((topic: any) => ({
          text: topic.text,
        }))
      : [],
    reportUrl: meeting.report_url || "",
    chapterSummaries: Array.isArray(meeting.chapter_summaries)
      ? meeting.chapter_summaries.map((chapter: any) => ({
          title: chapter.title,
          description: chapter.description,
          topics: Array.isArray(chapter.topics)
            ? chapter.topics.map((topic: any) => ({
                text: topic.text,
              }))
            : [],
        }))
      : [],
    transcript: {
      speakerBlocks: Array.isArray(meeting.transcript?.speaker_blocks)
        ? meeting.transcript.speaker_blocks.map((block: any) => ({
            startTime: block.start_time,
            endTime: block.end_time,
            speaker: {
              name: block.speaker?.name || "",
            },
            words: block.words || "",
          }))
        : [],
      speakers: Array.isArray(meeting.transcript?.speakers)
        ? meeting.transcript.speakers.map((speaker: any) => ({
            name: speaker.name,
          }))
        : [],
    },
    projectId: meeting.project_id || "",
    createdAt: meeting.created_at || 0,
    updatedAt: meeting.updated_at || 0,
    isDeleted: meeting.is_deleted || false,
  }));
};

export const parsePullRequests = (prListData: any): PullRequest[] => {
  if (!prListData || !Array.isArray(prListData)) {
    return [];
  }
  return prListData.map((pr: any) => ({
    id: pr._id,
    title: pr.title,
    number: pr.number,
    url: pr.url,
    createdAt: pr.pr_created_at,
    status: pr.state,
    author: pr.github_user,
    llmAnalysis:
      pr.github_llm_analysis && pr.github_llm_analysis.length > 0
        ? {
            analysedAt: pr.github_llm_analysis[0].analysed_at,
            llmMetrics: pr.github_llm_analysis[0].llm_metrics || [],
            llmSummary: pr.github_llm_analysis[0].llm_summary || "",
            llmDetailedFindings:
              pr.github_llm_analysis[0].llm_detailed_findings ?? "",
            sonarMetrics: Array.isArray(pr.github_llm_analysis[0].sonar_metrics)
              ? pr.github_llm_analysis[0].sonar_metrics.map((metric: any) => ({
                  metric: metric.metric,
                  value: metric.value,
                  bestValue: metric.bestValue,
                }))
              : [],
          }
        : undefined,
    commits: Array.isArray(pr.commits)
      ? pr.commits.map((commit: any) => ({
          id: commit._id,
          sha: commit.sha,
          message: commit.message,
          author: commit.github_user,
          url: commit.url,
          fullDate: commit.full_date,
          firstName: commit.first_name,
          lastName: commit.last_name,
          talentRole: commit.talent_role,
          imageUri: commit.image_uri,
        }))
      : [],
    commitsCount: pr.commits_count,
  }));
};

/**
 * Convert a frontend user update payload to a backend request format.
 * @param payload - The frontend user update payload in camelCase.
 * @returns The backend request format in snake_case.
 */
export const convertToUserUpdateRequest = (payload: {
  name?: string;
  appRoles?: string[];
  userType?: string;
  accountStatus?: string;
}) => {
  const request: any = {};

  if (payload.name !== undefined) {
    request.name = payload.name;
  }

  if (payload.appRoles !== undefined) {
    request.app_roles = payload.appRoles;
  }

  if (payload.userType !== undefined) {
    request.user_type = payload.userType;
  }

  if (payload.accountStatus !== undefined) {
    request.account_status = payload.accountStatus;
  }

  return request;
};

/**
 * Convert frontend tenant creation payload to a backend accepted format.
 * @param payload - The frontend tenant creation payload in camelCase.
 * @returns The backend request format in snake_case.
 */
export const convertToTenantCreateRequest = (payload: {
  name: string;
  abbreviation: string;
  orgSlugId: string;
  deploymentUrl: string;
}) => {
  return {
    name: payload.name,
    abbreviation: payload.abbreviation,
    org_slug_id: payload.orgSlugId,
    deployment_url: payload.deploymentUrl,
  };
};

export const parseTeamFormationResponse = (
  response: any
): TeamFormationResponse => {
  return {
    data: response.data.map((team: any) => ({
      members: team.members.map((member: any) => ({
        talentId: member.talent_id,
        name: member.name,
        identifier: member.identifier,
        score: member.score,
        originalTeamLabel: member.original_team_label,
        modifiedTeamLabel: member.modified_team_label,
      })),
      memberCount: team.member_count,
      teamLabel: team.team_label,
      statistics: {
        avgScore: team.statistics.avg_score,
        minScore: team.statistics.min_score,
        maxScore: team.statistics.max_score,
      },
    })),
    status: response.status,
  };
};

export const parseInvitationToken = (data: any) => {
  return {
    invitationId: data.invitation_id,
    email: data.email,
  };
};

export const parseAvatarPresignedUrl = (response: any): AvatarPresignedUrl => {
  return {
    uploadUrl: response.upload_url,
    fileKey: response.file_key,
  };
};

export const parseProjectPullRequestCounts = (
  response: any
): ProjectPullRequestCounts => {
  return {
    open: response.open_count,
    closed: response.closed_count,
  };
};

const parseBlobSasTokenParams = (sas: string) => {
  const sasUrlParams = new URLSearchParams(sas);
  const formattedSasParams: Record<string, string> = {};

  sasUrlParams.forEach((value, key) => {
    formattedSasParams[key] = value;
  });
  return formattedSasParams;
};

export const parseBlobSasTokenParamsList = (response: any) => {
  return {
    adminSasParams: parseBlobSasTokenParams(response.admin_sas),
    tenantSasParams: parseBlobSasTokenParams(response.tenant_sas),
  };
};

export const parseFeedbacks = (feedbackData: any[]): ProjectFeedback[] => {
  if (!feedbackData || !Array.isArray(feedbackData)) {
    return [];
  }

  return feedbackData.map((feedback: any) => {
    const parsedItems = parseFeedbackItems(
      feedback.feedback_result,
      feedback.type
    );
    const giver = parseFeedbackUser(feedback.giver);
    const receiver = parseFeedbackUser(feedback.receiver);

    // Handle topLeaders if present
    let teamLeaders: TeamLeader[] | undefined = undefined;
    const topLeadersKey = Object.keys(feedback.feedback_result).find((k) =>
      k.endsWith("topLeaders")
    );
    if (
      topLeadersKey &&
      Array.isArray(feedback.feedback_result[topLeadersKey])
    ) {
      teamLeaders = parseTeamLeaders(feedback.feedback_result[topLeadersKey]);
    }

    const milestone = {
      id: feedback.milestone_info?.milestone_id,
      name: feedback.milestone_info?.name,
      sequence: feedback.milestone_info?.seq,
    };
    return {
      createdAt: feedback.created_at,
      id: feedback._id,
      isDeleted: feedback.is_deleted,
      feedbackId: feedback.feedback_id,
      type: feedback.type,
      milestone,
      projectId: feedback.project_id,
      giver,
      receiver,
      overallScore: feedback.overall_score,
      isKudos: feedback.is_kudos,
      isWow: feedback.is_wow,
      feedbackResult: parsedItems,
      teamLeaders,
    };
  });
};

const parseFeedbackUser = (user: any): FeedbackUser => {
  return {
    userId: user.user_id,
    userType: user.user_type,
    teamId: user?.team_id ?? null,
    name: user?.first_name + " " + user?.last_name,
    imageUri: user?.image_uri,
  };
};

const parseTeamLeader = (teamLeader: any): TeamLeader => {
  return {
    firstName: teamLeader.first_name,
    lastName: teamLeader.last_name,
    imageUri: teamLeader.image_uri,
    roleName: teamLeader.role_name,
    appreciationScore: teamLeader.appreciation_score,
    averageRating: teamLeader.averageRating,
    teamId: teamLeader.team_id,
    id: teamLeader._id,
    isDocumentSigned: teamLeader.is_document_signed,
    email: teamLeader.user_email,
    invitedOn: teamLeader.invited_on,
  };
};

const parseTeamLeaders = (teamLeaders: any[]): TeamLeader[] => {
  return teamLeaders.map(parseTeamLeader);
};

const parseFeedbackItems = (
  feedbackResult: Record<string, any>,
  feedbackType: FeedbackType
): ParsedFeedbackItem[] => {
  const items: ParsedFeedbackItem[] = [];
  const processedKeys = new Set<string>();

  // Process all keys in the feedback result
  Object.keys(feedbackResult).forEach((key) => {
    // Skip if already processed or if it's a comment key
    if (
      processedKeys.has(key) ||
      (key.endsWith("-Comment") && !key.startsWith("qualitative")) ||
      key.endsWith("-competency")
    ) {
      return;
    }

    const commentKey = `${key}-Comment`;
    const competencyKey = `${key}-competency`;
    items.push({
      id: key,
      info: getFeedbackQuestion(feedbackType, key),
      value: feedbackResult[key],
      comment: feedbackResult[commentKey],
      competencies: feedbackResult[competencyKey] || [],
    });

    processedKeys.add(key);
    processedKeys.add(commentKey);
  });

  // Sort by question number for consistent ordering
  return items.sort((a, b) => {
    const aMatch = Object.keys(feedbackResult)
      .find((k) => k.includes(`_${a.id}`))
      ?.match(/^q(\d+)_/);
    const bMatch = Object.keys(feedbackResult)
      .find((k) => k.includes(`_${b.id}`))
      ?.match(/^q(\d+)_/);

    if (aMatch && bMatch) {
      return parseInt(aMatch[1]) - parseInt(bMatch[1]);
    }
    return 0;
  });
};

export const parseMilestones = (milestoneData: any[]): MilestoneListItem[] => {
  return milestoneData.map((milestone: any) => ({
    id: milestone._id,
    name: milestone.name,
    sequence: milestone.seq,
  }));
};

export const parseFeedbackSkeletons = (
  responseData: any
): FeedbackSkeleton[] => {
  return responseData.map((skeleton: any) => ({
    id: skeleton._id,
    type: skeleton.type,
    elements: skeleton.elements,
  }));
};

export const parseMeetingAttendance = (
  response: any
): MeetingAttendanceType[] => {
  return response.map((attendance: any) => ({
    id: attendance._id,
    createdAt: attendance.created_at,
    isDeleted: attendance.is_deleted,
    timestamp: attendance.timestamp,
    updatedAt: attendance.updated_at,
    meetingId: attendance.meeting_id,
    meetingDate: attendance.meeting_date,
    meetingType: attendance.meeting_type,
    msUserId: attendance.ms_user_id,
    attendanceIntervals: attendance.attendance_intervals,
    totalMeetingDurationInSeconds: attendance.total_meeting_duration_in_seconds,
  }));
};

export const parseMeetingAttendanceStats = (response: any) => {
  return {
    avgMeetingDurationInSeconds: response.avg_meeting_duration_in_seconds,
    totalMeetings: response.total_meetings,
  };
};

export const parseTasks = (response: any): ProjectTask[] => {
  return response.map((task: any) => ({
    id: task._id,
    plannerId: task.planner_id,
    projectId: task.project_id,
    taskId: task.task_id,
    completedDateTime: task.completed_date_time,
    createdAt: task.created_at,
    dueDateTime: task.due_date_time,
    isDeleted: task.is_deleted,
    startDateTime: task.start_date_time,
    taskCreatedDateTime: task.task_created_date_time,
    taskPercentComplete: task.task_percent_complete,
    taskTitle: task.task_title,
    updatedAt: task.updated_at,
    userId: task.user_id,
  }));
};

export const parseTaskPlannerStats = (response: any) => {
  return {
    totalTasks: response.total_tasks,
    completedTasks: response.completed_tasks,
    avgPercentComplete: response.avg_percent_complete,
  };
};

export const parseProjectTeamMemberDetails = (
  response: any
): ProjectTeamMemberDetails => {
  return {
    id: response._id,
    name: response.first_name + " " + response.last_name,
    email: response.email,
    imageUri: response.image_uri,
    roleName: response.role_name,
    createdAt: response.created_at,
    projectName: response.project_name,
  };
};

export const parseUserActivity = (response: any): UserActivity[] => {
  return response.map((activity: any) => ({
    id: activity._id,
    createdAt: activity.created_at,
    updatedAt: activity.updated_at,
    isDeleted: activity.is_deleted,
    title: activity.title,
    createdBy: activity.created_by_name,
  }));
};

/**
 * Parses a raw role permission object from backend to camelCase format.
 * @param permission - The raw permission object from backend.
 * @returns The parsed permission object in camelCase.
 */
export const parseRolePermission = (permission: any) => {
  return {
    id: permission._id,
    name: permission.name,
    permission: permission.permission,
    isChecked: permission.is_checked || false,
    apis: Array.isArray(permission.apis)
      ? permission.apis.map((api: any) => ({
          method: api.method,
          endpoint: api.endpoint,
        }))
      : [],
  };
};

/**
 * Parses a raw role object from backend to camelCase format.
 * @param role - The raw role object from backend.
 * @returns The parsed role object in camelCase.
 */
export const parseRoleDetails = (role: any) => {
  const allPermissions = Array.isArray(role.permissions)
    ? role.permissions.map(parseRolePermission)
    : [];

  // Filter only the permissions for which 'is_checked=true'
  const assignedPermissions = allPermissions.filter((p: any) => p.isChecked);

  return {
    id: role._id,
    name: role.name,
    displayName: role.display_name,
    description: role.description || "",
    usersCount: role.users_count || 0,
    permissions: assignedPermissions,
    allPermissions: allPermissions,
    permissionsCount: role.permissions_count || assignedPermissions.length,
    createdAt: role.created_at || Date.now(),
    updatedAt: role.updated_at || Date.now(),
    isDeleted: role.is_deleted || false,
    createdBy: role.created_by,
    updatedBy: role.updated_by,
  };
};

/**
 * Parses an array of raw role objects from backend to camelCase format.
 * @param roles - The array of raw role objects from backend.
 * @returns The array of parsed role objects in camelCase.
 */
export const parseRolesList = (roles: any[]) => {
  return roles.map(parseRoleDetails);
};

/**
 * Parses a raw permission object from backend to camelCase format.
 * @param permission - The raw permission object from backend.
 * @returns The parsed permission object in camelCase.
 */
export const parsePermission = (permission: any) => {
  return {
    id: permission._id,
    name: permission.name,
    permission: permission.permission,
    apis: Array.isArray(permission.apis)
      ? permission.apis.map((api: any) => ({
          method: api.method,
          endpoint: api.endpoint,
        }))
      : [],
    createdAt: permission.created_at || Date.now(),
    updatedAt: permission.updated_at || Date.now(),
    isDeleted: permission.is_deleted || false,
    createdBy: permission.created_by,
    updatedBy: permission.updated_by,
  };
};

/**
 * Parses an array of raw permission objects from backend to camelCase format.
 * @param permissions - The array of raw permission objects from backend.
 * @returns The array of parsed permission objects in camelCase.
 */
export const parsePermissionsList = (permissions: any[]) => {
  return permissions.map(parsePermission);
};

export const parseInvitation = (invitation: RawInvitation): Invitation => {
  return {
    id: invitation.id,
    createdAt: invitation.created_at,
    updatedAt: invitation.updated_at,
    invitee: {
      email: invitation.invitee.email,
      appRoles: invitation.invitee.app_roles?.map((role: any) => ({
        id: role._id,
        name: role.name,
        displayName: role.display_name,
      })),
    },
    invitationType: invitation.invitation_type,
    invitedBy: {
      id: invitation.invited_by.id,
      name: invitation.invited_by.name,
      email: invitation.invited_by.email,
    },
    tokenExpiry: invitation.token_expiry,
    userStatus: invitation.user_status,
  };
};

export const parseInvitations = (invitations: any[]): Invitation[] => {
  return invitations.map(parseInvitation);
};

export const parseDevelopmentQuality = (
  response: any
): ProjectDevelopmentQuality[] => {
  return response.map((quality: any) => ({
    id: quality._id,
    projectId: quality.project_id,
    userId: quality.user_id,
    weekStartDate: quality.week_start_date,
    weekEndDate: quality.week_end_date,
    analysisFlags: quality.analysis_flags,
    createdAt: quality.created_at,
    githubUsername: quality.github_username,
    overallGrade: quality.overall_grade,
    summaryText: quality.summary_text,
  }));
};

export const parsePullRequestInsights = (
  response: any
): PullRequestInsights[] => {
  return response.map((pr: any) => ({
    id: pr._id,
    number: pr.number,
    prCreatedAt: pr.pr_created_at,
    prMergedAt: pr.pr_merged_at,
    projectId: pr.project_id,
    title: pr.title,
    userId: pr.user_id,
    llmAnalysis: {
      llmSummary: pr.llm_analysis.llm_summary,
      overallScore: pr.llm_analysis.overall_score,
    },
    sonarAnalysis: {
      bugs: pr.sonar_analysis.bugs,
      codeSmells: pr.sonar_analysis.code_smells,
      vulnerabilities: pr.sonar_analysis.vulnerabilities,
      reliabilityRatingGrade: pr.sonar_analysis.reliability_rating_grade,
      securityRatingGrade: pr.sonar_analysis.security_rating_grade,
      maintainabilityRatingGrade:
        pr.sonar_analysis.maintainability_rating_grade,
      overallRatingGrade: pr.sonar_analysis.overall_rating_grade,
    },
    state: pr.state,
  }));
};

export const parseMeetingInsights = (response: any): MeetingInsights[] => {
  return response.map((insight: any) => ({
    id: insight._id,
    projectId: insight.project_id,
    userId: insight.user_id,
    transcriptId: insight.transcript_id,
    createdAt: insight.created_at,
    summary: insight.summary,
    title: insight.title,
    startTime: insight.start_time,
    endTime: insight.end_time,
    scores: insight.scores,
    reasons: insight.reasons,
  }));
};

export const parsePriorMilestonesFeedback = (response: any) => {
  return response.map((feedback: any) => ({
    id: feedback._id,
    milestoneId: feedback.milestone_id,
    milestoneName: feedback.milestone_name,
    milestoneSequence: feedback.milestone_seq,
    feedbackData: feedback.feedback_results.map((feedbackDataItem: any) => ({
      id: feedbackDataItem._id,
      feedbackResult: parseFeedbackItems(
        feedbackDataItem.feedback_result,
        feedbackDataItem.type
      ),
      giver: {
        id: feedbackDataItem.giver.user_id,
        name: feedbackDataItem.giver.user_type,
      },
      receiver: {
        id:
          feedbackDataItem.receiver.user_id ||
          feedbackDataItem.receiver.team_id,
        userType: feedbackDataItem.receiver.user_type,
      },
    })),
  }));
};

export const parseTalentPlannerInsights = (response: any) => {
  return response.map((insight: any) => ({
    plannerId: insight.planner_id,
    taskId: insight.task_id,
    taskTitle: insight.task_title,
    taskPercentComplete: insight.task_percent_complete,
    taskCreatedTime: insight.task_created_date_time,
    userId: insight.user_id,
    projectId: insight.project_id,
    startDateTime: insight.start_date_time,
    dueDateTime: insight.due_date_time,
    completedDateTime: insight.completed_date_time,
  }));
};
