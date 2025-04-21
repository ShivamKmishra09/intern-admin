import React from "react";
import { Button } from "@/components/ui/button";
import { Mail, Calendar } from "react-feather";
import GenericAvatar from "@/components/common/avatars/GenericAvatar";
import PermissionWrapper from "@/components/common/wrappers/PermissionWrapper";
import RoleBadge from "@/components/common/badges/RoleBadge";
import { UserRole } from "@/constraints/enums/core-enums";
import UserStatusBadge from "@/components/common/badges/UserStatusBadge";
import UserCard, { User, UserCardProps } from "./UserCard";

// Main UsersList Component
interface UsersListProps {
  users: User[];
  formatDate: (date: string) => string;
  onViewPermissions: (user: User) => void;
  onEditUser: (user: User) => void;
  onDeleteUser: (user: User) => void;
}

const UsersList: React.FC<UsersListProps> = ({
  users,
  formatDate,
  onViewPermissions,
  onEditUser,
  onDeleteUser,
}) => {
  if (users.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No users found matching your search criteria.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {users.map((user) => (
        <UserCard
          key={user.id}
          user={user}
          formatDate={formatDate}
          onViewPermissions={onViewPermissions}
          onEditUser={onEditUser}
          onDeleteUser={onDeleteUser}
        />
      ))}
    </div>
  );
};

export default UsersList;
