import axios from "axios";
import { routes } from "@/utils/api";
import { handleError } from "@/utils/error-utils";
import { parseUserDetails } from "@/utils/parsing-utils";

export const createOtpService = async (id: string) => {
  try {
    const response = await axios.post(routes.flexAdmin.auth.createOtp, {
      id: id,
      user_type: "SUPER_ADMIN",
    });
    return response;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while creating Otp"
    );
  }
};

export const verifyOtpService = async (
  id: string,
  otp: string,
  name: string,
  password: string
) => {
  try {
    const response = await axios.post(routes.flexAdmin.auth.verifyOtp, {
      id: id,
      otp: otp,
      name: name,
      password: password,
    });
    return response;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while verifying Otp"
    );
  }
};

export const inviteUserService = async (email: string, roleIds: string[]) => {
  const config = { withCredentials: true };
  try {
    const response = await axios.post(
      routes.flexAdmin.auth.inviteUser,
      {
        email: email,
        role_ids: roleIds,
      },
      config
    );
    return response;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while inviting user"
    );
  }
};

export const getRolesService = async () => {
  const config = { withCredentials: true };
  try {
    const response = await axios.get(routes.flexAdmin.role.getRoles, config);
    return response;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching roles"
    );
  }
};

export const getUserDetailsService = async () => {
  const config = { withCredentials: true };
  try {
    const response = await axios.get(routes.flexAdmin.user.me, config);
    return parseUserDetails(response.data);
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching roles"
    );
  }
};

export const requestPasswordResetService = async (email: string) => {
  try {
    const response = await axios.post(routes.flexAdmin.passwordReset.request, {
      email: email,
    });
    return response;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while requesting password reset"
    );
  }
};
export const verifyPasswordResetOtpService = async (
  userId: string,
  otp: string
) => {
  try {
    const response = await axios.post(routes.flexAdmin.passwordReset.verify, {
      user_id: userId,
      otp: otp,
    });
    return response;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while verifying password reset Otp"
    );
  }
};

export const resetPasswordService = async (
  userId: string,
  newPassword: string
) => {
  try {
    const response = await axios.post(routes.flexAdmin.passwordReset.reset, {
      user_id: userId,
      new_password: newPassword,
    });
    return response;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while resetting password"
    );
  }
};
