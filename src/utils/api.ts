const baseUrl = import.meta.env.VITE_APP_BASE_URL;
const sandboxBaseUrl = import.meta.env.VITE_SANDBOX_BASE_URL;

const serviceUrls = {
  flexAdmin: `${baseUrl}/api/v1`,
  tpm: `${sandboxBaseUrl}/${import.meta.env.VITE_SANDBOX_TPM_PATH}api/v1`,
};

export const routes = {
  flexAdmin: {
    dashboard: {
      stats: `${serviceUrls.flexAdmin}/dashboard/stats`,
    },
    auth: {
      inviteUser: `${serviceUrls.flexAdmin}/users/invite`,
      validateInvitationToken: `${serviceUrls.flexAdmin}/auth/sign-up/validate-invitation`,
      createSignUpOtp: `${serviceUrls.flexAdmin}/auth/sign-up/create-otp`,
      verifySignUpOtp: `${serviceUrls.flexAdmin}/auth/sign-up/verify-otp`,
      signIn: `${serviceUrls.flexAdmin}/auth/sign-in`,
      verifySignInOtp: `${serviceUrls.flexAdmin}/auth/sign-in/verify-otp`,
      signOut: `${serviceUrls.flexAdmin}/auth/sign-out`,
    },
    role: {
      getRoles: `${serviceUrls.flexAdmin}/roles`,
    },
    user: {
      me: `${serviceUrls.flexAdmin}/users/me`,
      update: (userId: string) => `${serviceUrls.flexAdmin}/users/${userId}`,
      delete: (userId: string) => `${serviceUrls.flexAdmin}/users/${userId}`,
      search: `${serviceUrls.flexAdmin}/users`,
      getSasToken: `${serviceUrls.flexAdmin}/users/sas-token`,
      editUserProfile: `${serviceUrls.flexAdmin}/users/me`,
      uploadAvatar: `${serviceUrls.flexAdmin}/users/avatar/upload-url`,
      getUserActivity: `${serviceUrls.flexAdmin}/users/activities`,
      invitations: `${serviceUrls.flexAdmin}/invitations`,
      revokeInvitation: (invitationId: string) =>
        `${serviceUrls.flexAdmin}/invitations/${invitationId}/revoke`,
      resendInvitation: (invitationId: string) =>
        `${serviceUrls.flexAdmin}/invitations/${invitationId}/resend`,
    },
    passwordReset: {
      request: `${serviceUrls.flexAdmin}/forgot-password`,
      verify: `${serviceUrls.flexAdmin}/forgot-password/verify-otp`,
      reset: `${serviceUrls.flexAdmin}/reset-password`,
    },
    tenant: {
      selectTenant: `${serviceUrls.flexAdmin}/tenants/select`,
      getTenants: `${serviceUrls.flexAdmin}/tenants`,
      createTenant: `${serviceUrls.flexAdmin}/tenants`,
      updateTenant: (tenantId: string) =>
        `${serviceUrls.flexAdmin}/tenants/${tenantId}`,
      deleteTenant: (tenantId: string) =>
        `${serviceUrls.flexAdmin}/tenants/${tenantId}`,
    },
    projectListing: {
      list: `${serviceUrls.flexAdmin}/projects/list/paginated`,
    },
    team: {
      projectTeam: (projectId: string) =>
        `${serviceUrls.flexAdmin}/project/${projectId}/team`,
    },
    project: {
      getProject: (projectId: string) =>
        `${serviceUrls.flexAdmin}/project/overview/${projectId}`,
      getProjectMeetings: (projectId: string) =>
        `${serviceUrls.flexAdmin}/project/${projectId}/meetings/paginated`,
      getProjectPullRequests: (projectId: string) =>
        `${serviceUrls.flexAdmin}/project/${projectId}/pull-requests/paginated`,
      getPullRequestCounts: (projectId: string) =>
        `${serviceUrls.flexAdmin}/project/${projectId}/pull-requests-count`,
      getDocumentDownloadUrl: `${serviceUrls.flexAdmin}/project/download-url`,
      getProjectFeedbacks: (projectId: string) =>
        `${serviceUrls.flexAdmin}/project/${projectId}/feedbacks`,
      getProjectMilestones: (projectId: string) =>
        `${serviceUrls.flexAdmin}/project/${projectId}/milestones`,
      getMeetingAttendance: (projectId: string, userId: string) =>
        `${serviceUrls.flexAdmin}/project/${projectId}/meeting-attendance/${userId}/paginated`,
      getMeetingAttendanceStats: (projectId: string, userId: string) =>
        `${serviceUrls.flexAdmin}/project/${projectId}/meeting-stats/${userId}`,
      getTaskPlanner: (projectId: string, userId: string) =>
        `${serviceUrls.flexAdmin}/project/${projectId}/task-planner/${userId}/paginated`,
      getTaskPlannerStats: (projectId: string, userId: string) =>
        `${serviceUrls.flexAdmin}/project/${projectId}/task-planner-stats/${userId}`,
      getProjectTeamMemberDetails: (projectId: string, userId: string) =>
        `${serviceUrls.flexAdmin}/project/${projectId}/team/${userId}`,
      getFeedbackData: `${serviceUrls.flexAdmin}/project/feedback-data`,
      getPullRequestInsights: (
        projectId: string,
        milestoneId: string,
        userId: string
      ) =>
        `${serviceUrls.flexAdmin}/project/${projectId}/milestone/${milestoneId}/team/${userId}/github-analysis`,
      getMeetingInsights: (
        projectId: string,
        milestoneId: string,
        userId: string
      ) =>
        `${serviceUrls.flexAdmin}/project/${projectId}/milestone/${milestoneId}/team/${userId}/meetings-analysis`,
      getMilestoneInsightsSelectedDateRange: (
        projectId: string,
        milestoneId: string
      ) =>
        `${serviceUrls.flexAdmin}/project/${projectId}/milestone/${milestoneId}/team/selected-analysis-range`,
      getTalentPlannerInsights: (
        projectId: string,
        milestoneId: string,
        userId: string
      ) =>
        `${serviceUrls.flexAdmin}/project/${projectId}/milestone/${milestoneId}/team/${userId}/task-planner`,
      getPriorMilestonesFeedback: (projectId: string, milestoneId: string) =>
        `${serviceUrls.flexAdmin}/project/${projectId}/milestone/${milestoneId}/team/prior-milestones-feedback`,
      exportFeedbackResults: (projectId: string) =>
        `${serviceUrls.flexAdmin}/project/${projectId}/export-feedback-results`,
    },
    todo: {
      createTodo: `${serviceUrls.flexAdmin}/todos/todo`,
      getTodos: `${serviceUrls.flexAdmin}/todos/todo`,
      updateTodo: (todoId: string) =>
        `${serviceUrls.flexAdmin}/todos/${todoId}`,
      deleteTodo: (todoId: string) =>
        `${serviceUrls.flexAdmin}/todos/${todoId}`,
    },
    roles: {
      getRoles: `${serviceUrls.flexAdmin}/roles/paginated`,
      createRole: `${serviceUrls.flexAdmin}/roles`,
      deleteRole: `${serviceUrls.flexAdmin}/roles`,
      updateRole: `${serviceUrls.flexAdmin}/roles`,
    },
    permissions: {
      getPermissions: `${serviceUrls.flexAdmin}/permissions`,
    },
    developmentQuality: {
      getDevelopmentQuality: (projectId: string, userId: string) =>
        `${serviceUrls.flexAdmin}/project/${projectId}/pull-request-quality/${userId}`,
    },
  },
  tpm: {
    workflows: {
      list: `${serviceUrls.tpm}/workflows`,
      checkName: `${serviceUrls.tpm}/workflows/check-name`,
      getById: (workflowId: string) =>
        `${serviceUrls.tpm}/workflows/${workflowId}`,
      create: `${serviceUrls.tpm}/workflows`,
      getUploadUrl: `${serviceUrls.tpm}/workflows/excel/upload-url`,
      getDownloadUrl: `${serviceUrls.tpm}/workflows/download/url`,
      getTalents: (workflowId: string) =>
        `${serviceUrls.tpm}/workflows/${workflowId}/talents`,
      startEvaluation: (workflowId: string) =>
        `${serviceUrls.tpm}/workflows/${workflowId}/evaluation/start`,
      startTeamFormation: (workflowId: string) =>
        `${serviceUrls.tpm}/workflows/${workflowId}/team-formation/start`,
      getTeamFormationResults: (workflowId: string) =>
        `${serviceUrls.tpm}/workflows/${workflowId}/team-formation/results`,
    },
    analytics: {
      getByProjectId: (projectId: string) =>
        `${serviceUrls.tpm}/analytics/pull-request/${projectId}`,
    },
  },
};
