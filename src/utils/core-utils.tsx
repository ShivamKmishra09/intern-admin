import { toast, ToastOptions } from "react-hot-toast";
import { ToastType } from "@/constraints/enums/core-enums";
import CustomToast from "@/components/common/toasts/CustomToast";
import { v4 as uuidv4 } from "uuid";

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
