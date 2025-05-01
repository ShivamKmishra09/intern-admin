import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, Plus, ArrowLeft, Edit, Trash2, Shield } from "react-feather";
import { Button } from "@/components/ui/button";
import { useCoreStore } from "@/stores/core-store";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import TextButton from "@/components/common/buttons/TextButton";
import { Badge } from "@/components/ui/badge";
import routes from "@/routes";

// Mock roles data - would be replaced with actual API calls
const mockRoles = [
  {
    id: 1,
    name: "Admin",
    description: "Full system access with all permissions",
    permissions: [
      "users.create",
      "users.read",
      "users.update",
      "users.delete",
      "tenants.create",
      "tenants.read",
      "tenants.update",
      "tenants.delete",
      "projects.create",
      "projects.read",
      "projects.update",
      "projects.delete",
      "roles.create",
      "roles.read",
      "roles.update",
      "roles.delete",
    ],
    userCount: 5,
  },
  {
    id: 2,
    name: "Project Advisor",
    description: "Can manage projects and view users",
    permissions: [
      "users.read",
      "projects.create",
      "projects.read",
      "projects.update",
    ],
    userCount: 12,
  },
  {
    id: 3,
    name: "Tenant Manager",
    description: "Can manage tenant settings and users",
    permissions: [
      "users.read",
      "users.update",
      "tenants.read",
      "tenants.update",
    ],
    userCount: 8,
  },
  {
    id: 4,
    name: "Support Agent",
    description: "Limited access for support purposes",
    permissions: ["users.read", "projects.read"],
    userCount: 10,
  },
];

// Role type definition
type Role = (typeof mockRoles)[0];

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
              <h3 className="font-medium text-lg">{role.name}</h3>
              <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                {role.userCount} users
              </Badge>
            </div>
            <p className="text-sm text-gray-500 mt-1">{role.description}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-2">
        <div className="flex items-center justify-between mt-2">
          <div className="text-sm text-gray-500">
            {role.permissions.length} permissions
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

// Permission Category Component
interface PermissionCategoryProps {
  category: string;
  permissions: string[];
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
          <div key={permission} className="flex items-center">
            <input
              type="checkbox"
              id={permission}
              checked={selectedPermissions.includes(permission)}
              onChange={() => onChange && onChange(permission)}
              disabled={readOnly}
              className="mr-2 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
            />
            <label
              htmlFor={permission}
              className="text-sm text-gray-600 capitalize"
            >
              {permission.split(".")[1]}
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
      setSelectedPermissions(role.permissions);
    }
  }, [role]);

  const handlePermissionToggle = (permission: string) => {
    setSelectedPermissions((prev) =>
      prev.includes(permission)
        ? prev.filter((p) => p !== permission)
        : [...prev, permission]
    );
  };

  const handleSave = () => {
    if (role && onSave) {
      onSave({
        ...role,
        permissions: selectedPermissions,
      });
    }
    onOpenChange(false);
  };

  // Group permissions by category
  const permissionsByCategory: Record<string, string[]> = {};

  if (role) {
    const allPermissions = [
      "users.create",
      "users.read",
      "users.update",
      "users.delete",
      "tenants.create",
      "tenants.read",
      "tenants.update",
      "tenants.delete",
      "projects.create",
      "projects.read",
      "projects.update",
      "projects.delete",
      "roles.create",
      "roles.read",
      "roles.update",
      "roles.delete",
    ];

    allPermissions.forEach((permission) => {
      const [category] = permission.split(".");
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
                ? `Permissions for ${role.name}`
                : `Edit Permissions for ${role.name}`}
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
}

const RoleModal: React.FC<RoleModalProps> = ({
  isOpen,
  onOpenChange,
  role,
  onSave,
}) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (role) {
      setName(role.name);
      setDescription(role.description);
    } else {
      setName("");
      setDescription("");
    }
  }, [role, isOpen]);

  const handleSave = () => {
    if (name.trim() === "") return;

    const updatedRole: Role = role
      ? { ...role, name, description }
      : {
          id: Math.max(...mockRoles.map((r) => r.id)) + 1,
          name,
          description,
          permissions: [],
          userCount: 0,
        };

    onSave(updatedRole);
    onOpenChange(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md">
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
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Role Name
              </label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter role name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <Input
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter role description"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 mt-6">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <PrimaryButton onClick={handleSave}>
              {role ? "Save Changes" : "Create Role"}
            </PrimaryButton>
          </div>
        </div>
      </div>
    </div>
  );
};

