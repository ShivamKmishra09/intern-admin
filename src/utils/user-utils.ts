import { inviteUserService } from "@/services/auth-service";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";

export const handleUserInvitation = async (
  email: string,
  roles: string[],
  onSuccess?: () => void
) => {
  try {
    const response = await inviteUserService(email, roles);
    showToastMessage(
      ToastType.SUCCESS,
      response?.data.message || "User Invited Successfully"
    );
    onSuccess?.();
    return response;
  } catch (error: unknown) {
    showToastMessage(
      ToastType.ERROR,
      error instanceof Error
        ? error.message
        : "An error occurred while fetching recognition stats"
    );
  }
};
