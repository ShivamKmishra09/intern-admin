import { toast, ToastOptions } from "react-hot-toast";
import { ToastType } from "@/constraints/enums/core-enums";
import CustomToast from "@/components/common/toasts/CustomToast";
import { v4 as uuidv4 } from "uuid";
import { useRoleStore } from "@/stores/roles-store";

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

export const getTextByRoles = (roleIds: string[]) => {
  const availableRoles = useRoleStore((state) => state.roles);
  const isRolesLoading = useRoleStore((state) => state.isRolesLoading);
  const populateRoles = useRoleStore((state) => state.populateRoles);

  if (!availableRoles.length && !isRolesLoading) {
    populateRoles();
  }

  // Map roleIds to role names
  const roleNames = roleIds
    .map((id) => {
      const role = availableRoles.find((role) => role.id === id);
      return role ? role.name : null;
    })
    .filter(Boolean);

  return roleNames.join(", ");
};
