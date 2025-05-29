import React from "react";
import PaginatedList from "@/components/common/lists/PaginatedList";
import UserCard from "./UserCard";
import { getAllUsersService } from "@/services/user-service";
import { User } from "@/constraints/types/user-types";

interface UserListProps {
  searchTerm: string;
  selectedRoles: string[];
  selectedStatus: string;
  sortBy: string;
  applyFilter: boolean;
  setApplyFilter: (apply: boolean) => void;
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
  applyFilter,
  setApplyFilter,
  onViewPermissions,
  onEditUser,
  onDeleteUser,
  formatDate,
}) => {
  const loadMoreUsers = async (page: number, pageSize: number) => {
    try {
      const result = await getAllUsersService(
        page,
        pageSize,
        searchTerm || undefined,
        selectedRoles.length > 0 ? selectedRoles : undefined,
        selectedStatus || undefined,
        sortBy || undefined
      );

      setApplyFilter(false);
      return result;
    } catch (error) {
      console.error("Error loading users:", error);
      return {
        data: [],
        metadata: {
          currentPage: page - 1,
          pageSize,
          totalRecords: 0,
          hasNextPage: false,
        },
      };
    }
  };

  return (
    <PaginatedList
      reset={applyFilter}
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
