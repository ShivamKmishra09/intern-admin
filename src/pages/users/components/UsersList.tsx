import React from "react";
import UserCard from "./UserCard";
import { User } from "@/constraints/types/user-types";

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
