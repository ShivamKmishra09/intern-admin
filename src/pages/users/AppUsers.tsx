import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { UserPlus } from "react-feather";
import { useCoreStore } from "@/stores/core-store";
import GenericAvatar from "@/components/common/avatars/GenericAvatar";
import { ToastType, UserAccountStatus } from "@/constraints/enums/core-enums";
import PermissionWrapper from "@/components/common/wrappers/PermissionWrapper";
import AddUserModal from "@/components/common/modals/user/AddUserModal";
import DeleteUserModal from "@/components/common/modals/user/DeleteUserModal";
import UserList from "./components/UserList";
import PermissionsModal from "@/components/common/modals/user/PermissionsModal";
import EditUserModal from "@/components/common/modals/user/EditUserModal";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import SecondaryButton from "@/components/common/buttons/SecondaryButton";
import { useNavigate } from "react-router-dom";
import routes from "@/routes";
import { inviteUserService } from "@/services/auth-service";
import { showToastMessage } from "@/utils/core-utils";
import { deleteUserService } from "@/services/user-service";
import RestoreUserModal from "@/components/common/modals/user/RestoreUserModal";
import { User } from "@/constraints/types/user-types";
import FilterSortBar from "./components/FilterSortBar";
import { formatEpochToHumanReadable } from "@/utils/date-utils";
import { useDebounce } from "@/hooks/useDebounce";

// Context Banner Component
interface ContextBannerProps {
  selectedTenant: any;
}

const ContextBanner: React.FC<ContextBannerProps> = ({ selectedTenant }) => {
  return (
    <div className="bg-white rounded-lg p-4 mb-6 flex items-center justify-between shadow-card">
      <div className="flex items-center">
        {!selectedTenant ? (
          <div className="h-10 w-10 rounded-full bg-gray-800 flex items-center justify-center text-white mr-3">
            <UserPlus size={16} />
          </div>
        ) : (
          <div className="mr-3">
            <GenericAvatar
              imageUri={selectedTenant?.logo}
              name={selectedTenant?.name}
              size="lg"
            />
          </div>
        )}
        <div>
          <h2 className="text-lg font-semibold">
            {selectedTenant
              ? `${selectedTenant.name} Users`
              : "User Management"}
          </h2>
          <p className="text-sm text-gray-500">
            {selectedTenant
              ? `Managing users for ${selectedTenant.name}`
              : "Managing all system users"}
          </p>
        </div>
      </div>
    </div>
  );
};

const AppUsersPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRoles] = useState<string[]>([]);
  const [selectedStatus] = useState("");
  const [sortBy, setSortBy] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 300);
  // refresh to handle refresh on Updating or Deleting user
  const [refresh, setRefresh] = useState(false);

  const [isPermissionsModalOpen, setIsPermissionsModalOpen] = useState(false);
  const [selectedUserPermissions, setSelectedUserPermissions] = useState<
    string[]
  >([]);
  const [selectedUserName, setSelectedUserName] = useState("");

  // Edit user state
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [userToEdit, setUserToEdit] = useState<User | null>(null);

  // Delete user state
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);

  // Add user state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Restore user state
  const [isRestoreModalOpen, setIsRestoreModalOpen] = useState(false);
  const [userToRestore, setUserToRestore] = useState<User | null>(null);

  const populateTenants = useCoreStore((state) => state.populateTenants);
  const navigate = useNavigate();

  useEffect(() => {
    populateTenants();
  }, [populateTenants]);

  const userDetails = useCoreStore((state) => state.userDetails);
  const selectedTenant = userDetails.selectedTenant;
  const isUserContext = userDetails.selectedTenant === null;

  const formatDate = (timestamp: number): string => {
    return formatEpochToHumanReadable(timestamp);
  };

  const handleOpenPermissionsModal = (user: User) => {
    setSelectedUserPermissions(user.permissions[0] || []);
    setSelectedUserName(user.name);
    setIsPermissionsModalOpen(true);
  };

  const handleEditUser = (user: User) => {
    if (user.status === UserAccountStatus.RESTRICTED) {
      setUserToRestore(user);
      setIsRestoreModalOpen(true);
    } else {
      setUserToEdit(user);
      setIsEditModalOpen(true);
    }
  };

  const handleDeleteUser = (user: User) => {
    setUserToDelete(user);
    setIsDeleteModalOpen(true);
  };

  const handleSaveUser = () => {
    setRefresh(!refresh);
  };

  const handleConfirmDelete = async (userId: string) => {
    try {
      const response = await deleteUserService(userId);
      const message =
        response?.status === 200
          ? response.data.data.message
          : "Failed to delete user";
      const toastType =
        response?.status === 200 ? ToastType.SUCCESS : ToastType.ERROR;

      showToastMessage(toastType, message);
      if (response?.status === 200) {
        setRefresh(!refresh);
      }
    } catch (error) {
      showToastMessage(
        ToastType.ERROR,
        "An error occurred while deleting user"
      );
    }
  };

  const handleAddUser = async (email: string, roles: string[]) => {
    try {
      const response = await inviteUserService(email, roles);
      const isSuccess = response?.status === 200;
      const message = isSuccess
        ? response.data.message
        : response?.data.message || "Failed to invite user";
      const toastType = isSuccess ? ToastType.SUCCESS : ToastType.ERROR;

      showToastMessage(toastType, message);
      if (isSuccess) {
        setRefresh(!refresh);
      }
      return response;
    } catch (error) {
      showToastMessage(
        ToastType.ERROR,
        "An error occurred while inviting user"
      );
    } finally {
      setIsAddModalOpen(false);
    }
  };

  const handleRestoreUser = async () => {
    setRefresh(!refresh);
  };

  // const handleClearFilters = () => {
  //   setSearchTerm("");
  //   setSelectedRoles([]);
  //   setSelectedStatus("");
  //   setSortBy("");
  // };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex flex-col">
        <main className="flex-1 p-4 md:p-6 max-w-7xl mx-auto w-full">
          {/* Context Banner */}
          <ContextBanner selectedTenant={selectedTenant} />

          {/* Users Card */}
          <Card className="border-none shadow-none">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    Users
                  </CardTitle>
                </div>
                <div className="flex gap-2">
                  <PermissionWrapper allowedPermissions={["users.create"]}>
                    <SecondaryButton
                      onClick={() => navigate(routes.roles.path)}
                    >
                      <span className="hidden sm:inline">Manage Roles</span>
                    </SecondaryButton>
                  </PermissionWrapper>
                  <PermissionWrapper allowedPermissions={["users.create"]}>
                    <SecondaryButton
                      onClick={() => navigate(routes.invitations.path)}
                    >
                      <span className="hidden sm:inline">View Invitations</span>
                    </SecondaryButton>
                  </PermissionWrapper>
                  <PermissionWrapper allowedPermissions={["users.create"]}>
                    <PrimaryButton onClick={() => setIsAddModalOpen(true)}>
                      <span className="hidden sm:inline">Add User</span>
                    </PrimaryButton>
                  </PermissionWrapper>
                </div>
              </div>
              <CardDescription>
                {isUserContext
                  ? "Manage all users across the platform"
                  : `Manage users for ${selectedTenant?.name}`}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Search, Filter and Sort */}
              <FilterSortBar
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                sortBy={sortBy}
                setSortBy={setSortBy}
              />

              {/* Users List */}
              <div className="block mt-6">
                <UserList
                  refresh={refresh}
                  searchTerm={debouncedSearchTerm}
                  selectedRoles={selectedRoles}
                  selectedStatus={selectedStatus}
                  sortBy={sortBy}
                  onViewPermissions={handleOpenPermissionsModal}
                  onEditUser={handleEditUser}
                  onDeleteUser={handleDeleteUser}
                  formatDate={formatDate}
                />
              </div>
            </CardContent>
          </Card>
        </main>
      </div>

      {/* Permissions Modal */}
      <PermissionsModal
        isOpen={isPermissionsModalOpen}
        onOpenChange={setIsPermissionsModalOpen}
        userName={selectedUserName}
        permissions={selectedUserPermissions}
      />

      {/* Edit User Modal */}
      <EditUserModal
        isOpen={isEditModalOpen}
        onOpenChange={setIsEditModalOpen}
        user={userToEdit}
        onSave={handleSaveUser}
      />

      {/* Add User Modal */}
      <AddUserModal
        isOpen={isAddModalOpen}
        onOpenChange={setIsAddModalOpen}
        onAdd={handleAddUser}
      />

      {/* Delete User Modal */}
      <DeleteUserModal
        isOpen={isDeleteModalOpen}
        onOpenChange={setIsDeleteModalOpen}
        user={userToDelete}
        onConfirm={handleConfirmDelete}
      />

      {/* Restore User Modal */}
      <RestoreUserModal
        isOpen={isRestoreModalOpen}
        onOpenChange={setIsRestoreModalOpen}
        user={userToRestore || undefined}
        onRestore={handleRestoreUser}
      />
    </div>
  );
};

export default AppUsersPage;
