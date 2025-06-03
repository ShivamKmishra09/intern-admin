import React, { useEffect, useState, useCallback, useRef } from "react";
import PaginatedList from "@/components/common/lists/PaginatedList";
import TenantUserCard from "./TenantUserCard";
import TenantUserCardSkeleton from "./TenantUserCardSkeleton";
import { getTenantUsersService } from "@/services/user-service";
import { TenantUser } from "@/constraints/types/user-types";
import { ToastType } from "@/constraints/enums/core-enums";
import { showToastMessage } from "@/utils/core-utils";

interface TenantUserListProps {
  searchTerm: string;
  selectedRoles: string[];
  selectedAccountStatus: string;
  sortBy: string;
  formatDate: (timestamp: number) => string;
}

const TenantUserList: React.FC<TenantUserListProps> = ({
  searchTerm,
  selectedRoles,
  selectedAccountStatus,
  sortBy,
  formatDate,
}) => {
  const [reset, setReset] = useState(false);
  const loadData = useRef(true);

  useEffect(() => {
    if (loadData.current) {
      loadData.current = false;
      return;
    }
    setReset((prev) => !prev);
  }, [searchTerm, selectedRoles, selectedAccountStatus, sortBy]);

  const loadMoreUsers = useCallback(
    async (page: number, pageSize: number) => {
      try {
        const result = await getTenantUsersService(
          page,
          pageSize,
          searchTerm || undefined,
          selectedRoles.length > 0 ? selectedRoles : undefined,
          selectedAccountStatus || undefined,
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
    [searchTerm, selectedRoles, selectedAccountStatus, sortBy]
  );

  const loader = (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {[...Array(3)].map((_, idx) => (
        <TenantUserCardSkeleton key={idx} />
      ))}
    </div>
  );

  return (
    <PaginatedList
      reset={reset}
      renderItem={(user: TenantUser) => (
        <TenantUserCard key={user.id} user={user} formatDate={formatDate} />
      )}
      loadMore={loadMoreUsers}
      pageSize={10}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      loader={loader}
      loaderClassName="col-span-full w-full flex items-center justify-center py-8"
    />
  );
};

export default TenantUserList;
