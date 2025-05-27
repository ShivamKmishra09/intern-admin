import React, { useEffect, useState, useCallback } from "react";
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
import { ToastType } from "@/constraints/enums/core-enums";
import PermissionWrapper from "@/components/common/wrappers/PermissionWrapper";
import AddUserModal from "@/components/common/modals/user/AddUserModal";
import DeleteUserModal from "@/components/common/modals/user/DeleteUserModal";
import UsersList from "./components/UsersList";
import PermissionsModal from "@/components/common/modals/user/PermissionsModal";
import EditUserModal from "@/components/common/modals/user/EditUserModal";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import SecondaryButton from "@/components/common/buttons/SecondaryButton";
import { useNavigate } from "react-router-dom";
import routes from "@/routes";
import { inviteUserService } from "@/services/auth-service";
import { showToastMessage } from "@/utils/core-utils";
import { deleteUserService, getAllUsersService } from "@/services/user-service";
import RestoreUserModal from "@/components/common/modals/user/RestoreUserModal";
import { User } from "./components/UserCard";
import FilterSortBar from "./components/FilterSortBar";
import PaginationControls from "./components/PaginationControls";

interface PaginationMetadata {
  current_page: number;
  page_size: number;
  total_records: number;
  has_next_page: boolean;
}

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
            {!selectedTenant
              ? "User Management"
              : `${selectedTenant?.name} Users`}
          </h2>
          <p className="text-sm text-gray-500">
            {!selectedTenant
              ? "Managing all system users"
              : `Managing users for ${selectedTenant.name}`}
          </p>
        </div>
      </div>
    </div>
  );
};

const AppUsersPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRoles, setSelectedRoles] = useState<string[]>([]);
  const [selectedStatus, setSelectedStatus] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [isPermissionsModalOpen, setIsPermissionsModalOpen] = useState(false);
  const [selectedUserPermissions, setSelectedUserPermissions] = useState<
    string[]
  >([]);
  const [selectedUserName, setSelectedUserName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [paginationMetadata, setPaginationMetadata] =
    useState<PaginationMetadata>({
      current_page: 1,
      page_size: 10,
      total_records: 0,
      has_next_page: false,
    });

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

  const fetchUsers = useCallback(
    async (page: number = 1) => {
      setIsLoading(true);
      try {
        const response = await getAllUsersService(
          page,
          paginationMetadata.page_size,
          searchTerm || undefined,
          selectedRoles.length > 0 ? selectedRoles : undefined,
          selectedStatus || undefined,
          sortBy || undefined
        );
        if (response && response.data) {
          const { metadata, data } = response.data.data;
          const formattedUsers = data.map((user: any) => {
            const permissionStrings = (user.permissions || []).map(
              (perm: any) => perm.permission
            );
            console.log("user :", user);
            let roles = [];
            let AppRoles = [];

            if (user.app_roles && Array.isArray(user.app_roles)) {
              if (
                user.app_roles.length > 0 &&
                typeof user.app_roles[0] === "object"
              ) {
                roles = user.app_roles.map(
                  (role: any) => role.display_name || role.role
                );
                AppRoles = user.app_roles;
              } else {
                roles = user.app_roles;
                AppRoles = user.app_roles;
                console.warn(
                  "Backend returned hardcoded role names instead of role objects for user:",
                  user.email
                );
              }
            }

            return {
              ...user,
              id: user._id || user.id,
              status:
                user.status === "ACTIVE" || user.account_status === "ACTIVE"
                  ? "ACTIVE"
                  : user.status === "Inactive" ||
                      user.account_status === "Inactive"
                    ? "Inactive"
                    : "Restricted",
              lastLogin: user.lastLogin || user.last_active || Date.now(),
              permissions: [permissionStrings],
              roles: roles,
              originalAppRoles: AppRoles, // Preserve original app_roles for updates
              name: user.name || "Unknown User",
              email: user.email || "No email",
              image_url: user.image_url || null,
              created_at: user.created_at || Date.now(),
              last_active: user.last_active || Date.now(),
              _id: user._id || user.id,
            };
          });
          setUsers(formattedUsers);
          console.log("formattedUsers :", formattedUsers);
          setPaginationMetadata(metadata);
        }
      } catch (error) {
        console.error("Error fetching users:", error);
        showToastMessage(ToastType.ERROR, "Failed to fetch users");
      } finally {
        setIsLoading(false);
      }
    },
    [
      searchTerm,
      selectedRoles,
      selectedStatus,
      sortBy,
      paginationMetadata.page_size,
    ]
  );

  useEffect(() => {
    populateTenants();
    fetchUsers();
  }, [populateTenants, fetchUsers]);

  const userDetails = useCoreStore((state) => state.userDetails);
  const selectedTenant = userDetails.selectedTenant;
  const isUserContext = userDetails.selectedTenant === null;

  const formatDate = (timestamp: string) => {
    const date = new Date(Number(timestamp));
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  const handleOpenPermissionsModal = (user: User) => {
    setSelectedUserPermissions(user.permissions[0] || []);
    setSelectedUserName(user.name);
    setIsPermissionsModalOpen(true);
  };

  const handleEditUser = (user: User) => {
    if (user.status === "Restricted") {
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

  const handleSaveUser = (updatedUser: User) => {
    setUsers(
      users.map((user) => (user.id === updatedUser.id ? updatedUser : user))
    );
  };

  const handleConfirmDelete = async (userId: string) => {
    try {
      const response = await deleteUserService(userId);
      if (response && response.status === 200) {
        showToastMessage(ToastType.SUCCESS, response.data.data.message);
        await fetchUsers(paginationMetadata.current_page);
      } else {
        showToastMessage(ToastType.ERROR, "Failed to delete user");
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
      if (response && response.status === 200) {
        showToastMessage(ToastType.SUCCESS, response.data.message);
        await fetchUsers(paginationMetadata.current_page);
      } else {
        showToastMessage(
          ToastType.ERROR,
          response?.data.message || "Failed to invite user"
        );
      }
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
    // Implement restore user logic here
    await fetchUsers(paginationMetadata.current_page);
  };

  const handleClearFilters = () => {
    setSearchTerm("");
    setSelectedRoles([]);
    setSelectedStatus("");
    setSortBy("");
  };

  const handlePageChange = (page: number) => {
    setPaginationMetadata((prev) => ({ ...prev, current_page: page }));
    fetchUsers(page);
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setPaginationMetadata((prev) => ({ ...prev, current_page: 1 }));
      fetchUsers(1);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchTerm, selectedRoles, selectedStatus, sortBy, fetchUsers]);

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
                    {paginationMetadata.total_records > 0 && (
                      <span className="text-sm font-normal text-gray-500">
                        ({paginationMetadata.total_records})
                      </span>
                    )}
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
                selectedRoles={selectedRoles}
                setSelectedRoles={setSelectedRoles}
                selectedStatus={selectedStatus}
                setSelectedStatus={setSelectedStatus}
                sortBy={sortBy}
                setSortBy={setSortBy}
                onClearFilters={handleClearFilters}
              />

              {/* Users List */}
              <div className="block mt-6">
                {isLoading ? (
                  <div className="text-center py-8 text-gray-500">
                    Loading users...
                  </div>
                ) : (
                  <>
                    <UsersList
                      users={users}
                      formatDate={formatDate}
                      onViewPermissions={handleOpenPermissionsModal}
                      onEditUser={handleEditUser}
                      onDeleteUser={handleDeleteUser}
                    />

                    {/* Pagination Controls */}
                    <PaginationControls
                      currentPage={paginationMetadata.current_page}
                      totalRecords={paginationMetadata.total_records}
                      pageSize={paginationMetadata.page_size}
                      hasNextPage={paginationMetadata.has_next_page}
                      onPageChange={handlePageChange}
                      isLoading={isLoading}
                    />
                  </>
                )}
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
        user={userToRestore}
        onRestore={handleRestoreUser}
      />
    </div>
  );
};

export default AppUsersPage;
