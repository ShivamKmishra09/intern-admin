import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import SecondaryButton from "@/components/common/buttons/SecondaryButton";
import {
  PermissionsModalProps,
  RolePermission,
} from "@/constraints/types/role-types";
import { PermissionCategory } from "../PermissionCategory";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";
import { updateRoleService } from "@/services/roles-service";
import { useRoleStore } from "@/stores/roles-store";

export const PermissionsModal: React.FC<PermissionsModalProps> = ({
  isOpen,
  onOpenChange,
  role,
  onSave,
  readOnly = false,
}) => {
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);
  const { populateRoles } = useRoleStore();
  useEffect(() => {
    if (role) {
      // Use allPermissions when permission count > 0, otherwise fall back to permissions (no permissions are assigned)
      const permissionsToUse = role.permissions;
      const checkedPermissions = permissionsToUse
        .filter((p) => p.isChecked)
        .map((p) => p.id);
      setSelectedPermissions(checkedPermissions);
    }
  }, [role]);

  const handlePermissionToggle = (permissionId: string) => {
    setSelectedPermissions((prev) =>
      prev.includes(permissionId)
        ? prev.filter((p) => p !== permissionId)
        : [...prev, permissionId]
    );
  };

  const handleSave = async () => {
    if (!role || !onSave) {
      onOpenChange(false);
      return;
    }

    try {
      const updatedRole = await updateRoleService(role.id, {
        name: role.name,
        displayName: role.displayName,
        description: role.description,
        permissions: selectedPermissions,
      });
      populateRoles({ force: true });
      onSave(updatedRole);
      onOpenChange(false);
    } catch (error) {
      showToastMessage(ToastType.ERROR, "Failed to update role");
    }
  };

  const permissionsByCategory: Record<string, RolePermission[]> = {};
  if (!isOpen || !role) return <></>;

  const permissionsToShow = role.permissions;
  permissionsToShow.forEach((permission) => {
    const category = permission.permission.split(".")[0] || "general";
    if (!permissionsByCategory[category]) {
      permissionsByCategory[category] = [];
    }
    permissionsByCategory[category].push(permission);
  });

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">
              {readOnly
                ? `Permissions for ${role.displayName}`
                : `Edit Permissions for ${role.displayName}`}
            </h2>
            <Button variant="ghost" onClick={() => onOpenChange(false)}>
              &times;
            </Button>
          </div>

          <div className="mb-4">
            <p className="text-gray-500 text-sm">{role.description}</p>
          </div>

          <div className="border-t border-gray-200 pt-4">
            {Object.entries(permissionsByCategory).map(
              ([category, permissions]) => (
                <PermissionCategory
                  key={category}
                  category={category}
                  permissions={permissions}
                  selectedPermissions={selectedPermissions}
                  onChange={readOnly ? undefined : handlePermissionToggle}
                  readOnly={readOnly}
                />
              )
            )}
          </div>

          <div className="flex justify-end gap-2 mt-6">
            <SecondaryButton onClick={() => onOpenChange(false)} error>
              {readOnly ? "Close" : "Cancel"}
            </SecondaryButton>
            {!readOnly && (
              <PrimaryButton onClick={handleSave}>Save Changes</PrimaryButton>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
