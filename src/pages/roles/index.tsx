import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@trumio/trumio-design-system";
import { Input } from "@/components/ui/input";
import {
  Search,
  Plus,
  ArrowLeft,
  Edit,
  Trash2,
  Shield,
  Info,
} from "react-feather";
import { Button } from "@/components/ui/button";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import TextButton from "@/components/common/buttons/TextButton";
import { Badge } from "@/components/ui/badge";
import PaginatedList from "@/components/common/lists/PaginatedList";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import routes from "@/routes";
import {
  Role,
  RolePermission,
  getRolesService,
  createRoleService,
  updateRoleService,
  deleteRoleService,
} from "@/services/roles-service";
import { getPermissionsService } from "@/services/core-service";
import { ParsedPaginatedData } from "@/constraints/types/core-types";
import { handleError } from "@/utils/error-utils";
import { useDebounce } from "@/hooks/useDebounce";

// CustomInfo Component
interface CustomInfoProps {
  color?: string;
  height?: number;
  width?: number;
  className?: string;
}

const CustomInfo: React.FC<CustomInfoProps> = ({
  color = "#6E6B7B",
  height = 24,
  width = 24,
  className = "",
}) => {
  return (
    <Info color={color} size={Math.min(height, width)} className={className} />
  );
};

// Validation functions
const validateRoleName = (name: string): boolean => {
  return /^[A-Z_]+$/.test(name);
};

const validateDisplayName = (displayName: string): boolean => {
  return /^[A-Za-z\s]+$/.test(displayName);
};

// Search Bar Component
interface SearchBarProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  onAddClick: () => void;
}

const SearchBar: React.FC<SearchBarProps> = ({
  searchTerm,
  setSearchTerm,
  onAddClick,
}) => {
  return (
    <div className="flex items-center mb-4 gap-4">
      <div className="relative flex-1">
        <Search
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
          size={18}
        />
        <Input
          placeholder="Search roles..."
          className="pl-10"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <PrimaryButton onClick={onAddClick}>
        <Plus size={16} />
        <span className="hidden sm:inline">Add Role</span>
      </PrimaryButton>
    </div>
  );
};

// Role Card Component
interface RoleCardProps {
  role: Role;
  onEdit: (role: Role) => void;
  onDelete: (role: Role) => void;
  onViewPermissions: (role: Role) => void;
}

