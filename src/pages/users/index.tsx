import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  UserPlus,
  Shield,
  Key,
} from "react-feather";
import Navbar from "@/components/common/navbar";
import { useCoreStore } from "@/stores/core-store";
import GenericAvatar from "@/components/common/avatars/GenericAvatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { AlertCircle } from "react-feather";
import { UserRole } from "@/constraints/enums/core-enums";
import PermissionWrapper from "@/components/common/wrappers/PermissionWrapper";

// Mock user data - would be replaced with actual API calls
const mockUsers = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    role: "Admin",
    status: "Active",
    lastLogin: "2023-10-15T10:30:00Z",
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
    ],
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane.smith@example.com",
    role: "Project Advisor",
    status: "Active",
    lastLogin: "2023-10-14T08:45:00Z",
    permissions: [
      "users.read",
      "users.update",
      "tenants.read",
      "projects.create",
      "projects.read",
      "projects.update",
    ],
  },
  {
    id: 3,
    name: "Robert Johnson",
    email: "robert.johnson@example.com",
    role: "Project Advisor",
    status: "Inactive",
    lastLogin: "2023-09-30T14:20:00Z",
    permissions: ["users.read", "projects.read"],
  },
  {
    id: 4,
    name: "Emily Davis",
    email: "emily.davis@example.com",
    role: "Admin",
    status: "Active",
    lastLogin: "2023-10-12T16:10:00Z",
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
    ],
  },
  {
    id: 5,
    name: "Michael Wilson",
    email: "michael.wilson@example.com",
    role: "Project Advisor",
    status: "Active",
    lastLogin: "2023-10-13T11:05:00Z",
    permissions: [
      "users.read",
      "users.update",
      "tenants.read",
      "projects.create",
      "projects.read",
      "projects.update",
    ],
  },
];

// User type definition
type User = (typeof mockUsers)[0];

// Context Banner Component
interface ContextBannerProps {
  selectedTenant: any;
}

const ContextBanner: React.FC<ContextBannerProps> = ({ selectedTenant }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6 flex items-center justify-between">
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

// User Role Badge Component
interface RoleBadgeProps {
  role: string;
}

const RoleBadge: React.FC<RoleBadgeProps> = ({ role }) => {
  return (
    <Badge
      variant={role === "Admin" ? "default" : "outline"}
      className={role === "Admin" ? "bg-purple-100 text-purple-800" : ""}
    >
      {role === "Admin" && <Shield size={12} className="mr-1" />}
      {role}
    </Badge>
  );
};

// User Status Badge Component
interface StatusBadgeProps {
  status: string;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  return (
    <Badge
      variant={status === "Active" ? "default" : "outline"}
      className={
        status === "Active"
          ? "bg-green-100 text-green-800"
          : "bg-gray-100 text-gray-800"
      }
    >
      {status}
    </Badge>
  );
};

// User Row Component
interface UserRowProps {
  user: User;
  formatDate: (date: string) => string;
  onViewPermissions: (user: User) => void;
  onEditUser: (user: User) => void;
  onDeleteUser: (user: User) => void;
}

const UserRow: React.FC<UserRowProps> = ({
  user,
  formatDate,
  onViewPermissions,
  onEditUser,
  onDeleteUser,
}) => {
  return (
    <TableRow key={user.id}>
      <TableCell className="font-medium">
        <div className="flex items-center gap-2">
          <GenericAvatar name={user.name} size="sm" />
          {user.name}
        </div>
      </TableCell>
      <TableCell>{user.email}</TableCell>
      <TableCell>
        <RoleBadge role={user.role} />
      </TableCell>
      <TableCell>
        <StatusBadge status={user.status} />
      </TableCell>
      <PermissionWrapper allowedRoles={[UserRole.ADMIN]}>
        <TableCell>
          <Button
            variant="ghost"
            size="sm"
            className="flex items-center gap-1 text-blue-600"
            onClick={() => onViewPermissions(user)}
          >
            <Key size={14} />
            View Permissions
          </Button>
        </TableCell>
      </PermissionWrapper>
      <TableCell>{formatDate(user.lastLogin)}</TableCell>
      <PermissionWrapper allowedRoles={[UserRole.ADMIN]}>
        <TableCell className="text-right">
          <div className="flex justify-end gap-2">
            <Button variant="ghost" size="sm" onClick={() => onEditUser(user)}>
              <Edit size={16} />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDeleteUser(user)}
            >
              <Trash2 size={16} />
            </Button>
          </div>
        </TableCell>
      </PermissionWrapper>
    </TableRow>
  );
};

// Users Table Component
interface UsersTableProps {
  users: User[];
  formatDate: (date: string) => string;
  onViewPermissions: (user: User) => void;
  onEditUser: (user: User) => void;
  onDeleteUser: (user: User) => void;
}

