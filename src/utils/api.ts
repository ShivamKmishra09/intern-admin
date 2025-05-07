const baseUrl = import.meta.env.VITE_APP_BASE_URL;

const serviceUrls = {
  flexAdmin: `${baseUrl}/${import.meta.env.VITE_APP_ADMIN_PATH}/api/v1`,
};

export const routes = {
  flexAdmin: {
    auth: {
      createTpaAdmin: `${serviceUrls.flexAdmin}/create-tpa-admin`,
      createOtp: `${serviceUrls.flexAdmin}/create-otp`,
      verifyOtp: `${serviceUrls.flexAdmin}/verify-otp`,
    },
  },
  sandbox: {},
};
