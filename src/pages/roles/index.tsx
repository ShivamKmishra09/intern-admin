import React, { useState, useEffect, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowLeft } from "react-feather";
import TextButton from "@/components/common/buttons/TextButton";
import PaginatedList from "@/components/common/lists/PaginatedList";
import routes from "@/routes";
import { getRolesService } from "@/services/roles-service";
import { RolePermission, Role } from "@/constraints/types/role-types";
import { getPermissionsService } from "@/services/core-service";
import { ParsedPaginatedData } from "@/constraints/types/core-types";
import { useDebounce } from "@/hooks/useDebounce";
import { RoleCardSkeleton } from "@/pages/roles/RoleCardSkeleton";

// Import components
import { SearchBar } from "./components/SearchBar";
import { RoleCard } from "./components/RoleCard";
import { RoleModal } from "./components/modals/RoleModal";
import { PermissionsModal } from "./components/modals/PermissionsModal";
import { DeleteRoleModal } from "./components/modals/DeleteRoleModal";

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

  const initialLoad = useRef(true);

  useEffect(() => {
    const fetchPermissions = async () => {
      if (permissionsFetched) return;

      setIsLoadingPermissions(true);
      try {
        const permissions = await getPermissionsService();
        setAvailablePermissions(permissions);
        setPermissionsFetched(true);
      } catch (error) {
        console.error("Failed to fetch permissions:", error);
      } finally {
        setIsLoadingPermissions(false);
      }
    };

    fetchPermissions();
  }, [permissionsFetched]);

  useEffect(() => {
    if (initialLoad.current) {
      initialLoad.current = false;
      return;
    }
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
