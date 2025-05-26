import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, UserPlus } from "react-feather";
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
import { mockUsers } from "@/mocks/user-mocks";
import { deleteUserService } from "@/services/user-service";
import RestoreUserModal from "@/components/common/modals/user/RestoreUserModal";
// import { getAllUsersService } from "@/services/user-service";

type User = (typeof mockUsers)[0];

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

// Search Bar Component
interface SearchBarProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="flex items-center mb-4">
      <div className="relative flex-1">
        <Search
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
          size={18}
        />
        <Input
          placeholder="Search users..."
          className="pl-10"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
    </div>
  );
};

const AppUsersPage: React.FC = () => {
  const [users, setUsers] = useState(mockUsers);
  const [searchTerm, setSearchTerm] = useState("");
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
    // In a real application, you would fetch users here
  }, [populateTenants]);

  const userDetails = useCoreStore((state) => state.userDetails);
  const selectedTenant = userDetails.selectedTenant;
  const isUserContext = userDetails.selectedTenant === null;

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.roles.some((role) =>
        role.toLowerCase().includes(searchTerm.toLowerCase())
      )
  );

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  const handleOpenPermissionsModal = (user: User) => {
    setSelectedUserPermissions(user.permissions);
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

  const handleConfirmDelete = async (userId: number) => {
    try {
      const response = await deleteUserService(userId.toString());
      if (response && response.status === 200) {
        showToastMessage(ToastType.SUCCESS, response.data.data.message);
        setUsers(users.filter((user) => user.id !== userId));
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

  const handleRestoreUser = (userId: number) => {
    setUsers(
      users.map((user) =>
        user.id === userId ? { ...user, status: "Active" } : user
      )
    );
  };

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
                <CardTitle>Users</CardTitle>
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
              {/* Search and Filter */}
              <SearchBar
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
              />

              {/* Mobile Users List */}
              <div className="block">
                <UsersList
                  users={filteredUsers}
                  formatDate={formatDate}
                  onViewPermissions={handleOpenPermissionsModal}
                  onEditUser={handleEditUser}
                  onDeleteUser={handleDeleteUser}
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
        user={userToRestore}
        onRestore={handleRestoreUser}
      />
    </div>
  );
};

export default AppUsersPage;
