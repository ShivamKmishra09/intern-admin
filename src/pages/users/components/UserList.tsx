import React, { useState, useEffect, useCallback } from "react";
import PaginatedList from "@/components/common/lists/PaginatedList";
import UserCard from "./UserCard";
import { getAllUsersService } from "@/services/user-service";
import { User } from "@/constraints/types/user-types";

interface UserListProps {
  searchTerm: string;
  selectedRoles: string[];
  selectedStatus: string;
  sortBy: string;
  onViewPermissions: (user: User) => void;
  onEditUser: (user: User) => void;
  onDeleteUser: (user: User) => void;
  formatDate: (timestamp: number) => string;
}

const UserList: React.FC<UserListProps> = ({
  searchTerm,
  selectedRoles,
  selectedStatus,
  sortBy,
  onViewPermissions,
  onEditUser,
  onDeleteUser,
  formatDate,
}) => {
  const [reset, setReset] = useState(true);

  useEffect(() => {
    setReset((prev) => !prev);
  }, [searchTerm, selectedRoles, selectedStatus, sortBy]);

  const loadMoreUsers = useCallback(
    async (page: number, pageSize: number) => {
      try {
        const result = await getAllUsersService(
          page,
          pageSize,
          searchTerm || undefined,
          selectedRoles.length > 0 ? selectedRoles : undefined,
          selectedStatus || undefined,
          sortBy || undefined
        );

        return result;
      } catch (error) {
        console.error("Error loading users:", error);
        return {
          data: [],
          metadata: {
            currentPage: page,
            pageSize,
            totalRecords: 0,
            hasNextPage: false,
          },
        };
      }
    },
    [searchTerm, selectedRoles, selectedStatus, sortBy]
  );

  return (
    <PaginatedList
      reset={reset}
      renderItem={(user: User) => (
        <UserCard
          key={user.id}
          user={user}
          formatDate={formatDate}
          onViewPermissions={onViewPermissions}
          onEditUser={onEditUser}
          onDeleteUser={onDeleteUser}
        />
      )}
      loadMore={loadMoreUsers}
      pageSize={10}
      className="space-y-4"
    />
  );
};

export default UserList;
