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
    const isSuccess = response?.status === 200;
    const message = isSuccess
      ? response.data.message
      : response?.data.message || "Failed to invite user";
    const toastType = isSuccess ? ToastType.SUCCESS : ToastType.ERROR;

    showToastMessage(toastType, message);
    if (isSuccess && onSuccess) {
      onSuccess();
    }
    return response;
  } catch (error) {
    showToastMessage(ToastType.ERROR, "An error occurred while inviting user");
  }
};