const RoleCard: React.FC<RoleCardProps> = ({
  role,
  onEdit,
  onDelete,
  onViewPermissions,
}) => {
  return (
    <Card className="bg-white overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200">
      <CardHeader className="p-4 pb-2">
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-medium text-lg">{role.displayName}</h3>
              <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                {role.usersCount} users
              </Badge>
            </div>
            <p className="text-sm text-gray-500 mt-1">{role.description}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-2">
        <div className="flex items-center justify-between mt-2">
          <div className="text-sm text-gray-500">
            {role.permissionsCount} permissions
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="text-blue-600 border-blue-200 hover:bg-blue-50"
              onClick={() => onViewPermissions(role)}
            >
              <Shield size={14} className="mr-1" />
              Permissions
            </Button>
            <Button variant="outline" size="sm" onClick={() => onEdit(role)}>
              <Edit size={14} className="mr-1" />
              Edit
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="text-red-600 border-red-200 hover:bg-red-50"
              onClick={() => onDelete(role)}
            >
              <Trash2 size={14} className="mr-1" />
              Delete
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const RoleCardSkeleton: React.FC = () => {
  return (
    <Card className="bg-white overflow-hidden border border-gray-100 shadow-sm">
      <CardHeader className="p-4 pb-2">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              {/* Role display name skeleton - matches text-lg font-medium */}
              <Skeleton.Box className="h-6 w-40 rounded" />
              {/* User count badge skeleton - matches small badge */}
              <Skeleton.Box className="h-5 w-16 rounded-full" />
            </div>
            {/* Role description skeleton - matches text-sm */}
            <Skeleton.Box className="h-4 w-64 rounded mt-1" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-2">
        <div className="flex items-center justify-between mt-2">
          {/* Permissions count text skeleton */}
          <Skeleton.Box className="h-4 w-24 rounded" />
          <div className="flex gap-2">
            {/* Action buttons skeleton - matches button sizes */}
            <Skeleton.Box className="h-8 w-20 rounded" />
            <Skeleton.Box className="h-8 w-12 rounded" />
            <Skeleton.Box className="h-8 w-14 rounded" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

// Permission Category Component
interface PermissionCategoryProps {
  category: string;
  permissions: RolePermission[];
  selectedPermissions: string[];
  onChange?: (permission: string) => void;
  readOnly?: boolean;
}

const PermissionCategory: React.FC<PermissionCategoryProps> = ({
  category,
  permissions,
  selectedPermissions,
  onChange,
  readOnly = false,
}) => {
  return (
    <div className="mb-4">
      <h3 className="font-medium text-gray-700 mb-2 capitalize">{category}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {permissions.map((permission) => (
          <div key={permission.id} className="flex items-center">
            <input
              type="checkbox"
              id={permission.id}
              checked={selectedPermissions.includes(permission.id)}
              onChange={() => onChange && onChange(permission.id)}
              disabled={readOnly}
              className="mr-2 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
            />
            <label
              htmlFor={permission.id}
              className="text-sm text-gray-600"
              title={permission.permission}
            >
              {permission.name}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
};

// Permissions Modal Component
interface PermissionsModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  role: Role | null;
  onSave?: (role: Role) => void;
  readOnly?: boolean;
}

const PermissionsModal: React.FC<PermissionsModalProps> = ({
  isOpen,
  onOpenChange,
  role,
  onSave,
  readOnly = false,
}) => {
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);

  useEffect(() => {
    if (role) {
      setSelectedPermissions(role.permissions.map((p) => p.id));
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
    if (role && onSave) {
      try {
        const updatedRole = await updateRoleService(role.id, {
          name: role.name,
          displayName: role.displayName,
          description: role.description,
          permissions: selectedPermissions,
        });
        onSave(updatedRole);
      } catch (error) {
        handleError(error as Error, "Failed to update role permissions");
      }
    }
    onOpenChange(false);
  };

  const permissionsByCategory: Record<string, RolePermission[]> = {};

  if (role) {
    role.permissions.forEach((permission) => {
      const category = permission.permission.split(".")[0] || "general";
      if (!permissionsByCategory[category]) {
        permissionsByCategory[category] = [];
      }
      permissionsByCategory[category].push(permission);
    });
  }

  if (!isOpen || !role) return null;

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
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              {readOnly ? "Close" : "Cancel"}
            </Button>
            {!readOnly && (
              <PrimaryButton onClick={handleSave}>Save Changes</PrimaryButton>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Add/Edit Role Modal Component
interface RoleModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  role: Role | null;
  onSave: (role: Role) => void;
  availablePermissions: RolePermission[];
  isLoadingPermissions: boolean;
}

const RoleModal: React.FC<RoleModalProps> = ({
  isOpen,
  onOpenChange,
  role,
  onSave,
  availablePermissions,
  isLoadingPermissions,
}) => {
  const [name, setName] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [description, setDescription] = useState("");
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [nameError, setNameError] = useState("");
  const [displayNameError, setDisplayNameError] = useState("");

  useEffect(() => {
    if (role) {
      setName(role.name);
      setDisplayName(role.displayName);
      setDescription(role.description);
      setSelectedPermissions(role.permissions.map((p) => p.id));
    } else {
      setName("");
      setDisplayName("");
      setDescription("");
      setSelectedPermissions([]);
    }
    setNameError("");
    setDisplayNameError("");
  }, [role, isOpen]);

  const handleNameChange = (value: string) => {
    setName(value);
    if (value && !validateRoleName(value)) {
      setNameError(
        "Role name can only contain uppercase letters and underscores"
      );
    } else {
      setNameError("");
    }
  };

  const handleDisplayNameChange = (value: string) => {
    setDisplayName(value);
    if (value && !validateDisplayName(value)) {
      setDisplayNameError("Display name can only contain letters and spaces");
    } else {
      setDisplayNameError("");
    }
  };

  const handlePermissionToggle = (permissionId: string) => {
    setSelectedPermissions((prev) =>
      prev.includes(permissionId)
        ? prev.filter((p) => p !== permissionId)
        : [...prev, permissionId]
    );
  };

  const handleSave = async () => {
    if (name.trim() === "" || displayName.trim() === "") return;
    if (nameError || displayNameError) return;

    setIsLoading(true);
    try {
      let savedRole: Role;

      if (role) {
        savedRole = await updateRoleService(role.id, {
          name,
          displayName,
          description,
          permissions: selectedPermissions,
        });
      } else {
        savedRole = await createRoleService({
          name,
          displayName,
          description,
          permissions: selectedPermissions,
        });
      }

      onSave(savedRole);
      onOpenChange(false);
    } catch (error) {
      handleError(
        error as Error,
        `Failed to ${role ? "update" : "create"} role`
      );
    } finally {
      setIsLoading(false);
    }
  };

  const allPermissionsByCategory: Record<string, RolePermission[]> = {};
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

            <div className="space-y-4">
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
                <Input
                  value={name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  placeholder="Enter role name (e.g., ADMIN)"
                  disabled={isLoading}
                  className={nameError ? "border-red-500" : ""}
                />
                {nameError && (
                  <p className="text-red-500 text-xs mt-1">{nameError}</p>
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
                <Input
                  value={displayName}
                  onChange={(e) => handleDisplayNameChange(e.target.value)}
                  placeholder="Enter display name (e.g., Admin)"
                  disabled={isLoading}
                  className={displayNameError ? "border-red-500" : ""}
                />
                {displayNameError && (
                  <p className="text-red-500 text-xs mt-1">
                    {displayNameError}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <Input
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Enter role description"
                  disabled={isLoading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Permissions
                </label>
                {isLoadingPermissions ? (
                  <div className="border border-gray-200 rounded-lg p-4 space-y-3">
                    <Skeleton.Box className="h-5 w-24 rounded" />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="flex items-center">
                          <Skeleton.Box className="h-4 w-4 mr-2 rounded" />
                          <Skeleton.Box className="h-4 w-32 rounded" />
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
                            selectedPermissions={selectedPermissions}
                            onChange={handlePermissionToggle}
                            readOnly={false}
                          />
                        )
                      )}
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      Selected {selectedPermissions.length} of{" "}
                      {availablePermissions.length} permissions
                    </p>
                  </>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-6">
              <Button
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={isLoading}
              >
                Cancel
              </Button>
              <PrimaryButton
                onClick={handleSave}
                disabled={
                  isLoading ||
                  isLoadingPermissions ||
                  !!nameError ||
                  !!displayNameError
                }
              >
                {isLoading
                  ? "Saving..."
                  : role
                    ? "Save Changes"
                    : "Create Role"}
              </PrimaryButton>
            </div>
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
};

// Delete Role Modal Component
interface DeleteRoleModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  role: Role | null;
  onConfirm: (roleId: string) => void;
}

const DeleteRoleModal: React.FC<DeleteRoleModalProps> = ({
  isOpen,
  onOpenChange,
  role,
  onConfirm,
}) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleConfirm = async () => {
    if (role) {
      setIsLoading(true);
      try {
        await deleteRoleService(role.id);
        onConfirm(role.id);
        onOpenChange(false);
      } catch (error) {
        handleError(error as Error, "Failed to delete role");
      } finally {
        setIsLoading(false);
      }
    }
  };

  if (!isOpen || !role) return null;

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
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isLoading}
            >
              Cancel
            </Button>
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

// Main Roles Management Component
const RolesManagement: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [resetList, setResetList] = useState(false);
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  const [availablePermissions, setAvailablePermissions] = useState<
    RolePermission[]
  >([]);
  const [isLoadingPermissions, setIsLoadingPermissions] = useState(false);
  const [permissionsFetched, setPermissionsFetched] = useState(false);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isPermissionsModalOpen, setIsPermissionsModalOpen] = useState(false);
  const [isEditPermissionsModalOpen, setIsEditPermissionsModalOpen] =
    useState(false);

  const [selectedRole, setSelectedRole] = useState<Role | null>(null);

  useEffect(() => {
    const fetchPermissions = async () => {
      if (permissionsFetched) return;

      setIsLoadingPermissions(true);
      try {
        const permissions = await getPermissionsService();
        setAvailablePermissions(permissions);
        setPermissionsFetched(true);
      } catch (error) {
        handleError(error as Error, "Failed to fetch permissions");
      } finally {
        setIsLoadingPermissions(false);
      }
    };

    fetchPermissions();
  }, [permissionsFetched]);

  useEffect(() => {
    setResetList(!resetList);
  }, [debouncedSearchTerm]);

  const loadRoles = useCallback(
    async (
      page: number,
      pageSize: number
    ): Promise<ParsedPaginatedData<Role>> => {
      return await getRolesService(page, pageSize);
    },
    []
  );

  const filterRole = useCallback(
    (role: Role): boolean => {
      if (!debouncedSearchTerm.trim()) return true;

      const lowerSearch = debouncedSearchTerm.toLowerCase();
      return (
        role.displayName.toLowerCase().includes(lowerSearch) ||
        role.description.toLowerCase().includes(lowerSearch) ||
        role.name.toLowerCase().includes(lowerSearch)
      );
    },
    [debouncedSearchTerm]
  );

  const handleAddRole = () => {
    setSelectedRole(null);
    setIsAddModalOpen(true);
  };

  const handleEditRole = (role: Role) => {
    setSelectedRole(role);
    setIsEditModalOpen(true);
  };

  const handleDeleteRole = (role: Role) => {
    setSelectedRole(role);
    setIsDeleteModalOpen(true);
  };

  const handleViewPermissions = (role: Role) => {
    setSelectedRole(role);
    setIsPermissionsModalOpen(true);
  };

  const handleSaveRole = () => {
    setResetList(!resetList);
  };

  const handleAddNewRole = () => {
    setResetList(!resetList);
  };

  const handleConfirmDelete = () => {
    setResetList(!resetList);
  };

  const renderRoleCard = (role: Role) => {
    if (!filterRole(role)) return null;

    return (
      <RoleCard
        key={role.id}
        role={role}
        onEdit={handleEditRole}
        onDelete={handleDeleteRole}
        onViewPermissions={handleViewPermissions}
      />
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex flex-col">
        <main className="flex-1 p-4 md:p-6 max-w-7xl mx-auto w-full">
          <div className="mb-6">
            <TextButton
              icon={<ArrowLeft size={16} className="text-primary" />}
              text="Back to Users"
              onClick={() => navigate(routes.app_users.generate())}
            />
          </div>

          <Card className="border-none shadow-none">
            <CardHeader className="pb-2">
              <CardTitle>Role Management</CardTitle>
              <CardDescription>
                Create and manage roles with specific permissions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <SearchBar
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                onAddClick={handleAddRole}
              />

              <PaginatedList<Role>
                renderItem={renderRoleCard}
                loadMore={loadRoles}
                pageSize={10}
                reset={resetList}
                emptyComponent={
                  <div className="text-center py-8 text-gray-500">
                    {debouncedSearchTerm
                      ? "No roles found matching your search"
                      : "No roles found"}
                  </div>
                }
                loader={
                  <div className="space-y-4">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <RoleCardSkeleton key={i} />
                    ))}
                  </div>
                }
                className="space-y-4"
              />
            </CardContent>
          </Card>
        </main>
      </div>

      <RoleModal
        isOpen={isAddModalOpen || isEditModalOpen}
        onOpenChange={(open) => {
          if (isAddModalOpen) setIsAddModalOpen(open);
          if (isEditModalOpen) setIsEditModalOpen(open);
        }}
        role={isEditModalOpen ? selectedRole : null}
        onSave={isEditModalOpen ? handleSaveRole : handleAddNewRole}
        availablePermissions={availablePermissions}
        isLoadingPermissions={isLoadingPermissions}
      />

      <PermissionsModal
        isOpen={isPermissionsModalOpen}
        onOpenChange={setIsPermissionsModalOpen}
        role={selectedRole}
        readOnly={true}
      />

      <PermissionsModal
        isOpen={isEditPermissionsModalOpen}
        onOpenChange={setIsEditPermissionsModalOpen}
        role={selectedRole}
        onSave={handleSaveRole}
        readOnly={false}
      />

      <DeleteRoleModal
        isOpen={isDeleteModalOpen}
        onOpenChange={setIsDeleteModalOpen}
        role={selectedRole}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default RolesManagement;
