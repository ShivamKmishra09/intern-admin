import React, { useState, useEffect, useCallback, useRef } from "react";
import PaginatedList from "@/components/common/lists/PaginatedList";
import UserCard from "./UserCard";
import UserCardSkeleton from "./UserCardSkeleton";
import { getAllUsersService } from "@/services/user-service";
import { User } from "@/constraints/types/user-types";
import { ToastType } from "@/constraints/enums/core-enums";
import { showToastMessage } from "@/utils/core-utils";

interface UserListProps {
  searchTerm: string;
  selectedRoles: string[];
  selectedStatus: string;
  sortBy: string;
  refresh?: boolean;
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
  refresh: refresh,
  onViewPermissions,
  onEditUser,
  onDeleteUser,
  formatDate,
}) => {
  const [reset, setReset] = useState(false);
  const initialLoad = useRef(true);

  useEffect(() => {
    if (initialLoad.current) {
      initialLoad.current = false;
      return;
    }
    setReset((prev) => !prev);
  }, [searchTerm, selectedRoles, selectedStatus, sortBy, refresh]);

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
        showToastMessage(
          ToastType.ERROR,
          error instanceof Error
            ? error.message
            : "An unexpected error occurred while fetching user details"
        );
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

  const loader = (
    <div className="space-y-4">
      {[...Array(2)].map((_, idx) => (
        <UserCardSkeleton key={idx} />
      ))}
    </div>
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
      loader={loader}
    />
  );
};

export default UserList;
