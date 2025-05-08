const baseUrl = import.meta.env.VITE_APP_BASE_URL;
const sandboxBaseUrl = import.meta.env.VITE_APP_SANDBOX_BASE_URL;

const serviceUrls = {
  flexAdmin: `${baseUrl}/${import.meta.env.VITE_APP_ADMIN_PATH}/api/v1`,
  tpm: `${sandboxBaseUrl}/${import.meta.env.VITE_APP_SANDBOX_PATH}/api/v1`,
};

export const routes = {
  flexAdmin: {
    auth: {
      createTpaAdmin: `${serviceUrls.flexAdmin}/create-tpa-admin`,
      createOtp: `${serviceUrls.flexAdmin}/create-otp`,
      verifyOtp: `${serviceUrls.flexAdmin}/verify-otp`,
    },
  },
  tpm: {
    workflows: {
      list: `${serviceUrls.tpm}/workflows`,
      checkName: `${serviceUrls.tpm}/workflows/check-name`,
      getById: (workflowId: string) =>
        `${serviceUrls.tpm}/workflows/${workflowId}`,
    },
  },
};
