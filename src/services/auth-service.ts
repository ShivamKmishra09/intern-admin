import axios from "axios";
import { routes } from "@/utils/api";
import { handleError } from "@/utils/error-utils";
import { parseRoles } from "@/utils/parsing-utils";

export const validateInvitationService = async (invitationToken: string) => {
  try {
    const response = await axios.post(
      routes.flexAdmin.auth.validateInvitationToken,
      { invitation_token: invitationToken }
    );
    return response;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while validating invitation token"
    );
  }
};

/**
 * Sends a request to create an OTP for the given user ID.
 * @param id - The user ID for which to create the OTP.
 * @returns The Axios response or undefined if an error occurs.
 */
export const createOtpService = async (invitationId: string) => {
  try {
    const response = await axios.post(routes.flexAdmin.auth.createSignUpOtp, {
      invitation_id: invitationId,
    });
    return response;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while creating Otp"
    );
  }
};

/**
 * Verifies the OTP for a user during signup.
 * @param otp - The OTP to verify.
 * @param name - The user's name.
 * @param password - The user's password.
 * @param phone - The user's phone number.
 * @param countryCode - The country code of the user's phone number.
 * @param invitationToken - The invitation token for the user.
 * @returns The Axios response or undefined if an error occurs.
 */
export const verifyOtpService = async (
  otp: string,
  name: string,
  password: string,
  phone: string,
  countryCode: string,
  invitationToken: string
) => {
  try {
    const config = { withCredentials: true };
    const response = await axios.post(
      routes.flexAdmin.auth.verifySignUpOtp,
      {
        otp: otp,
        name: name,
        password: password,
        phone: phone,
        country_code: countryCode,
        invitation_token: invitationToken,
      },
      config
    );
    return response;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while verifying Otp"
    );
  }
};

/**
 * Invites a user by email and assigns roles.
 * @param email - The email address of the user to invite.
 * @param roleIds - An array of role IDs to assign.
 * @returns The Axios response or undefined if an error occurs.
 */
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

/**
 * Fetches the list of roles from the backend.
 * @returns The Axios response or undefined if an error occurs.
 */
export const getRolesService = async () => {
  const config = { withCredentials: true };
  try {
    const response = await axios.get(routes.flexAdmin.role.getRoles, config);
    const roles = parseRoles(response.data.data.data);
    return roles;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching roles"
    );
  }
};

/**
 * Requests a password reset for the given email address.
 * @param email - The email address to send the password reset OTP to.
 * @returns The Axios response or undefined if an error occurs.
 */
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

/**
 * Verifies the OTP for password reset.
 * @param email - The user email.
 * @param otp - The OTP to verify.
 * @returns The Axios response or undefined if an error occurs.
 */
export const verifyPasswordResetOtpService = async (
  email: string,
  otp: string
) => {
  try {
    const response = await axios.post(routes.flexAdmin.passwordReset.verify, {
      email: email,
      code: otp,
    });
    return response;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while verifying password reset Otp"
    );
  }
};

/**
 * Resets the password for a user.
 * @param email - The user email.
 * @param newPassword - The new password to set.
 * @returns The Axios response or undefined if an error occurs.
 */
export const resetPasswordService = async (
  email: string,
  newPassword: string
) => {
  try {
    const response = await axios.post(routes.flexAdmin.passwordReset.reset, {
      email: email,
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

/**
 * Signs in a user with email and password.
 * @param email - The user's email address.
 * @param password - The user's password.
 * @returns The Axios response or undefined if an error occurs.
 */
export const signInService = async (email: string, password: string) => {
  const config = { withCredentials: true };
  try {
    const response = await axios.post(
      routes.flexAdmin.auth.signIn,
      {
        email: email,
        password: password,
      },
      config
    );
    return response;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while signing in"
    );
  }
};

/**
 * Verifies the OTP for sign-in.
 * @param email - The user's email address.
 * @param otp - The OTP to verify.
 * @returns The Axios response or undefined if an error occurs.
 */
export const verifySignInOtpService = async (email: string, otp: string) => {
  const config = { withCredentials: true };
  try {
    const response = await axios.post(
      routes.flexAdmin.auth.verifySignInOtp,
      {
        email: email,
        code: otp,
      },
      config
    );
    return response;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while verifying sign in Otp"
    );
  }
};

/**
 * Signs out the currently authenticated user.
 * @returns The Axios response or undefined if an error occurs.
 */
export const signOutService = async () => {
  try {
    const response = await axios.delete(routes.flexAdmin.auth.signOut, {
      withCredentials: true,
    });
    return response;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while signing out"
    );
  }
};

/**
 * Revokes an invitation by setting its status to REVOKED.
 * @param invitationId - The ID of the invitation to revoke.
 * @returns The Axios response or undefined if an error occurs.
 */
export const revokeInvitationService = async (invitationId: string) => {
  const config = { withCredentials: true };
  try {
    const response = await axios.post(
      `${routes.flexAdmin.user.revokeUser}/${invitationId}/revoke`,
      undefined,
      config
    );
    return response;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while revoking invitation"
    );
  }
};

/**
 * Resends an invitation by sending the invitation email again.
 * @param user - The ID of the user for invitation to resend.
 * @returns The Axios response or undefined if an error occurs.
 */
export const resendInvitationService = async (userId: string) => {
  const config = { withCredentials: true };
  try {
    const response = await axios.post(
      `${routes.flexAdmin.user.resendInvitation}/${userId}/resend`,
      undefined,
      config
    );
    return response;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while resending invitation"
    );
  }
};
