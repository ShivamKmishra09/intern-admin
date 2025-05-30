import React from "react";
import PaginatedList from "@/components/common/lists/PaginatedList";
import TenantUserCard from "./TenantUserCard";
import { getTenantUsersService } from "@/services/user-service";
import { TenantUser } from "@/constraints/types/user-types";

interface TenantUserListProps {
  searchTerm: string;
  selectedRoles: string[];
  selectedAccountStatus: string;
  sortBy: string;
  applyFilter: boolean;
  setApplyFilter: (apply: boolean) => void;
  formatDate: (timestamp: number) => string;
}

const TenantUserList: React.FC<TenantUserListProps> = ({
  searchTerm,
  selectedRoles,
  selectedAccountStatus,
  sortBy,
  applyFilter,
  setApplyFilter,
  formatDate,
}) => {
  const loadMoreUsers = async (page: number, pageSize: number) => {
    try {
      const result = await getTenantUsersService(
        page,
        pageSize,
        searchTerm || undefined,
        selectedRoles.length > 0 ? selectedRoles : undefined,
        selectedAccountStatus || undefined,
        sortBy || undefined
      );

      setApplyFilter(false);
      return result;
    } catch (error) {
      console.error("Error loading tenant users:", error);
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
      renderItem={(user: TenantUser) => (
        <TenantUserCard key={user.id} user={user} formatDate={formatDate} />
      )}
      loadMore={loadMoreUsers}
      pageSize={10}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      loaderClassName="col-span-full w-full flex items-center justify-center py-8"
    />
  );
};

export default TenantUserList;