const UsersTable: React.FC<UsersTableProps> = ({
  users,
  formatDate,
  onViewPermissions,
  onEditUser,
  onDeleteUser,
}) => {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Status</TableHead>
            <PermissionWrapper allowedRoles={[UserRole.ADMIN]}>
              <TableHead>Permissions</TableHead>
            </PermissionWrapper>
            <TableHead>Last Login</TableHead>
            <PermissionWrapper allowedRoles={[UserRole.ADMIN]}>
              <TableHead className="text-right">Actions</TableHead>
            </PermissionWrapper>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <UserRow
              key={user.id}
              user={user}
              formatDate={formatDate}
              onViewPermissions={onViewPermissions}
              onEditUser={onEditUser}
              onDeleteUser={onDeleteUser}
            />
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

// Permissions Modal Component
interface PermissionsModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  userName: string;
  permissions: string[];
}

const PermissionsModal: React.FC<PermissionsModalProps> = ({
  isOpen,
  onOpenChange,
  userName,
  permissions,
}) => {
  const groupPermissionsByResource = (permissions: string[]) => {
    const grouped: Record<string, string[]> = {};

    permissions.forEach((permission) => {
      const [resource, action] = permission.split(".");
      if (!grouped[resource]) {
        grouped[resource] = [];
      }
      grouped[resource].push(action);
    });

    return grouped;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>User Permissions - {userName}</DialogTitle>
          <DialogDescription>
            Detailed view of permissions assigned to this user
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 mt-4 max-h-[60vh] overflow-y-auto">
          {Object.entries(groupPermissionsByResource(permissions)).map(
            ([resource, actions]) => (
              <div key={resource} className="border rounded-md p-3">
                <h3 className="font-medium text-lg capitalize mb-2">
                  {resource}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {actions.map((action) => (
                    <Badge key={action} className="capitalize">
                      {action}
                    </Badge>
                  ))}
                </div>
              </div>
            )
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

// Edit User Modal Component
interface EditUserModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  user: User | null;
  onSave: (updatedUser: User) => void;
}

const EditUserModal: React.FC<EditUserModalProps> = ({
  isOpen,
  onOpenChange,
  user,
  onSave,
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
      setRole(user.role);
      setStatus(user.status);
    }
  }, [user]);

  const handleSave = () => {
    if (user) {
      const updatedUser = {
        ...user,
        name,
        email,
        role,
        status,
      };
      onSave(updatedUser);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit User</DialogTitle>
          <DialogDescription>
            Update user information and settings
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              readOnly
              className="bg-gray-100"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="role">Role</Label>
            <Select value={role} onValueChange={setRole}>
              <SelectTrigger>
                <SelectValue placeholder="Select role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Admin">Admin</SelectItem>
                <SelectItem value="Project Advisor">Project Advisor</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter className="mt-6">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

// Delete User Confirmation Modal
interface DeleteUserModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  user: User | null;
  onConfirm: (userId: number) => void;
}

const DeleteUserModal: React.FC<DeleteUserModalProps> = ({
  isOpen,
  onOpenChange,
  user,
  onConfirm,
}) => {
  const handleConfirm = () => {
    if (user) {
      onConfirm(user.id);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-red-600">
            <AlertCircle size={18} />
            Confirm User Deletion
          </DialogTitle>
          <DialogDescription>
            This action cannot be undone. Are you sure you want to delete this
            user?
          </DialogDescription>
        </DialogHeader>
        <div className="mt-4 p-4 border rounded-md bg-gray-50">
          {user && (
            <div className="flex items-center gap-3">
              <GenericAvatar name={user.name} size="md" />
              <div>
                <p className="font-medium">{user.name}</p>
                <p className="text-sm text-gray-500">{user.email}</p>
                <div className="mt-1">
                  <RoleBadge role={user.role} />
                </div>
              </div>
            </div>
          )}
        </div>
        <DialogFooter className="mt-6">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="destructive" onClick={handleConfirm}>
            Delete User
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

const UsersPage: React.FC = () => {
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

  const tenants = useCoreStore((state) => state.tenants);
  const currentTenantIndex = useCoreStore((state) => state.currentTenantIndex);
  const populateTenants = useCoreStore((state) => state.populateTenants);

  useEffect(() => {
    populateTenants();
    // In a real application, you would fetch users here
  }, [populateTenants]);

  const selectedTenant =
    currentTenantIndex !== null ? tenants[currentTenantIndex] : null;

  const isUserContext = currentTenantIndex === null;

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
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
    setUserToEdit(user);
    setIsEditModalOpen(true);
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

  const handleConfirmDelete = (userId: number) => {
    setUsers(users.filter((user) => user.id !== userId));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex flex-col">
        <main className="flex-1 p-4 md:p-6">
          {/* Context Banner */}
          <ContextBanner selectedTenant={selectedTenant} />

          {/* Users Card */}
          <Card>
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <CardTitle>Users</CardTitle>
                <PermissionWrapper allowedRoles={[UserRole.ADMIN]}>
                  <Button className="flex items-center gap-2">
                    <Plus size={16} />
                    Add User
                  </Button>
                </PermissionWrapper>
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

              {/* Users Table */}
              <UsersTable
                users={filteredUsers}
                formatDate={formatDate}
                onViewPermissions={handleOpenPermissionsModal}
                onEditUser={handleEditUser}
                onDeleteUser={handleDeleteUser}
              />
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

      {/* Delete User Modal */}
      <DeleteUserModal
        isOpen={isDeleteModalOpen}
        onOpenChange={setIsDeleteModalOpen}
        user={userToDelete}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default UsersPage;
