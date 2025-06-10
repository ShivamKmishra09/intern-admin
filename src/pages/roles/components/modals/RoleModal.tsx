import React, { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CustomInfo } from "@trumio/trumio-design-system";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import { RoleModalProps } from "@/constraints/types/role-types";
import { PermissionCategory } from "../PermissionCategory";
import { createRoleService, updateRoleService } from "@/services/roles-service";
import { useForm, Controller, SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";
import { RoleFormData } from "@/constraints/types/role-types";
import { useRoleStore } from "@/stores/roles-store";

const { populateRoles } = useRoleStore();

const roleSchema = yup
  .object({
    name: yup
      .string()
      .required("Role name is required")
      .matches(
        /^[A-Z_]+$/,
        "Role name can only contain uppercase letters and underscores"
      ),
    displayName: yup
      .string()
      .required("Display name is required")
      .matches(
        /^[A-Za-z\s]+$/,
        "Display name can only contain letters and spaces"
      ),
    description: yup.string().default(""),
    permissions: yup
      .array()
      .of(yup.string().required())
      .required("At least one permission is required"),
  })
  .required();

export const RoleModal: React.FC<RoleModalProps> = ({
  isOpen,
  onOpenChange,
  role,
  onSave,
  availablePermissions,
  isLoadingPermissions,
}) => {
  const {
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
    setValue,
    watch,
  } = useForm<RoleFormData>({
    resolver: yupResolver(roleSchema),
    defaultValues: {
      name: "",
      displayName: "",
      description: "",
      permissions: [],
    },
  });

  useEffect(() => {
    if (role) {
      const permissionsToUse = role.allPermissions || role.permissions;
      const checkedPermissionIds = permissionsToUse
        .filter((p) => p.isChecked)
        .map((p) => p.id);

      reset({
        name: role.name,
        displayName: role.displayName,
        description: role.description,
        permissions: checkedPermissionIds,
      });
    } else {
      reset({
        name: "",
        displayName: "",
        description: "",
        permissions: [],
      });
    }
  }, [role, isOpen, reset]);

  const handlePermissionToggle = (permissionId: string) => {
    const currentPermissions = watch("permissions");
    if (currentPermissions.includes(permissionId)) {
      setValue(
        "permissions",
        currentPermissions.filter((p) => p !== permissionId)
      );
    } else {
      setValue("permissions", [...currentPermissions, permissionId]);
    }
  };

  const onSubmit: SubmitHandler<RoleFormData> = async (data) => {
    try {
      let savedRole;

      if (role) {
        savedRole = await updateRoleService(role.id, {
          name: data.name,
          displayName: data.displayName,
          description: data.description,
          permissions: data.permissions,
        });
      } else {
        savedRole = await createRoleService({
          name: data.name,
          displayName: data.displayName,
          description: data.description,
          permissions: data.permissions,
        });
      }
      populateRoles({ force: true });
      onSave(savedRole);
      onOpenChange(false);
    } catch (error) {
      showToastMessage(
        ToastType.ERROR,
        `Failed to ${role ? "update" : "create"} role`
      );
    }
  };

  const allPermissionsByCategory: Record<string, any[]> = {};
  availablePermissions.forEach((permission) => {
    const category = permission.permission.split(".")[0] || "general";
    if (!allPermissionsByCategory[category]) {
      allPermissionsByCategory[category] = [];
    }
    allPermissionsByCategory[category].push(permission);
  });

  if (!isOpen) return null;

  return (
    <TooltipProvider>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">
                {role ? "Edit Role" : "Add New Role"}
              </h2>
              <Button variant="ghost" onClick={() => onOpenChange(false)}>
                &times;
              </Button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <label className="block text-sm font-medium text-gray-700">
                    Role Name
                  </label>
                  <Tooltip>
                    <TooltipTrigger>
                      <CustomInfo color="#6E6B7B" height={16} width={16} />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>
                        Role name can only contain uppercase letters (A-Z) and
                        underscores (_)
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </div>
                <Controller
                  name="name"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      placeholder="Enter role name (e.g., ADMIN)"
                      disabled={isSubmitting}
                      className={errors.name ? "border-red-500" : ""}
                    />
                  )}
                />
                {errors.name && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <div className="flex items-center gap-2 mb-1">
                  <label className="block text-sm font-medium text-gray-700">
                    Display Name
                  </label>
                  <Tooltip>
                    <TooltipTrigger>
                      <CustomInfo color="#6E6B7B" height={16} width={16} />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>
                        Display name can only contain letters (A-Z, a-z) and
                        spaces
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </div>
                <Controller
                  name="displayName"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      placeholder="Enter display name (e.g., Admin)"
                      disabled={isSubmitting}
                      className={errors.displayName ? "border-red-500" : ""}
                    />
                  )}
                />
                {errors.displayName && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.displayName.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <Controller
                  name="description"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      placeholder="Enter role description"
                      disabled={isSubmitting}
                    />
                  )}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Permissions
                </label>
                {isLoadingPermissions ? (
                  <div className="border border-gray-200 rounded-lg p-4 space-y-3">
                    <div className="h-5 w-24 rounded bg-gray-200 animate-pulse" />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="flex items-center">
                          <div className="h-4 w-4 mr-2 rounded bg-gray-200 animate-pulse" />
                          <div className="h-4 w-32 rounded bg-gray-200 animate-pulse" />
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="border border-gray-200 rounded-lg p-4 max-h-60 overflow-y-auto">
                      {Object.entries(allPermissionsByCategory).map(
                        ([category, permissions]) => (
                          <PermissionCategory
                            key={category}
                            category={category}
                            permissions={permissions}
                            selectedPermissions={watch("permissions")}
                            onChange={handlePermissionToggle}
                            readOnly={false}
                          />
                        )
                      )}
                    </div>
                    {errors.permissions && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.permissions.message}
                      </p>
                    )}
                  </>
                )}
              </div>

              <div className="flex justify-end gap-2 mt-6">
                <Button
                  variant="outline"
                  onClick={() => onOpenChange(false)}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                <PrimaryButton
                  onClick={handleSubmit(onSubmit)}
                  disabled={isSubmitting || isLoadingPermissions}
                >
                  {isSubmitting
                    ? "Saving..."
                    : role
                      ? "Save Changes"
                      : "Create Role"}
                </PrimaryButton>
              </div>
            </form>
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
};
