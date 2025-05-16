import { toast, ToastOptions } from "react-hot-toast";
import { ToastType } from "@/constraints/enums/core-enums";
import CustomToast from "@/components/common/toasts/CustomToast";
import { v4 as uuidv4 } from "uuid";
import { useCoreStore } from "@/stores/core-store";
import { useRoleStore } from "@/stores/roles-store";
import { signOutService } from "@/services/auth-service";
import routes from "@/routes";
import { Roles } from "@/constraints/types/core-types";

/**
 * Displays a toast message with appropriate styling based on the message type.
 * @param type - The type of toast message (ERROR, SUCCESS, or default).
 * @param message - The content of the toast message.
 */
export const showToastMessage = (type: ToastType, message: string) => {
  const toastId = uuidv4();

  const options: ToastOptions = {
    position: "top-center",
    duration: 6000,
    id: toastId,
  };

  toast.custom(
    <CustomToast type={type} toastId={toastId} description={message} />,
    { ...options, icon: null }
  );
};

/**
 * Returns a comma-separated string of role names for the given role IDs.
 * @param roleIds - Array of role IDs.
 * @param availableRoles - Array of available role objects.
 */
export const getTextByRoles = (
  roleIds: string[],
  availableRoles: Roles[] = []
) => {
  if (!Array.isArray(availableRoles)) return "";

  const roleNames = roleIds
    .map((id) => {
      const role = availableRoles.find((role) => role.id === id);
      return role ? role.name : null;
    })
    .filter(Boolean);

  return roleNames.join(", ");
};

/**
 * Performs the full logout process: API call, store reset, storage clear, toast, and navigation.
 * @param navigate - The navigation function from useNavigate.
 * @param setIsLoggingOut - Optional setter for loading state.
 */
export const logout = async (
  navigate: (path: string) => void,
  setIsLoggingOut?: (val: boolean) => void
) => {
  if (setIsLoggingOut) setIsLoggingOut(true);
  try {
    const response = await signOutService();
    if (!response || response.status !== 200) {
      showToastMessage(
        ToastType.ERROR,
        response?.data?.message || "Logout failed"
      );
      if (setIsLoggingOut) setIsLoggingOut(false);
      return;
    }
    showToastMessage(
      ToastType.SUCCESS,
      response.data?.message || "Logged out successfully"
    );
    useCoreStore.getState().resetStore();
    useRoleStore.getState().resetStore?.();
    localStorage.clear();
    sessionStorage.clear();
    navigate(routes.signin.path);
  } catch (error: unknown) {
    showToastMessage(
      ToastType.ERROR,
      error instanceof Error
        ? error.message
        : "An unexpected error occurred while logging out"
    );
  } finally {
    if (setIsLoggingOut) setIsLoggingOut(false);
  }
};