// Delete Role Modal Component
interface DeleteRoleModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  role: Role | null;
  onConfirm: (roleId: number) => void;
}

const DeleteRoleModal: React.FC<DeleteRoleModalProps> = ({
  isOpen,
  onOpenChange,
  role,
  onConfirm,
}) => {
  const handleConfirm = () => {
    if (role) {
      onConfirm(role.id);
      onOpenChange(false);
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
              <strong>{role.name}</strong>?
            </p>
            {role.userCount > 0 && (
              <p className="text-red-600 mt-2">
                Warning: This role is currently assigned to {role.userCount}{" "}
                users. Deleting it will remove these permissions from those
                users.
              </p>
            )}
          </div>

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleConfirm}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              Delete Role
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
  const [roles, setRoles] = useState<Role[]>(mockRoles);
  const [searchTerm, setSearchTerm] = useState("");

  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isPermissionsModalOpen, setIsPermissionsModalOpen] = useState(false);
  const [isEditPermissionsModalOpen, setIsEditPermissionsModalOpen] =
    useState(false);

  // Selected role state
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);

  const filteredRoles = roles.filter(
    (role) =>
      role.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      role.description.toLowerCase().includes(searchTerm.toLowerCase())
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

  const handleEditPermissions = (role: Role) => {
    setSelectedRole(role);
    setIsEditPermissionsModalOpen(true);
  };

  const handleSaveRole = (updatedRole: Role) => {
    setRoles(roles.map((r) => (r.id === updatedRole.id ? updatedRole : r)));
  };

  const handleAddNewRole = (newRole: Role) => {
    setRoles([...roles, newRole]);
  };

  const handleConfirmDelete = (roleId: number) => {
    setRoles(roles.filter((r) => r.id !== roleId));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex flex-col">
        <main className="flex-1 p-4 md:p-6 max-w-7xl mx-auto w-full">
          {/* Back Button */}
          <div className="mb-6">
            <TextButton
              icon={<ArrowLeft size={16} className="text-primary" />}
              text="Back to Users"
              onClick={() => navigate(routes.app_users.generate())}
            />
          </div>

          {/* Roles Card */}
          <Card className="border-none shadow-none">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <CardTitle>Role Management</CardTitle>
              </div>
              <CardDescription>
                Create and manage roles with specific permissions
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Search and Add */}
              <SearchBar
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                onAddClick={handleAddRole}
              />

              {/* Roles List */}
              <div className="space-y-4">
                {filteredRoles.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    No roles found
                  </div>
                ) : (
                  filteredRoles.map((role) => (
                    <RoleCard
                      key={role.id}
                      role={role}
                      onEdit={handleEditRole}
                      onDelete={handleDeleteRole}
                      onViewPermissions={handleViewPermissions}
                    />
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>

      {/* Add/Edit Role Modal */}
      <RoleModal
        isOpen={isAddModalOpen || isEditModalOpen}
        onOpenChange={(open) => {
          if (isAddModalOpen) setIsAddModalOpen(open);
          if (isEditModalOpen) setIsEditModalOpen(open);
        }}
        role={isEditModalOpen ? selectedRole : null}
        onSave={isEditModalOpen ? handleSaveRole : handleAddNewRole}
      />

      {/* View Permissions Modal */}
      <PermissionsModal
        isOpen={isPermissionsModalOpen}
        onOpenChange={setIsPermissionsModalOpen}
        role={selectedRole}
        readOnly={true}
      />

      {/* Edit Permissions Modal */}
      <PermissionsModal
        isOpen={isEditPermissionsModalOpen}
        onOpenChange={setIsEditPermissionsModalOpen}
        role={selectedRole}
        onSave={handleSaveRole}
        readOnly={false}
      />

      {/* Delete Role Modal */}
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
