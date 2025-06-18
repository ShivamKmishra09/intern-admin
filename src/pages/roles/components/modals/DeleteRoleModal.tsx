import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { DeleteRoleModalProps } from "@/constraints/types/role-types";
import { deleteRoleService } from "@/services/roles-service";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";
import { useRoleStore } from "@/stores/roles-store";
import SecondaryButton from "@/components/common/buttons/SecondaryButton";

export const DeleteRoleModal: React.FC<DeleteRoleModalProps> = ({
  isOpen,
  onOpenChange,
  role,
  onConfirm,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const { populateRoles } = useRoleStore();

  const handleConfirm = async () => {
    if (!role) return;

    setIsLoading(true);
    try {
      await deleteRoleService(role.id);
      populateRoles({ force: true });
      onConfirm(role.id);
      onOpenChange(false);
    } catch (error) {
      showToastMessage(ToastType.ERROR, "Failed to delete role");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen || !role) return <></>;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Delete Role</h2>
            <Button variant="ghost" onClick={() => onOpenChange(false)}>
              &times;
            </Button>
          </div>

          <div className="mb-6">
            <p className="text-gray-700">
              Are you sure you want to delete the role{" "}
              <strong>{role.displayName}</strong>?
            </p>
            {role.usersCount > 0 && (
              <p className="text-red-600 mt-2">
                Warning: This role is currently assigned to {role.usersCount}{" "}
                users. Deleting it will remove these permissions from those
                users.
              </p>
            )}
          </div>

          <div className="flex justify-end gap-2">
            <SecondaryButton
              error
              onClick={() => onOpenChange(false)}
              disabled={isLoading}
            >
              Cancel
            </SecondaryButton>
            <Button
              variant="destructive"
              onClick={handleConfirm}
              disabled={isLoading}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              {isLoading ? "Deleting..." : "Delete Role"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
