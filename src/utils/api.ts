const baseUrl = import.meta.env.VITE_APP_BASE_URL;
const sandboxBaseUrl = import.meta.env.VITE_SANDBOX_BASE__URL;

const serviceUrls = {
  // flexAdmin: `${baseUrl}/api/v1`,
  flexAdmin: `${baseUrl}/api/v1`,
  tpm: `${sandboxBaseUrl}/${import.meta.env.VITE_SANDBOX_TPM_PATH}api/v1`,
};

export const routes = {
  flexAdmin: {
    auth: {
      inviteUser: `${serviceUrls.flexAdmin}/invite-user`,
      createSignUpOtp: `${serviceUrls.flexAdmin}/signup/create-otp`,
      verifySignUpOtp: `${serviceUrls.flexAdmin}/signup/verify-otp`,
      signIn: `${serviceUrls.flexAdmin}/admin/sign-in`,
      verifySignInOtp: `${serviceUrls.flexAdmin}/admin/sign-in/verify-otp`,
      signOut: `${serviceUrls.flexAdmin}/admin/sign-out`,
    },
    role: {
      getRoles: `${serviceUrls.flexAdmin}/roles`,
    },
    user: {
      me: `${serviceUrls.flexAdmin}/me`,
    },
    passwordReset: {
      request: `${serviceUrls.flexAdmin}/forgot-password`,
      verify: `${serviceUrls.flexAdmin}/verify-otp-forgot-password`,
      reset: `${serviceUrls.flexAdmin}/reset-password`,
    },
    tenant: {
      selectTenant: `${serviceUrls.flexAdmin}/tenants/select`,
      getTenants: `${serviceUrls.flexAdmin}/tenants`,
      createTenant: `${serviceUrls.flexAdmin}/tenants`,
    },
    projectListing: {
      list: `${serviceUrls.flexAdmin}/projects/list/paginated`,
    },
    team: {
      projectTeam: `${serviceUrls.flexAdmin}/project/:projectId/team`,
    },
    project: {
      getProject: `${serviceUrls.flexAdmin}/project/overview/:projectId`,
    },
  },
  tpm: {
    workflows: {
      list: `${serviceUrls.tpm}/workflows`,
      checkName: `${serviceUrls.tpm}/workflows/check-name`,
      getById: (workflowId: string) =>
        `${serviceUrls.tpm}/workflows/${workflowId}`,
      create: `${serviceUrls.tpm}/workflows`,
    },
    analytics: {
      getByProjectId: (projectId: string) =>
        `${serviceUrls.tpm}/analytics/pull-request/${projectId}`,
    },
  },
};
